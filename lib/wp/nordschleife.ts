// Family D's data (slot O37): the NLS and the 24 Hours Nürburgring, curated a race at a time from the organisers' official
// result PDFs into content/series/<slug>/race-results.json (the operator's answers of 25 Oct on Nordschleife Weekend
// Drafts: D1 the overall top ten and every class's winner, the PDF linked for the whole field; D5 the official order,
// each disqualified car under it and why). Pure, as render.ts: the curated file in, the stored shapes out. The publisher
// reads it in place of a fetch (scripts/wp-publish.mts).
//
// How a name is curated, so each race is curated the same way. A driver is "Surname, First" ("van der Linde, Sheldon"),
// a pseudonym as one word, and reads the same on every page: as the organisers' sheets print the driver in full, where
// they differ the fullest spelling any sheet prints (Kevin Küpper, Anton Abée, Frédéric Vervisch; a misprint such as
// "Bejamin", "Guliano", "Philpp" or "FielenbachAlexander" read as the other sheets give it), else the spelling Paddock
// already prints (Felipe Fernández Laser, the 24 Hours' winner of 2023 in its champions.json); a driver no sheet prints
// otherwise stays as printed (Bernd Kuepper), and a name the sheet quotes is the one the driver races under ('Benjamin
// Hites'). An entrant (the PDF's B: or E:) and a sponsor (its S:) follow the same rule (KKrämer Racing), without a
// company's legal form (GmbH, GmbH & Co. KG, SRL: drawing O's "PROsport racing"), a club's registered name whole
// ("MSC Sinzig e.V. im ADAC"), in the team's own spelling where the PDF uses capitals the team does not ("BLACK FALCON"
// → "Black Falcon"). A class reads as the class result names it ("VT2-RWD" in the German sheets, "VT2 Hecka" in the
// English). A gap is kept without its plus ("1.168", "1 lap").

import type { SeriesRoundEntry } from '@/lib/types';
import type { ResultRound, ResultSession } from './render';

/** A driver the result marks: disqualified, not classified, or did not start. */
export type DriverMark = 'DSQ' | 'DNC' | 'DNS';

export interface NordCar {
  car: string;
  class: string;
  model: string;
  /** The entrant, as the PDF prints it (B: or E:). */
  entrant?: string;
  /** The name the car races under (S:), where the PDF prints one beside the entrant. */
  sponsor?: string;
  /** "Surname, First", a pseudonym as one word, in the PDF's order. */
  crew: string[];
  /** A crew member the PDF marks, by the name as `crew` holds it. */
  marked?: Record<string, DriverMark>;
}

export interface NordFinisher extends NordCar {
  pos: number;
  /** The winner's laps and total time; every other car its gap instead. */
  laps?: number;
  time?: string;
  gap?: string;
}

export interface NordClassWinner extends NordCar {
  /** The cars that started in the class. */
  cars: number;
  /** Its place overall. */
  pos: number;
}

export interface NordDisqualified extends NordCar {
  laps: number;
  /** Its place across the line, where it took the flag. */
  across?: number;
  /** Why, as the organiser published it, with the page that says so; absent where none was published. */
  why?: string;
  source?: string;
}

export interface NordPole extends NordCar {
  time: string;
  /** The class's best lap came from Top Qualifying, not qualifying (NLS5). */
  from?: 'topQualifying';
}

/** A car in the 24 Hours' pole shootout (Top Qualifying 3), in its order. */
export interface NordTopQualifier extends NordCar {
  pos: number;
  time: string;
}

export interface NordSources {
  result: string;
  classes: string;
  qualifying?: string;
  topQualifying?: string;
  /** The day the curated result was printed: a later print is curated again. */
  printed: string;
  /** The PDF is headed provisional, and no final print was published (NLS5's "Provisional Result … Amended"). */
  provisional?: boolean;
}

export interface NordRace {
  round: number;
  sources: NordSources;
  started: number;
  classified: number;
  overall: NordFinisher[];
  winners: NordClassWinner[];
  disqualified?: NordDisqualified[];
  poles?: NordPole[];
  top?: NordTopQualifier[];
}

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const HTTPS = /^https:\/\/\S+$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
/** A race's total time: "4:05:52.852", "24:05:27.664". */
const TOTAL = /^\d+:\d{2}:\d{2}\.\d{3}$/;
/** A lap: "8:11.123". */
const LAP = /^\d+:\d{2}\.\d{3}$/;
/** A gap: "1.168", "1:05.210", "1 lap", "3 laps". */
const GAP = /^(?:(?:\d+:){0,2}\d{1,2}\.\d{3}|1 lap|(?:[2-9]|\d{2,}) laps)$/;
/** "Surname, First", or a pseudonym as one word. */
const NAME = /^(?:[^,\s][^,]*, [^,\s][^,]*|[^,\s]+)$/;
const MARKS: readonly string[] = ['DSQ', 'DNC', 'DNS'];

const CAR_KEYS = ['car', 'class', 'model', 'entrant', 'sponsor', 'crew', 'marked'];
const KEYS = {
  race: ['round', 'sources', 'started', 'classified', 'overall', 'winners', 'disqualified', 'poles', 'top'],
  sources: ['result', 'classes', 'qualifying', 'topQualifying', 'printed', 'provisional'],
  finisher: ['pos', ...CAR_KEYS, 'laps', 'time', 'gap'],
  winner: ['pos', 'cars', ...CAR_KEYS],
  disqualified: [...CAR_KEYS, 'laps', 'across', 'why', 'source'],
  pole: [...CAR_KEYS, 'time', 'from'],
  top: ['pos', ...CAR_KEYS, 'time'],
};

const fail = (where: string, what: string): never => {
  throw new Error(`${where}: ${what}`);
};

function obj(where: string, v: unknown, keys: readonly string[]): Obj {
  if (!isObj(v)) return fail(where, 'must be an object');
  const extra = Object.keys(v).find(k => !keys.includes(k));
  return extra === undefined ? v : fail(where, `holds "${extra}", not one of ${keys.join(', ')}`);
}

/** Words with no space at either end. */
function words(where: string, o: Obj, key: string): string {
  const v = o[key];
  return typeof v === 'string' && v !== '' && v === v.trim() ? v : fail(where, `${key} must be words`);
}

const maybeWords = (where: string, o: Obj, key: string): string | undefined => (o[key] === undefined ? undefined : words(where, o, key));

function shaped(where: string, o: Obj, key: string, re: RegExp, like: string): string {
  const v = o[key];
  return typeof v === 'string' && re.test(v) ? v : fail(where, `${key} ${JSON.stringify(v)} must read like ${like}`);
}

function count(where: string, o: Obj, key: string, min: number): number {
  const v = o[key];
  return typeof v === 'number' && Number.isInteger(v) && v >= min ? v : fail(where, `${key} must be a whole number from ${min}`);
}

function listOf<T>(where: string, o: Obj, key: string, read: (where: string, v: unknown) => T, required: boolean): T[] | undefined {
  const v = o[key];
  if (v === undefined && !required) return undefined;
  if (!Array.isArray(v) || v.length === 0) return fail(where, `${key} must be a list with a car in it`);
  return v.map((x, i) => read(`${where}, ${key} ${i + 1}`, x));
}

function carOf(where: string, o: Obj): NordCar {
  const car = shaped(where, o, 'car', /^\d+$/, '"99"');
  const crew = o.crew;
  if (!Array.isArray(crew) || crew.length === 0 || crew.some(n => typeof n !== 'string' || !NAME.test(n))) {
    return fail(where, `#${car}: crew must list names as "Surname, First", a pseudonym as one word`);
  }
  let marked: Record<string, DriverMark> | undefined;
  if (o.marked !== undefined) {
    if (!isObj(o.marked) || Object.entries(o.marked).some(([n, m]) => !crew.includes(n) || typeof m !== 'string' || !MARKS.includes(m))) {
      return fail(where, `#${car}: marked must map a name in its crew to one of ${MARKS.join(', ')}`);
    }
    marked = o.marked as Record<string, DriverMark>;
  }
  const entrant = maybeWords(where, o, 'entrant');
  const sponsor = maybeWords(where, o, 'sponsor');
  return {
    car,
    class: words(where, o, 'class'),
    model: words(where, o, 'model'),
    ...(entrant !== undefined ? { entrant } : {}),
    ...(sponsor !== undefined ? { sponsor } : {}),
    crew: crew as string[],
    ...(marked ? { marked } : {}),
  };
}

function finisherOf(where: string, v: unknown): NordFinisher {
  const o = obj(where, v, KEYS.finisher);
  const out: NordFinisher = { pos: count(where, o, 'pos', 1), ...carOf(where, o) };
  if (out.pos === 1) {
    if (o.gap !== undefined) fail(where, 'the winner has its laps and time, not a gap');
    return { ...out, laps: count(where, o, 'laps', 1), time: shaped(where, o, 'time', TOTAL, '"4:05:52.852"') };
  }
  if (o.laps !== undefined || o.time !== undefined) fail(where, `#${out.car}: a car behind the winner has its gap, not laps and a time`);
  return { ...out, gap: shaped(where, o, 'gap', GAP, '"1.168", "1:05.210" or "2 laps"') };
}

function winnerOf(where: string, v: unknown): NordClassWinner {
  const o = obj(where, v, KEYS.winner);
  return { cars: count(where, o, 'cars', 1), pos: count(where, o, 'pos', 1), ...carOf(where, o) };
}

function disqualifiedOf(where: string, v: unknown): NordDisqualified {
  const o = obj(where, v, KEYS.disqualified);
  const out: NordDisqualified = { ...carOf(where, o), laps: count(where, o, 'laps', 0) };
  if (o.across !== undefined) out.across = count(where, o, 'across', 1);
  if ((o.why === undefined) !== (o.source === undefined)) fail(where, `#${out.car}: why and its source go together`);
  if (o.why !== undefined) {
    out.why = words(where, o, 'why');
    out.source = shaped(where, o, 'source', HTTPS, 'an https address');
  }
  return out;
}

function poleOf(where: string, v: unknown): NordPole {
  const o = obj(where, v, KEYS.pole);
  if (o.from !== undefined && o.from !== 'topQualifying') fail(where, 'from must be "topQualifying"');
  return { ...carOf(where, o), time: shaped(where, o, 'time', LAP, '"8:11.123"'), ...(o.from === 'topQualifying' ? { from: 'topQualifying' as const } : {}) };
}

function topOf(where: string, v: unknown): NordTopQualifier {
  const o = obj(where, v, KEYS.top);
  return { pos: count(where, o, 'pos', 1), ...carOf(where, o), time: shaped(where, o, 'time', LAP, '"8:11.123"') };
}

function sourcesOf(where: string, v: unknown): NordSources {
  const at = `${where}, sources`;
  const o = obj(at, v, KEYS.sources);
  const link = (key: string): string => shaped(at, o, key, HTTPS, 'an https address');
  if (o.provisional !== undefined && o.provisional !== true) fail(at, 'provisional is true or left out');
  return {
    result: link('result'),
    classes: link('classes'),
    ...(o.qualifying !== undefined ? { qualifying: link('qualifying') } : {}),
    ...(o.topQualifying !== undefined ? { topQualifying: link('topQualifying') } : {}),
    printed: shaped(at, o, 'printed', DAY, '"2026-03-21"'),
    ...(o.provisional === true ? { provisional: true } : {}),
  };
}

function raceOf(at: string, v: unknown): NordRace {
  const o = obj(at, v, KEYS.race);
  const round = count(at, o, 'round', 1);
  const where = `${at} (round ${round})`;
  const overall = listOf(where, o, 'overall', finisherOf, true) ?? [];
  const misplaced = overall.findIndex((x, i) => x.pos !== i + 1);
  if (misplaced >= 0) fail(where, `overall ${misplaced + 1} holds place ${overall[misplaced].pos}`);
  const started = count(where, o, 'started', 1);
  const classified = count(where, o, 'classified', 1);
  if (classified > started) fail(where, `classified ${classified} is more than started ${started}`);
  // The class result and the overall result must agree, or the race stops for a look: each class's winner is the top
  // ten's first car of its class, or a car behind the top ten when its class has none there.
  const winners = listOf(where, o, 'winners', winnerOf, true) ?? [];
  const twice = winners.find((w, i) => winners.findIndex(x => x.class === w.class) !== i);
  if (twice) fail(where, `${twice.class} has two winners`);
  for (const w of winners) {
    const first = overall.find(x => x.class === w.class);
    if (first ? first.pos !== w.pos || first.car !== w.car : w.pos <= overall.length) {
      fail(where, `${w.class}'s winner, #${w.car} in ${w.pos}, is not the first car of its class overall`);
    }
  }
  const cars = winners.reduce((n, w) => n + w.cars, 0);
  if (cars > started) fail(where, `the classes hold ${cars} cars, more than the ${started} that started`);
  const disqualified = listOf(where, o, 'disqualified', disqualifiedOf, false);
  const poles = listOf(where, o, 'poles', poleOf, false);
  const top = listOf(where, o, 'top', topOf, false);
  return {
    round,
    sources: sourcesOf(where, o.sources),
    started,
    classified,
    overall,
    winners,
    ...(disqualified ? { disqualified } : {}),
    ...(poles ? { poles } : {}),
    ...(top ? { top } : {}),
  };
}

/** race-results.json, checked: each season's races in the file's order. A wrong value throws, naming the file, the race
 *  and the field; the publisher then keeps the stored results (STALE, the message on /status/), so a hand edit it
 *  cannot read never reaches a page. */
export function raceResultsOf(slug: string, raw: unknown): Map<number, NordRace[]> {
  const file = `content/series/${slug}/race-results.json`;
  if (!isObj(raw)) return fail(file, 'must hold each season\'s races under its year, such as { "2026": [ … ] }');
  const out = new Map<number, NordRace[]>();
  for (const [season, races] of Object.entries(raw)) {
    if (!/^\d{4}$/.test(season) || !Array.isArray(races)) fail(file, `"${season}" must be a year holding a list of races`);
    const list = (races as unknown[]).map((r, i) => raceOf(`${file}, ${season} race ${i + 1}`, r));
    const twice = list.find((r, i) => list.findIndex(x => x.round === r.round) !== i);
    if (twice) fail(file, `${season} holds round ${twice.round} twice`);
    out.set(Number(season), list);
  }
  return out;
}

/** "Harper, Dan" as "Dan Harper"; a pseudonym as it is. */
export function fullName(name: string): string {
  const comma = name.indexOf(', ');
  return comma < 0 ? name : `${name.slice(comma + 2)} ${name.slice(0, comma)}`;
}

/** The name a car races under: its sponsor's where the PDF prints one, else its entrant's; '' for neither. */
export const teamOf = (c: NordCar): string => c.sponsor ?? c.entrant ?? '';

const crewLine = (c: NordCar): string => c.crew.map(fullName).join(', ');

/** A season's curated races as the shared pages read results: each round's race its overall top ten (the winner's
 *  total time, then each car's gap, as Formula 1's), `others` its qualifying (each class's pole, the pole first) and the
 *  24 Hours' pole shootout. A race whose round rounds.json lacks throws: its name and date come from there. */
export function nordschleifeRounds(slug: string, races: readonly NordRace[], rounds: readonly Partial<SeriesRoundEntry>[]): ResultRound[] {
  return races.map(r => {
    const entry = rounds.find(x => x.round === r.round);
    if (!entry?.name || !entry.endDate) return fail(`content/series/${slug}/race-results.json`, `round ${r.round} is not in rounds.json`);
    const lead = r.overall[0];
    const lapsDown = (gap: string | undefined): number => Number(/^(\d+) laps?$/.exec(gap ?? '')?.[1] ?? 0);
    const race: ResultSession = {
      label: 'Race',
      tables: [
        {
          title: 'Race',
          columns: ['Pos', 'No.', 'Crew', 'Team', 'Class', 'Laps', 'Time'],
          rows: r.overall.map(o => [
            String(o.pos),
            o.car,
            crewLine(o),
            teamOf(o),
            o.class,
            String((lead.laps ?? 0) - lapsDown(o.gap)),
            o.pos === 1 ? (o.time ?? '') : `+${o.gap}`,
          ]),
        },
      ],
    };
    const others: ResultSession[] = [];
    if (r.poles) {
      const rows = r.poles.map(p => [p.class, p.car, crewLine(p), teamOf(p), p.time]);
      others.push({ label: 'Qualifying', tables: [{ title: 'Qualifying', columns: ['Class', 'No.', 'Crew', 'Team', 'Time'], rows }] });
    }
    if (r.top) {
      const rows = r.top.map(t => [String(t.pos), t.car, crewLine(t), teamOf(t), t.class, t.time]);
      others.push({ label: 'Top Qualifying', tables: [{ title: 'Top Qualifying', columns: ['Pos', 'No.', 'Crew', 'Team', 'Class', 'Time'], rows }] });
    }
    return { round: r.round, name: entry.name, date: entry.endDate, sessions: [race], ...(others.length ? { others } : {}) };
  });
}
