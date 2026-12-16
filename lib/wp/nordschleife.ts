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

import type { Champion, SeriesRoundEntry } from '@/lib/types';
import { joinKey, surnameOf } from './endurance';
import {
  built,
  escapeHtml,
  seasonPath,
  seriesPath,
  sessionKind,
  SINGLE_EVENT_SLUGS,
  weekendPath,
  type CalendarEntry,
  type CalendarRound,
  type FamilyKit,
  type Page,
  type ResultRound,
  type ResultSession,
  type SeriesData,
} from './render';
import { band, championsFoot, colourOf, darkColour, htmlBlock, offWord, ordinal, raceOff, raceWins, roundToCome, tabs } from './series';
import { aside, bar, credit, forecast, longDates, nothingUsed, section, seasonPage, strip, trackDay, trackTime, trackWeekday, weekendBand, weekendOf, yours, type BarEntry, type Used, type Weekend } from './weekend';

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
  /** The organiser's page of every session's PDF (the 24 Hours' results page), for the sessions Paddock does not store. */
  sessions?: string;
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
  /** The strip's words after the winner, as the organiser's report says them ("Mercedes-AMG’s first since 2016"), with
   *  that report. */
  headline?: { words: string; source: string };
}

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const HTTPS = /^https:\/\/\S+$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
/** A race's total time: "4:05:52.852", "24:05:27.664"; its minutes and seconds below 60. */
const TOTAL = /^\d+:[0-5]\d:[0-5]\d\.\d{3}$/;
/** A lap: "8:11.123"; its seconds below 60. */
const LAP = /^\d+:[0-5]\d\.\d{3}$/;
/** A gap: "1.168", "1:05.210", "1:02:03.456", "1 lap", "3 laps"; its minutes and seconds below 60. */
const GAP = /^(?:\d+:[0-5]\d:[0-5]\d\.\d{3}|[0-5]?\d:[0-5]\d\.\d{3}|[0-5]?\d\.\d{3}|1 lap|(?:[2-9]|\d{2,}) laps)$/;
/** A gap or a lap as laps down, then milliseconds: "1:05.210" → [0, 65210], "2 laps" → [2, 0]. */
const behind = (clock: string): [number, number] => {
  const laps = /^(\d+) laps?$/.exec(clock);
  if (laps) return [Number(laps[1]), 0];
  const [whole, ms] = clock.split('.');
  return [0, whole.split(':').reduce((n, part) => n * 60 + Number(part), 0) * 1000 + Number(ms)];
};
/** Is `b` no closer than `a` (a car behind, or a slower lap)? */
const notAhead = (a: string, b: string): boolean => {
  const [x, y] = [behind(a), behind(b)];
  return y[0] - x[0] > 0 || (y[0] === x[0] && y[1] >= x[1]);
};
/** "Surname, First", or a pseudonym as one word. */
const NAME = /^(?:[^,\s][^,]*, [^,\s][^,]*|[^,\s]+)$/;
const MARKS: readonly string[] = ['DSQ', 'DNC', 'DNS'];

const CAR_KEYS = ['car', 'class', 'model', 'entrant', 'sponsor', 'crew', 'marked'];
const KEYS = {
  race: ['round', 'sources', 'started', 'classified', 'overall', 'winners', 'disqualified', 'poles', 'top', 'headline'],
  sources: ['result', 'classes', 'qualifying', 'topQualifying', 'printed', 'provisional', 'sessions'],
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
    ...(o.sessions !== undefined ? { sessions: link('sessions') } : {}),
  };
}

function raceOf(at: string, v: unknown, event: boolean): NordRace {
  const o = obj(at, v, KEYS.race);
  const round = count(at, o, 'round', 1);
  const where = `${at} (round ${round})`;
  const sources = sourcesOf(where, o.sources);
  // The 24 Hours' bar greys every session Paddock does not store, linked to the organiser's page of their PDFs.
  if (event && sources.sessions === undefined) fail(`${where}, sources`, "sessions must link the organiser's page of every session's PDF");
  const overall = listOf(where, o, 'overall', finisherOf, true) ?? [];
  const misplaced = overall.findIndex((x, i) => x.pos !== i + 1);
  if (misplaced >= 0) fail(where, `overall ${misplaced + 1} holds place ${overall[misplaced].pos}`);
  const started = count(where, o, 'started', 1);
  const classified = count(where, o, 'classified', 1);
  if (classified > started) fail(where, `classified ${classified} is more than started ${started}`);
  // The pages show the first ten classified, or every car where fewer were.
  if (overall.length !== Math.min(10, classified)) fail(where, `overall lists ${overall.length} cars, not the first ${Math.min(10, classified)} of the ${classified} classified`);
  const closer = overall.findIndex((x, i) => i > 1 && !notAhead(overall[i - 1].gap ?? '', x.gap ?? ''));
  if (closer >= 0) fail(where, `overall ${closer + 1}'s gap, ${overall[closer].gap}, is less than the car ahead's`);
  // The class result and the overall result must agree, or the race stops for a look: each class's winner is the top
  // ten's first car of its class, or a car behind the top ten when its class has none there.
  const winners = listOf(where, o, 'winners', winnerOf, true) ?? [];
  const twice = winners.find((w, i) => winners.findIndex(x => x.class === w.class) !== i);
  if (twice) fail(where, `${twice.class} has two winners`);
  const shared = winners.find((w, i) => winners.findIndex(x => x.car === w.car || x.pos === w.pos) !== i);
  if (shared) fail(where, `${shared.class}'s winner, #${shared.car} in ${shared.pos}, shares its car or its place with another class's`);
  for (const w of winners) {
    const first = overall.find(x => x.class === w.class);
    if (first ? first.pos !== w.pos || first.car !== w.car : w.pos <= overall.length) {
      fail(where, `${w.class}'s winner, #${w.car} in ${w.pos}, is not the first car of its class overall`);
    }
    if (w.pos > classified) fail(where, `${w.class}'s winner, #${w.car} in ${w.pos}, is placed beyond the ${classified} classified`);
  }
  const unwon = overall.find(x => !winners.some(w => w.class === x.class));
  if (unwon) fail(where, `${unwon.class} has a car in the first ten, #${unwon.car}, and no winner`);
  const cars = winners.reduce((n, w) => n + w.cars, 0);
  if (cars > started) fail(where, `the classes hold ${cars} cars, more than the ${started} that started`);
  const disqualified = listOf(where, o, 'disqualified', disqualifiedOf, false);
  for (const [i, x] of (disqualified ?? []).entries()) {
    if (disqualified?.findIndex(y => y.car === x.car) !== i) fail(where, `#${x.car} is disqualified twice`);
    const placed = overall.find(y => y.car === x.car) ?? winners.find(y => y.car === x.car);
    if (placed) fail(where, `#${x.car} is both placed ${placed.pos} and disqualified`);
    if (x.across !== undefined && x.across > started) fail(where, `#${x.car} crossed the line ${x.across}, beyond the ${started} that started`);
  }
  const poles = listOf(where, o, 'poles', poleOf, false);
  const poled = (poles ?? []).find((p, i) => poles?.findIndex(x => x.class === p.class) !== i);
  if (poled) fail(where, `${poled.class} has two poles`);
  const unlinked = (poles ?? []).find(p => (p.from ? sources.topQualifying : sources.qualifying) === undefined);
  if (unlinked) fail(where, `${unlinked.class}'s pole needs its PDF in sources.${unlinked.from ?? 'qualifying'}`);
  const top = listOf(where, o, 'top', topOf, false);
  const off = (top ?? []).findIndex((t, i) => t.pos !== i + 1 || (i > 0 && !notAhead(top?.[i - 1].time ?? '', t.time)));
  if (top && off >= 0) fail(where, `top ${off + 1}, #${top[off].car} in ${top[off].pos} with ${top[off].time}, is out of the shootout's order`);
  if (top && sources.topQualifying === undefined) fail(where, 'top needs its PDF in sources.topQualifying');
  let headline: NordRace['headline'];
  if (o.headline !== undefined) {
    const at = `${where}, headline`;
    const h = obj(at, o.headline, ['words', 'source']);
    headline = { words: words(at, h, 'words'), source: shaped(at, h, 'source', HTTPS, 'an https address') };
  }
  return {
    round,
    sources,
    started,
    classified,
    overall,
    winners,
    ...(disqualified ? { disqualified } : {}),
    ...(poles ? { poles } : {}),
    ...(top ? { top } : {}),
    ...(headline ? { headline } : {}),
  };
}

/** race-results.json, checked: each season's races in the file's order. A wrong value throws, naming the file, the race
 *  and the field: the publisher's results keep the stored ones (STALE, the message on /status/) and its pages stop the
 *  run before anything is published, so a hand edit it cannot read never reaches a page. */
export function raceResultsOf(slug: string, raw: unknown): Map<number, NordRace[]> {
  const file = `content/series/${slug}/race-results.json`;
  if (!isObj(raw)) return fail(file, 'must hold each season\'s races under its year, such as { "2026": [ … ] }');
  const out = new Map<number, NordRace[]>();
  for (const [season, races] of Object.entries(raw)) {
    if (!/^\d{4}$/.test(season) || !Array.isArray(races)) fail(file, `"${season}" must be a year holding a list of races`);
    const list = (races as unknown[]).map((r, i) => raceOf(`${file}, ${season} race ${i + 1}`, r, SINGLE_EVENT_SLUGS.has(slug)));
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

/** A crew first names first, a driver the result marks with its mark as the PDF prints it ("Loek Hartog (DNC)"). */
const crewLine = (c: NordCar): string => c.crew.map(n => `${fullName(n)}${c.marked?.[n] ? ` (${c.marked[n]})` : ''}`).join(', ');

/** A season's curated races as the shared pages read results: each round's race its overall top ten (the winner's
 *  total time, then each car's gap, as Formula 1's), `others` its qualifying (each class's pole, the pole first) and the
 *  24 Hours' pole shootout. A race whose round rounds.json lacks throws: its name and date come from there. */
export function nordschleifeRounds(slug: string, races: readonly NordRace[], rounds: readonly Pick<Partial<SeriesRoundEntry>, 'round' | 'name' | 'endDate'>[]): ResultRound[] {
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

// ── The pages (PR 3) ─────────────────────────────────────────────────────────
//
// As the operator answered on Nordschleife Weekend Drafts (25 Oct) and the approved plan's defaults: an NLS race day is
// one page, its qualifying and its race on it and no bar (D2, drawing O); a race called off or stopped says so in the
// organiser's words (D4); the 24 Hours is its own event page at its season's address, with a bar of its sessions, those
// not stored greyed, and a page for its race (D3, drawing E). Every list on them reads race-results.json, and the shared
// pages read its tables through pageData. A page follows its data: a race is drawn as run once the file holds it.

const esc = escapeHtml;
const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
/** A count in words, as the drawings write a class count ("Twenty"); a hundred or more in figures. */
const inWords = (n: number): string => (n < 1 || n >= 100 ? String(n) : n < 20 ? ONES[n] : `${TENS[Math.floor(n / 10)]}${n % 10 ? `-${ONES[n % 10]}` : ''}`);
const NTH = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
const nthWord = (n: number): string => NTH[n] ?? ordinal(n);
const capital = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const plural = (n: number, one: string): string => `${n} ${n === 1 ? one : `${one}s`}`;
const andList = (items: readonly string[]): string => (items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : (items[0] ?? ''));
/** The 24 Hours, whose Qualifiers are two of the NLS's races (D3). */
const EVENT = 'adac-ravenol-24h';

/** "Harper": a crew member's surname as the file holds it ("Harper, Dan"); a pseudonym whole. */
const surnameIn = (name: string): string => name.split(', ')[0];
/** "#99 ROWE RACING": a car and the name it races under, else its crew's surnames (drawing O's "#101 Pensler, Hebig"). */
const carName = (c: NordCar): string => `#${c.car} ${teamOf(c) || c.crew.map(surnameIn).join(', ')}`;
/** The winner's margin over second as the strip says it: "1.168 s", "2:28.750", "a lap", "3 laps". */
const margin = (gap: string): string => (gap === '1 lap' ? 'a lap' : /lap/.test(gap) || gap.includes(':') ? gap : `${gap} s`);

/** A timetable name without what it carries in brackets: "Qualifying (NLS2 58th ADAC Barbarossapreis)" → "Qualifying",
 *  "Race (Start)" → "Race". */
const plainName = (session: string): string => session.replace(/\s*\([^)]*\)/g, '').trim();
/** The race in a weekend's timetable: the NLS's "Race 4h (…)", the 24 Hours' "Race (Start)". */
const raceEntry = (w: Weekend): CalendarEntry | undefined => w.sessions.find(e => /^race\b/i.test(plainName(e.session)));
/** A race's length in hours: its timetable name's ("Race 4h", "Race 6h"), the 24 Hours' its own name's ("24h"). */
function hoursOf(w: Weekend): number | null {
  const m = /^Race (\d+)\s*h\b/i.exec(plainName(raceEntry(w)?.session ?? '')) ?? (SINGLE_EVENT_SLUGS.has(w.d.slug) ? /\b(\d+)h\b/.exec(w.r.name) : null);
  return m ? Number(m[1]) : null;
}
const weekday = (w: Weekend, iso: string): string => trackDay(w, iso).split(' ')[0];
const partOfDay = (hour: number): string => (hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : hour < 21 ? 'evening' : 'night');
/** "Saturday morning, 08:30–10:00": a session's day and hours at the track (drawing O). */
function when(w: Weekend, e: CalendarEntry): string {
  const from = trackTime(w, e.start);
  return `${weekday(w, e.start)} ${partOfDay(Number(from.slice(0, 2)))}, ${from}–${trackTime(w, e.end)}`;
}
/** When a race ends: its start and its length, where the timetable gives its start alone (the 24 Hours' "Race (Start)"). */
const raceEnd = (w: Weekend, e: CalendarEntry): string => {
  const hours = hoursOf(w);
  return hours ? new Date(Date.parse(e.start) + hours * 3_600_000).toISOString() : e.end;
};
/** "Saturday 15:00 to Sunday 15:00": a race's hours at the track (drawing E). */
const raceSpan = (w: Weekend, e: CalendarEntry): string => `${weekday(w, e.start)} ${trackTime(w, e.start)} to ${weekday(w, raceEnd(w, e))} ${trackTime(w, raceEnd(w, e))}`;

// ── The parts ────────────────────────────────────────────────────────────────

const classTag = (name: string): string => `<span class="pd-nd-cl">${esc(name)}</span>`;

/** Drawing O's table, C2's rows (endurance.ts): the car's number large, its crew, the name it races under, its class as
 *  a tag, then a figure (the gap, a lap). In a narrow box the team leaves and the class moves under the crew. */
function carTable(rows: readonly { pos: number; c: NordCar; figure: string }[], figure: string): string {
  const head = `<tr><th class="p">Pos</th><th class="no">No.</th><th class="crew">Crew</th><th class="tm">Team</th><th class="cup mv">Class</th><th class="t">${esc(figure)}</th></tr>`;
  const body = rows
    .map(
      ({ pos, c, figure: f }) =>
        `<tr><td class="p">${pos}</td><td class="no">#${esc(c.car)}</td><td class="crew">${esc(crewLine(c))}<span class="pd-ec-sub">${classTag(c.class)}</span></td>` +
        `<td class="tm">${esc(teamOf(c))}</td><td class="cup mv">${classTag(c.class)}</td><td class="t">${esc(f)}</td></tr>`,
    )
    .join('');
  return `<div class="pd-wk-scroll"><table class="pd-wk-tbl pd-ec-tbl pd-nd-tbl"><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
}

/** The overall order (drawings O and E): the winner's laps and time, every other car its gap. */
const overallTable = (race: NordRace): string =>
  carTable(
    race.overall.map(o => ({ pos: o.pos, c: o, figure: o.pos === 1 ? `${o.laps ?? ''} laps · ${o.time ?? ''}` : `+${o.gap ?? ''}` })),
    'Gap',
  );

/** A car disqualified after the flag, under the order (D5): its name and entrant, its crew, where it crossed the line,
 *  and why, with the page that says so. */
function disqualifiedLine(c: NordDisqualified): string {
  const team = teamOf(c);
  const by = c.sponsor && c.entrant && c.sponsor !== c.entrant ? `, entered by ${c.entrant}` : '';
  const where = c.across ? `, ${nthWord(c.across)} across the line` : '';
  const why = c.why && c.source ? ` ${esc(c.why)} <a href="${esc(c.source)}">Source</a>` : '';
  return `<p class="pd-nd-dsq"><b>Disqualified:</b> ${esc(`#${c.car}${team ? ` ${team}` : ''}${by} (${crewLine(c)})${where}.`)}${why}</p>`;
}

const pdf = (href: string | undefined, label: string): string => (href ? `<a class="pd-wk-link" href="${esc(href)}">${esc(label)}</a>` : '');
const links = (...items: string[]): string => (items.some(Boolean) ? `<p class="pd-wk-links pd-ec-all">${items.join('')}</p>` : '');

/** The race overall (D1, D5): the order with its counts, each car disqualified under it, and the official PDF; `more`
 *  any other way on (markup). */
function raceSection(race: NordRace, hint: string, more = ''): string {
  const counts = `${race.started} started, ${race.classified} classified${race.sources.provisional ? ' · the organiser’s provisional result' : ''}`;
  const body = `${overallTable(race)}${(race.disqualified ?? []).map(disqualifiedLine).join('')}${links(pdf(race.sources.result, 'The official result (PDF), every car'), more)}`;
  return section('The race, overall', esc([hint, counts].filter(Boolean).join(' · ')), body);
}

/** Every class's winner as a card (D1, drawing O), in their order overall: the class, the car, its model and its place. */
function winnersSection(race: NordRace): string {
  const cards = [...race.winners]
    .sort((a, b) => a.pos - b.pos)
    .map(x => `<div><small>${esc(x.class)}</small><b>${esc(carName(x))}</b><small>${esc(x.model)} · ${x.pos === 1 ? '1st overall' : ordinal(x.pos)}</small></div>`);
  const hint = `${capital(inWords(race.winners.length))} class winners, each with its place overall`;
  return section('Every class’s winner', esc(hint), `<div class="pd-nd-cw">${cards.join('')}</div>${links(pdf(race.sources.classes, 'The result by class (PDF)'))}`);
}

/** Each class's pole as a card (Default 4), the pole first: the class, the car, its model and its lap, a lap from Top
 *  Qualifying saying so (NLS5); the hint the qualifying's day and hours where every lap came from it. */
function polesSection(w: Weekend, race: NordRace): string {
  const poles = race.poles ?? [];
  if (!poles.length) return '';
  const cards = poles.map(
    (p, i) => `<div><small>${i === 0 ? 'Pole · ' : ''}${esc(p.class)}</small><b>${esc(carName(p))}</b><small>${esc(p.model)} · ${esc(p.time)}${p.from ? ' · from Top Qualifying' : ''}</small></div>`,
  );
  const q = w.sessions.find(e => /^qualifying$/i.test(plainName(e.session)));
  const hint = q && !poles.some(p => p.from) ? when(w, q) : '';
  return section(
    'Qualifying',
    esc(hint),
    `<div class="pd-nd-cw">${cards.join('')}</div>${links(pdf(race.sources.qualifying, 'The qualifying result (PDF)'), pdf(race.sources.topQualifying, 'Top Qualifying (PDF)'))}`,
  );
}

/** The 24 Hours' pole shootout as its order (Default 4): Top Qualifying's last stage, its PDF under it. */
function topSection(w: Weekend, race: NordRace): string {
  const top = race.top ?? [];
  if (!top.length) return '';
  const e = w.sessions.find(x => /shootout/i.test(x.session)) ?? [...w.sessions].reverse().find(x => /^top qualifying/i.test(plainName(x.session)));
  const body = `${carTable(top.map(t => ({ pos: t.pos, c: t, figure: t.time })), 'Time')}${links(pdf(race.sources.topQualifying, 'The pole shootout’s result (PDF)'))}`;
  return section('Top Qualifying', esc(`The pole shootout${e ? `, ${when(w, e)}` : ''}`), body);
}

/** The strip's Final line (drawings O and E): the winning car in bold and its crew, the NLS's margin, the race's own line
 *  where the file holds one, and a first car home disqualified. */
function finalLine(w: Weekend, race: NordRace): string {
  const win = race.overall[0];
  const gap = race.overall[1]?.gap;
  const first = (race.disqualified ?? []).find(x => x.across === 1);
  const after = `${race.headline ? `, ${esc(race.headline.words)}` : ''}${first ? `; the first car home, #${esc(first.car)}, was disqualified` : ''}`;
  return SINGLE_EVENT_SLUGS.has(w.d.slug)
    ? `<b>${esc(carName(win))}</b> won (${esc(win.crew.map(surnameIn).join(', '))})${after}`
    : `<b>${esc(carName(win))}</b> (${esc(crewLine(win))}) won${gap ? ` by ${esc(margin(gap))}` : ''}${after}`;
}

/** A race called off, or stopped with no result (D4): the organiser's words for each part of the day, with their source. */
function offSection(r: CalendarRound): string {
  const o = raceOff(r);
  if (!o) return '';
  const notes = [...(r.calledOff ?? []), ...(r.noResults ?? [])].map(c => `<p class="pd-wk-empty">${esc(c.note.replace(/[.\s]+$/, ''))}. <a href="${esc(c.source)}">Source</a></p>`);
  return section(offWord(o), '', notes.join(''));
}

/** Sessions still to run, by the track's day: your time and the track's, MET Norway's forecast for each start (All 4);
 *  none has a page of its own (D2). */
function aheadSection(w: Weekend, list: readonly CalendarEntry[], used: Used): string {
  if (!list.length) return section('The day', '', '<p class="pd-wk-empty">The times are not published yet; they appear here as soon as they are.</p>');
  const days = new Map<string, CalendarEntry[]>();
  for (const e of list) days.set(trackDay(w, e.start), [...(days.get(trackDay(w, e.start)) ?? []), e]);
  const rows = [...days]
    .map(
      ([day, es]) =>
        `<h3 class="pd-wk-day">${esc(day)}</h3><div class="pd-wk-rows">` +
        es
          .map(
            e =>
              `<div class="pd-wk-row"><span class="pd-wk-when"><b>${yours(e.start, 'wt')}</b><small>Track ${trackTime(w, e.start)}</small></span><span class="pd-wk-name">${esc(plainName(e.session))}</span>` +
              `${forecast(w, e.start, used) || '<span class="pd-wk-wx"></span>'}<span class="pd-wk-go"></span></div>`,
          )
          .join('') +
        '</div>',
    )
    .join('');
  const note = '<p class="pd-wk-note">A session’s forecast is for its start while it is within ten days: the rain over that hour, or over six hours when it is further off. The result joins this page once it is curated from the organiser’s PDF.</p>';
  return section(SINGLE_EVENT_SLUGS.has(w.d.slug) ? 'The event' : 'The day', 'The track’s days: your time, the track’s underneath', rows + note);
}

/** The strip before a race: the next session by its plain name (the theme's script picks it from the timetable). */
const stripAhead = (w: Weekend, list: readonly CalendarEntry[]): string => strip({ ...w, sessions: list.map(e => ({ ...e, session: plainName(e.session) })) }, null);

/** An NLS race that is one of a season's 24h Qualifiers (rounds.json's), for the 24 Hours' side column. */
export type Qualifier = Pick<CalendarRound, 'round' | 'startDate' | 'endDate'>;

/** The NLS races the NLS's rounds.json names a season's 24h Qualifiers (D3), in its order. */
export function qualifiersIn(rounds: readonly Partial<SeriesRoundEntry>[], season: number): Qualifier[] {
  return rounds.flatMap(r =>
    typeof r.round === 'number' && typeof r.name === 'string' && /24h Qualifiers/i.test(r.name) && typeof r.startDate === 'string' && typeof r.endDate === 'string' && r.startDate.startsWith(`${season}-`)
      ? [{ round: r.round, startDate: r.startDate, endDate: r.endDate }]
      : [],
  );
}

// ── An NLS race day (D2, drawing O) ──────────────────────────────────────────

function raceDay(w: Weekend, race: NordRace | undefined): Page {
  const used = nothingUsed();
  const off = race ? undefined : raceOff(w.r);
  const hours = hoursOf(w);
  const parts = race ? [raceSection(race, ''), winnersSection(race), polesSection(w, race)] : off ? [offSection(w.r)] : [aheadSection(w, w.sessions, used)];
  const head = race ? strip(w, finalLine(w, race)) : off ? '' : stripAhead(w, w.sessions);
  const facts: [string, string][] = [['Track', 'Nordschleife and GP circuit']];
  if (hours) facts.push(['Race', `${hours} hours`]);
  if (race) facts.push(['Classes', `${capital(inWords(race.winners.length))} with a winner`]);
  // NLS4 and NLS5 are the 24 Hours' Qualifiers, and say so (D3, Default 8).
  const event = /24h Qualifiers/i.test(w.r.name)
    ? `<section class="pd-wk-box"><h3>The 24h Qualifiers</h3><a class="pd-wk-more" href="${seasonPath(EVENT, w.season)}">The 24 Hours Nürburgring →</a></section>`
    : '';
  const side = aside(w, Boolean(race), { title: 'At the track', place: false, facts, champ: null, unit: 'Race', before: event });
  const band = weekendBand(w, { crumb: `Race ${w.r.round} of ${(w.d.rounds ?? []).length}`, ...(hours ? { after: `${hours} hours` } : {}) });
  const body = `<div class="pd-wkp pd-s-${esc(w.d.slug)}">${band}${head}<div class="pd-wk-main"><div class="pd-wk-col">${parts.filter(Boolean).join('')}</div>${side}</div>${credit(used)}</div>`;
  return { path: w.path, title: `${w.d.short ?? w.d.name} · ${w.r.name} ${w.season}`, body: htmlBlock(body), template: 'page-wide' };
}

// ── The 24 Hours (D3, drawing E) ─────────────────────────────────────────────

/** A session on the 24 Hours' bar: each qualifying, Top Qualifying's stages, the warm-up and the race; not its checks,
 *  its walks or its grid. */
const onBar = (e: CalendarEntry): boolean => sessionKind(e.session) !== 'practice' || /warm/i.test(e.session);

/** The 24 Hours' bar (drawing E, Default 5): the event, each qualifying, Top Qualifying's stages as one, the warm-up and
 *  the race. Once the race is run it alone has a page, each other greyed as not stored (every session's PDF is on the
 *  organiser's results page, linked under the race); before it, each its day and your time, still to run. */
function eventBar(w: Weekend, race: NordRace | undefined, onRace: boolean): string {
  const groups = new Map<string, CalendarEntry[]>();
  for (const e of w.sessions.filter(onBar)) {
    const label = plainName(e.session).replace(/^(Top Qualifying)\s+\d+$/i, '$1');
    groups.set(label, [...(groups.get(label) ?? []), e]);
  }
  const entries: BarEntry[] = [{ label: 'Overview', note: 'the event', href: w.path, current: !onRace }];
  for (const [label, es] of groups) {
    const first = es[0];
    const isRace = /^race$/i.test(label);
    const end = isRace ? raceEnd(w, first) : es[es.length - 1].start;
    const days = [...new Set([trackWeekday(w, first.start), trackWeekday(w, end)])].join('–');
    const what = `${days}${/\(night\)/i.test(first.session) ? ' night' : ''}${es.length > 1 ? ` · ${inWords(es.length)} stages` : ''}`;
    if (race && isRace) entries.push({ label, note: `${esc(days)} · #${esc(race.overall[0].car)}`, href: `${w.path}race/`, current: onRace });
    else if (race) entries.push({ label, note: `${esc(what)} · not stored`, state: 'off' });
    else entries.push({ label, note: `${yours(first.start, 'wt')}${es.length > 1 ? esc(` · ${inWords(es.length)} stages`) : ''}`, state: 'up' });
  }
  return bar(w, entries);
}

/** The side column of the 24 Hours' pages: its length and classes, and the Qualifiers, each NLS race linked (D3). */
function eventAside(w: Weekend, race: NordRace | undefined, qualifiers: readonly Qualifier[]): string {
  const hours = hoursOf(w);
  const facts: [string, string][] = [];
  if (hours) facts.push(['Length', `${hours} hours`]);
  if (race) facts.push(['Classes', `${capital(inWords(race.winners.length))} with a winner`]);
  const rows = qualifiers.map(q => `<dt><a href="${weekendPath('nls', w.season, q.round)}">NLS${q.round}</a></dt><dd>${esc(longDates(q.startDate, q.endDate))}</dd>`).join('');
  const box = rows ? `<section class="pd-wk-box"><h3>The 24h Qualifiers</h3><dl>${rows}</dl></section>` : '';
  return aside(w, Boolean(race), { title: 'At the race', place: false, facts, champ: null, unit: 'Race', before: box });
}

/** The race's other ways on: every session's official PDF (the sessions the bar greys), the report its own line cites. */
const eventMore = (race: NordRace): string => `${pdf(race.sources.sessions, 'Every session’s official PDF')}${race.headline ? pdf(race.headline.source, 'The race report') : ''}`;

/** The 24 Hours' event page at its season's address, and once it has run, its race's page under it. */
function eventPages(w: Weekend, race: NordRace | undefined, qualifiers: readonly Qualifier[]): Page[] {
  const used = nothingUsed();
  const e = raceEntry(w);
  const ahead = w.sessions.filter(onBar);
  const parts = race ? [raceSection(race, e ? raceSpan(w, e) : '', eventMore(race)), winnersSection(race), topSection(w, race)] : [aheadSection(w, ahead, used)];
  const hours = hoursOf(w);
  const side = eventAside(w, race, qualifiers);
  const band = weekendBand(w, { crumb: null, season: String(w.season), ...(hours ? { num: String(hours) } : {}) });
  const frame = (top: string, onRace: boolean, inner: string): string =>
    htmlBlock(`<div class="pd-wkp pd-s-${esc(w.d.slug)}">${top}${eventBar(w, race, onRace)}<div class="pd-wk-main"><div class="pd-wk-col">${inner}</div>${side}</div>${credit(used)}</div>`);
  const pages: Page[] = [
    { path: w.path, title: `${w.r.name} ${w.season}`, body: frame(`${band}${race ? strip(w, finalLine(w, race)) : stripAhead(w, ahead)}`, false, parts.filter(Boolean).join('')), template: 'page-wide' },
  ];
  if (race) {
    const sub = e ? `<p class="pd-ss-sub">${esc(raceSpan(w, e))} at the track, ${yours(e.start, 'wt')} your time</p>` : '';
    const top = `<section class="pd-ss-band"><div class="pd-ss-band-in"><p class="pd-wk-crumb"><a href="${seriesPath(w.d.slug)}">${esc(w.d.name)}</a> › <a href="${w.path}">${w.season}</a></p><h1>Race</h1>${sub}</div></section>`;
    pages.push({ path: `${w.path}race/`, title: `${w.r.name} ${w.season}: Race`, body: frame(top, true, raceSection(race, '', eventMore(race))), template: 'page-wide' });
  }
  return pages;
}

// ── The roll of honour (Defaults 6 and 7) ────────────────────────────────────

/** A champions.json crew: the NLS's "A / B / C", the 24 Hours' "A, B, C". */
const crewOf = (names: string): string[] => names.split(/\s*[/,]\s*/).map(n => n.trim()).filter(Boolean);
/** champions.json's constructor ("Mercedes-AMG Team RAVENOL — Mercedes-AMG GT3"): the team and the car. Every object
 *  has a `constructor`, so a season without one is told by its type. */
const teamAndCar = (s: Champion): [string, string] => {
  const [team, car] = (typeof s.constructor === 'string' ? s.constructor : '').split(' — ');
  return [team ?? '', car ?? ''];
};

/** "Second win for Engel, first for Martin, Schiller and Stolz." */
function countLine(crew: readonly string[], nth: readonly number[], word: string): string {
  const by = new Map<number, string[]>();
  crew.forEach((n, i) => by.set(nth[i] ?? 1, [...(by.get(nth[i] ?? 1) ?? []), surnameOf(n)]));
  return [...by]
    .sort((a, b) => b[0] - a[0])
    .map(([n, names], i) => `${i === 0 ? `${capital(nthWord(n))} ${word}` : nthWord(n)} for ${andList(names)}`)
    .join(', ');
}

/** /series/<slug>/champions/: the NLS's champion crews since 2010; the 24 Hours' winning crews since 1970 as its Past
 *  winners (the old site's word, app/(app)/series/[slug]/page.tsx:206). Family C's page with a crew a row: the latest
 *  first, a table a decade, the most titles or wins, then the doorways. */
function nordschleifeChampions(d: SeriesData): Page {
  const one = SINGLE_EVENT_SLUGS.has(d.slug);
  const all = raceWins(d);
  const path = seriesPath(d.slug, 'champions');
  const title = one ? `${d.name} past winners` : `${d.name} champions`;
  const frame = (inner: string): string => htmlBlock(`<div class="pd-sr pd-s-${esc(d.slug)}">${band(d, all, roundToCome(d, all))}${tabs(d, 'champions')}<div class="pd-sr-main">${inner}</div></div>`);
  const seasons = [...(d.champions?.seasons ?? [])].sort((a, b) => b.year - a.year);
  if (!seasons.length) return { path, title, body: frame(`<section class="pd-sr-sec pd-chp"><p class="pd-mut">No ${one ? 'winners' : 'champions'} recorded yet.</p></section>`), template: 'page-wide' };

  const word = one ? 'win' : 'title';
  const unit = one ? 'race' : 'season';
  // Each season's place in each of its drivers' count, from the first.
  const counts = new Map<string, { name: string; years: Champion[] }>();
  const nth = new Map<number, number[]>();
  for (const s of [...seasons].reverse()) {
    nth.set(
      s.year,
      crewOf(s.driver).map(n => {
        const was = counts.get(joinKey(n));
        counts.set(joinKey(n), { name: was?.name ?? n, years: [...(was?.years ?? []), s] });
        return (was?.years.length ?? 0) + 1;
      }),
    );
  }
  const name = esc(d.name);
  const mast =
    `<header class="pd-ch-mast"><p class="pd-ch-kick">${name} · Roll of honour</p><h2 class="pd-ch-h">${one ? 'Past winners' : `${name} champions`}</h2>` +
    `<p class="pd-ch-intro">Every ${one ? 'winning' : 'champion'} crew since ${seasons[seasons.length - 1].year}, year by year: ${plural(seasons.length, unit)}, ${plural(counts.size, 'different driver')}.</p></header>`;

  const latest = seasons[0];
  const [team, car] = teamAndCar(latest);
  const colour = colourOf(d, team);
  const crew = crewOf(latest.driver);
  const lab = one ? 'The latest winners' : `Reigning champion${crew.length > 1 ? 's' : ''}`;
  const hero =
    `<section class="pd-ch-reign pd-ec-reign${darkColour(colour) ? ' is-dark' : ''}" style="--t:${colour}"><div class="pd-ch-rin">` +
    `<p class="pd-ch-lab"><span>${lab}</span> ${latest.year} ${unit}</p><h3>${crew.map(n => `<span>${esc(n)}</span>`).join('')}</h3>` +
    `<p class="pd-ch-sub"><b>${esc([team, car].filter(Boolean).join(' · '))}</b><b>${esc(countLine(crew, nth.get(latest.year) ?? [], word))}</b></p></div>` +
    `<i class="pd-ch-big" aria-hidden="true">${latest.year}</i></section>`;

  const decade = (y: number): number => Math.floor(y / 10) * 10;
  const decs = [...new Set(seasons.map(s => decade(s.year)))]
    .map(x => {
      const list = seasons.filter(s => decade(s.year) === x);
      const rows = list
        .map(s => {
          const [t, c] = teamAndCar(s);
          const marks = nth.get(s.year) ?? [];
          const names = crewOf(s.driver)
            .map((n, i) => `${esc(n)}${(marks[i] ?? 1) > 1 ? `<sup>×${marks[i]}</sup>` : ''}`)
            .join(', ');
          return `<tr><td class="yr">${s.year}</td><td class="ch" style="--t:${colourOf(d, t)}"><i class="tb"></i><b>${names}</b><small>${esc([t, c].filter(Boolean).join(' · '))}</small></td></tr>`;
        })
        .join('');
      return (
        `<section class="pd-ch-dec" id="pd-ch-${x}s" data-dec="${x}s"><h2>${x}s <small>${plural(list.length, unit)}</small></h2>` +
        `<table class="pd-ec-roll"><thead><tr><th>Year</th><th>${one ? 'Winners' : 'Champions'}</th></tr></thead><tbody>${rows}</tbody></table></section>`
      );
    })
    .join('');

  // The most titles or wins: the top five and everyone level with the fifth, in the order they reached the count, a
  // driver with one alone left out; the record's line from record-notes.json.
  const ranked = [...counts.values()].filter(x => x.years.length > 1).sort((a, b) => b.years.length - a.years.length || a.years[a.years.length - 1].year - b.years[b.years.length - 1].year);
  const fifth = ranked[4]?.years.length ?? 0;
  const lead = d.champions?.records?.drivers?.lead?.trim();
  const squares = (colours: readonly string[]): string => `<span class="sq">${colours.map(c => `<i style="--t:${c}"></i>`).join('')}</span>`;
  const most = ranked.length
    ? `<section class="pd-ch-recs pd-ec-recs"><div class="pd-ch-rec"><h3>Most ${word}s</h3><ol>${ranked
        .filter((x, i) => i < 5 || x.years.length === fifth)
        .map(x => `<li><b>${esc(x.name)}</b>${squares(x.years.map(s => colourOf(d, teamAndCar(s)[0])))}<span class="n">${x.years.length}</span></li>`)
        .join('')}</ol>` +
      `<blockquote>${lead ? `<b>${esc(/[.!?]$/.test(lead) ? lead : `${lead}.`)}</b> ` : ''}One square per ${word}.</blockquote></div></section>`
    : '';
  const inner = `<div class="pd-sr-sec pd-chp">${mast}${hero}<div class="pd-ch-decs">${decs}</div>${most}${championsFoot(d, '', { blog: false })}</div>`;
  return { path, title, body: frame(inner), template: 'page-wide' };
}

// ── The kit ──────────────────────────────────────────────────────────────────

/** What family D's kit needs from the publisher beyond SeriesData. */
export interface NordschleifeOptions {
  /** race-results.json's races for a season, checked (raceResultsOf); [] where the file holds none for the season. A
   *  file the reader refuses throws, and the run stops before anything is published. */
  races: (slug: string, season: number) => readonly NordRace[];
  /** The NLS races that are a season's 24h Qualifiers, for the 24 Hours' event page (D3); rounds.json's (qualifiersIn). */
  qualifiers?: (season: number) => readonly Qualifier[];
  /** The publisher's log: a round drawn as to come although a later one has its result curated. */
  log?: (line: string) => void;
}

/** The series' data as family D's pages read it: the results from the curated file, so a page drawn from stored data
 *  shows what the file holds; the stored results where the file holds no race. */
export function nordschleifeData(d: SeriesData, races: readonly NordRace[]): SeriesData {
  return races.length ? { ...d, results: nordschleifeRounds(d.slug, races, d.rounds ?? []) } : d;
}

/** Family D's kit (O37, KITS.D in scripts/wp-publish.mts): the NLS's season and its race days, the 24 Hours' event and
 *  race pages, the Results fold, the roll of honour; no Standings (no source publishes them) and no standings block. */
export function nordschleifeKit(o: NordschleifeOptions): FamilyKit {
  // The file is read once a run for each series and season: the Results fold asks for it once a row.
  const read = new Map<string, readonly NordRace[]>();
  const racesOf = (d: SeriesData): readonly NordRace[] => {
    if (!d.season) return [];
    const key = `${d.slug} ${d.season}`;
    if (!read.has(key)) read.set(key, o.races(d.slug, d.season));
    return read.get(key) ?? [];
  };
  const raceOfRound = (d: SeriesData, round: number | null): NordRace | undefined => racesOf(d).find(r => r.round === round);
  return {
    weekendPages: d => {
      if (!built(d, 'weekends') || !d.season || !d.rounds?.length) return [];
      const season = d.season;
      const races = racesOf(d);
      if (SINGLE_EVENT_SLUGS.has(d.slug)) return d.rounds.flatMap(r => eventPages(weekendOf(d, season, r), races.find(x => x.round === r.round), o.qualifiers?.(season) ?? []));
      const last = Math.max(0, ...races.map(r => r.round));
      return [
        seasonPage(d, season, { unit: 'Race' }),
        ...d.rounds.map(r => {
          const race = races.find(x => x.round === r.round);
          if (!race && r.round < last && !raceOff(r)) o.log?.(`${d.slug} R${r.round}: no result curated, though race ${last}'s is; drawn as to come`);
          return raceDay(weekendOf(d, season, r), race);
        }),
      ];
    },
    resultsFold: (d, r) => {
      const race = raceOfRound(d, r.round);
      return race ? `${overallTable(race)}${(race.disqualified ?? []).map(disqualifiedLine).join('')}` : '';
    },
    resultsMore: (d, r) => {
      const race = raceOfRound(d, r.round);
      return race ? `<a class="pd-rs-all" href="${esc(race.sources.result)}">The official result (PDF), every car →</a>` : '';
    },
    championsPage: nordschleifeChampions,
    overviewStandings: () => '',
    pageData: d => nordschleifeData(d, racesOf(d)),
  };
}
