// Family B's data (slot O35): IndyCar, NASCAR Cup and Formula E, every session of a round from each series' own results
// (the operator's answers of 12 Nov: indycar.com's results service, NASCAR's race feed, fiaformulae.com's result pages),
// each name as the series' drivers.json spells it when every word matches. Pure, as render.ts: the sources' answers in, the stored
// shapes out. The publisher (scripts/wp-publish.mts, family B's block) fetches and keeps them; the pages that read them
// join this file in O35's third PR.
//
// Every table keeps Formula 1's columns where a series has them (render.ts), so the pages read the three as they read
// Formula 1: a race's Pos, Driver, Team, Grid (the starting place, which all three print, and which tells a round stored
// in this shape from one stored before it: inShape), Laps (IndyCar's and NASCAR's: laps and gaps, B6), Time (the winner's
// total, then the gap, "+N laps", or why a car stopped, as the series writes it) and Pts (as the series gives them,
// bonuses included); a practice's best lap as Time, then Gap and Laps; an oval's qualifying and NASCAR's the Time and the
// Speed it is ranked by.

import * as cheerio from 'cheerio';
import type { SeriesRoundEntry } from '@/lib/types';
import {
  built,
  escapeHtml,
  seasonPath,
  seriesPath,
  sessionKind,
  sessionSlug,
  type CalendarEntry,
  type CalendarRound,
  type CalledOff,
  type FamilyKit,
  type Page,
  type ResultRound,
  type ResultSession,
  type SeriesData,
  type Table,
} from './render';
import { spelledAsRoster } from './multi-race';
import { codeOf, htmlBlock, pointsTable, raceWins, teamLabel, tick, weekendPoints } from './series';
import {
  aside,
  bar,
  bestTime,
  championship,
  classTable,
  cols,
  credit,
  forecastBox,
  nextRound,
  nothingUsed,
  podium,
  resultTabs,
  seasonPage,
  section,
  sessionBand,
  sessionCard,
  sessionPath,
  strip,
  tabAnchor,
  teamAt,
  trackDay,
  trackWeekday,
  weekendBand,
  weekendOf,
  weekendRows,
  yours,
  type BarEntry,
  type Standing,
  type TabPanel,
  type Used,
  type Weekend,
} from './weekend';

const RACE_COLUMNS = ['Pos', 'Driver', 'Team', 'Grid', 'Laps', 'Time', 'Pts'];
const FE_RACE_COLUMNS = ['Pos', 'Driver', 'Team', 'Grid', 'Time', 'Pts'];
const STAGE_COLUMNS = ['Pos', 'Driver', 'Team', 'Pts'];
const TIMED_COLUMNS = ['Pos', 'Driver', 'Team', 'Time', 'Gap', 'Laps'];
const RUN_COLUMNS = ['Pos', 'Driver', 'Team', 'Time', 'Speed'];
const FE_PRACTICE_COLUMNS = ['Pos', 'Driver', 'Team', 'Time', 'Gap'];
const FE_QUALIFYING_COLUMNS = ['Pos', 'Driver', 'Team', 'Time'];

type Spell = (name: string) => string | null;

const clean = (s: unknown): string => (typeof s === 'string' ? s : typeof s === 'number' ? String(s) : '').replace(/\s+/g, ' ').trim();
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);

/** A clock as the series writes it, its leading zero hours and minutes dropped: "01:51:38.7603" → "1:51:38.7603",
 *  "00:58.5716" → "58.5716", NASCAR's "0:49:07" → "49:07". */
const clock = (s: unknown): string =>
  clean(s)
    .replace(/^(?:0?0:)+/, '')
    .replace(/^0(?=\d)/, '');

/** Seconds as a lap time, counted in whole milliseconds so 119.9999 reads "2:00.000", never "1:60.000"; '' for none. */
function seconds(n: number | null): string {
  if (n === null || !(n > 0)) return '';
  const ms = Math.round(n * 1000);
  const m = Math.floor(ms / 60_000);
  const s = ((ms - m * 60_000) / 1000).toFixed(3);
  return m ? `${m}:${s.padStart(6, '0')}` : s;
}

const lapsDown = (n: number): string => (n === 1 ? '+1 lap' : `+${n} laps`);

// ── Names ────────────────────────────────────────────────────────────────────

/** A name's words for comparing two spellings: case and accents dropped, the letters NFD keeps whole written plainly,
 *  the words sorted, so "Alex Palou" meets "Álex Palou" and "António Félix Da Costa" "António Félix da Costa". The same
 *  rule as family C's (endurance.ts, O34); one of the two goes once both are merged. */
export function nameKey(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/ø/g, 'o')
    .replace(/æ/g, 'ae')
    .replace(/œ/g, 'oe')
    .replace(/ß/g, 'ss')
    .replace(/ł/g, 'l')
    .replace(/đ/g, 'd')
    .replace(/ı/g, 'i')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .sort()
    .join(' ');
}

/** drivers.json's spelling of a name when every word of it matches one name there, or one a driver lists under `also`
 *  (a name a source writes otherwise: "John H. Nemechek"), else null; two people with the same words spell neither. */
export function nameSpeller(people: readonly (string | { name: string; also?: readonly string[] })[]): Spell {
  const byKey = new Map<string, string | null>();
  for (const p of people) {
    const name = typeof p === 'string' ? p : p.name;
    for (const s of typeof p === 'string' ? [p] : [p.name, ...(p.also ?? [])]) {
      const key = nameKey(s);
      if (!key) continue;
      byKey.set(key, byKey.has(key) && byKey.get(key) !== name ? null : name);
    }
  }
  return name => byKey.get(nameKey(name)) ?? null;
}

/** A name written entirely in capitals, in ordinary case ("CUPRA KIRO" → "Cupra Kiro"); any other unchanged. */
export function tidyCaps(name: string): string {
  if (/\p{Ll}/u.test(name)) return name;
  return name.toLowerCase().replace(/(^|[\s'-])(\p{Ll})/gu, (_, sep: string, ch: string) => sep + ch.toUpperCase());
}

/** A team as the result names it. Formula E writes its teams in capitals: those take the spelling of drivers.json's team
 *  with the same words, or the one team whose words they all hold ("LOLA YAMAHA ABT FORMULA E TEAM" → "Lola Yamaha
 *  ABT"), else ordinary case. A name in mixed case (IndyCar's, NASCAR's) is kept as written. */
export function teamSpeller(teams: readonly string[]): (name: string) => string {
  const keyed = teams.map(t => ({ name: t, words: new Set(nameKey(t).split(' ')) }));
  return name => {
    const written = clean(name);
    if (/\p{Ll}/u.test(written) || !written) return written;
    const words = nameKey(written).split(' ');
    const same = keyed.find(t => t.words.size === words.length && words.every(w => t.words.has(w)));
    if (same) return same.name;
    const within = keyed.filter(t => [...t.words].every(w => words.includes(w)));
    return within.length === 1 ? within[0].name : tidyCaps(written);
  };
}

/** Every table's Driver and Team columns spelled again, a run at a time, so an edit to drivers.json or team-names.json
 *  reaches the rounds already kept; a name drivers.json does not know stays as stored. */
export function respell(rounds: readonly ResultRound[], spell: Spell, team: (name: string) => string = name => name): ResultRound[] {
  const again = (s: ResultSession): ResultSession => ({
    ...s,
    tables: s.tables.map(t => {
      const at = t.columns.indexOf('Driver');
      const club = t.columns.indexOf('Team');
      if (at < 0 && club < 0) return t;
      return { ...t, rows: t.rows.map(row => row.map((cell, i) => (i === at ? (spell(cell) ?? cell) : i === club && cell ? team(cell) : cell))) };
    }),
  });
  return rounds.map(r => ({ ...r, sessions: r.sessions.map(again), ...(r.others ? { others: r.others.map(again) } : {}) }));
}

// ── Matching an event to its round ───────────────────────────────────────────

const dayNumber = (iso: string): number => Date.parse(`${iso.slice(0, 10)}T00:00:00Z`) / 86_400_000;

/** Whether a day is within `before` days ahead of a round's start and `after` days past its end. */
export const nearRound = (day: string, r: Pick<SeriesRoundEntry, 'startDate' | 'endDate'>, before: number, after: number): boolean =>
  dayNumber(day) >= dayNumber(r.startDate) - before && dayNumber(day) <= dayNumber(r.endDate) + after;

/** The share of two names' words they have in common (the words in brackets aside: rounds.json's "(Phoenix Raceway)"). */
function likeness(a: string, b: string): number {
  const words = (s: string) => new Set(nameKey(s.replace(/\([^)]*\)/g, ' ')).split(' ').filter(Boolean));
  const x = words(a);
  const y = words(b);
  const shared = [...x].filter(w => y.has(w)).length;
  return shared / (x.size + y.size - shared || 1);
}

/** Each round's event by name, the closest first, never one event for two rounds, and at least half the words shared:
 *  the "110th Running of the Indianapolis 500" is rounds.json's "110th Indianapolis 500". A sponsor's new name rounds.json
 *  has not taken leaves its round unmatched, logged by the caller. */
export function matchByName<T extends { name: string }>(events: readonly T[], rounds: readonly Pick<SeriesRoundEntry, 'round' | 'name'>[]): Map<number, T> {
  const pairs = rounds.flatMap(r => events.map(e => ({ round: r.round, e, score: likeness(r.name, e.name) }))).filter(p => p.score >= 0.5);
  pairs.sort((a, b) => b.score - a.score);
  const out = new Map<number, T>();
  const used = new Set<T>();
  for (const p of pairs) {
    if (out.has(p.round) || used.has(p.e)) continue;
    out.set(p.round, p.e);
    used.add(p.e);
  }
  return out;
}

// ── IndyCar: indycar.com's results service ───────────────────────────────────

export interface IndyCarEvent {
  id: number;
  name: string;
  /** As SeasonDropDown lists them, the latest first. */
  sessions: { id: number; name: string }[];
}

/** The season's events from SeasonDropDown's answer (every season IndyCar keeps, each with its events and sessions). */
export function indycarEvents(raw: string, season: number): IndyCarEvent[] {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return [];
  }
  const year = Array.isArray(data) ? data.find(y => isObj(y) && clean(y.Year) === String(season)) : null;
  const events = isObj(year) && Array.isArray(year.Events) ? year.Events : [];
  return events.filter(isObj).map(e => ({
    id: Number(e.EventID),
    name: clean(e.EventName),
    sessions: (Array.isArray(e.Sessions) ? e.Sessions : []).filter(isObj).map(s => ({ id: Number(s.EventsSessionID), name: clean(s.SessionName) })),
  }));
}

/**
 * A session as IndyCar names it, as the pages name it: the race "Race"; every part of qualifying one session,
 * "Qualifying", each part a table ("Combined Qualifying" and a lone "Qualifying" the table "Qualifying", the grid;
 * "Qualifying - Round 2" the table "Round 2"); "Warmup" "Warm-up"; any other as written. IndyCar wrote "Qualifications"
 * and "Firstone" at its first two rounds of 2026.
 */
export function indycarLabel(name: string): { label: string; title: string } {
  const n = clean(name).replace(/\bQualifications\b/gi, 'Qualifying').replace(/\bFirstone\b/g, 'Firestone');
  if (/^race$/i.test(n)) return { label: 'Race', title: 'Race' };
  if (/^(combined )?qualifying$/i.test(n)) return { label: 'Qualifying', title: 'Qualifying' };
  const part = /^qualifying\s+-+\s+(.+)$/i.exec(n);
  if (part) return { label: 'Qualifying', title: part[1] };
  if (/^warm-?up$/i.test(n)) return { label: 'Warm-up', title: 'Warm-up' };
  return { label: n, title: n };
}

interface IndyCarRecord {
  PositionFinish?: unknown;
  PositionStart?: unknown;
  DriverName?: unknown;
  TeamName?: unknown;
  ElapsedTime?: unknown;
  LapsComplete?: unknown;
  LapsDown?: unknown;
  BestLapTime?: unknown;
  Difference?: unknown;
  Status?: unknown;
  PointsEarned?: unknown;
  SpeedAvg?: unknown;
  IsDeleted?: unknown;
}

/** "+0.8731" from IndyCar's Difference, "+1:01.9774" from the "01:01.9774" it writes past a minute (St. Petersburg 2026);
 *  '' for the leader's "--.----" and a lapped car's "-". */
const icGap = (d: unknown): string => (/^\d+(?::\d{2})*(?:\.\d+)?$/.test(clean(d)) ? `+${clock(d)}` : '');

/**
 * One session from EventsSessionDetails' answer: its rows as classified, its day (SessionDate "7/20/2026" as YYYY-MM-DD)
 * and whether it is the race. A race's row: Grid from the start, Laps completed, Time the winner's elapsed time, a car
 * on the lead lap's gap, a lapped car's laps down, or why a car stopped ("Contact"), and the official points (the
 * Indianapolis 500's qualifying points among its race's, as IndyCar's own points table counts them). An oval's
 * qualifying ranks by the run's total time and its average speed; every other session by the best lap, its gap and the
 * laps run. A session that gives points of its own outside a race keeps them in a Pts column. Null for an unreadable
 * answer or one with no rows.
 */
export function indycarSession(raw: string, title: string, spell: Spell): { table: Table; day: string | null; race: boolean } | null {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isObj(data) || !Array.isArray(data.records)) return null;
  const date = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(clean(data.SessionDate));
  const day = date ? `${date[3]}-${date[1].padStart(2, '0')}-${date[2].padStart(2, '0')}` : null;
  const race = clean(data.SessionType) === 'R';
  // IndyCar marks its ovals O and the Indianapolis oval I (its road course is R, the streets S).
  const oval = /^[OI]$/.test(clean(data.TrackType));
  const records = (data.records as unknown[])
    .filter(isObj)
    .map(r => r as IndyCarRecord)
    .filter(r => r.IsDeleted !== true && (num(r.PositionFinish) ?? 0) >= 1)
    .sort((a, b) => (num(a.PositionFinish) ?? 0) - (num(b.PositionFinish) ?? 0));
  if (records.length === 0) return null;
  const who = (r: IndyCarRecord): string[] => [String(num(r.PositionFinish)), spell(clean(r.DriverName)) ?? clean(r.DriverName), clean(r.TeamName)];
  const pts = (r: IndyCarRecord): string => (num(r.PointsEarned) === null ? '' : String(num(r.PointsEarned)));
  if (race) {
    const rows = records.map(r => {
      const status = clean(r.Status);
      const down = num(r.LapsDown) ?? 0;
      const time = num(r.PositionFinish) === 1 ? clock(r.ElapsedTime) : status && !/^running$/i.test(status) ? status : down > 0 ? lapsDown(down) : icGap(r.Difference);
      const grid = num(r.PositionStart);
      return [...who(r), grid && grid > 0 ? String(grid) : '', num(r.LapsComplete) === null ? '' : String(num(r.LapsComplete)), time, pts(r)];
    });
    return { table: { title, columns: RACE_COLUMNS, rows }, day, race };
  }
  const scored = records.some(r => (num(r.PointsEarned) ?? 0) > 0);
  const withPts = (columns: string[], rows: string[][]): Table =>
    scored ? { title, columns: [...columns, 'Pts'], rows: rows.map((row, i) => [...row, pts(records[i])]) } : { title, columns, rows };
  if (oval && clean(data.SessionType) === 'Q') {
    const rows = records.map(r => {
      const total = clock(r.ElapsedTime);
      const speed = num(r.SpeedAvg);
      return [...who(r), /^\d/.test(total) ? total : 'No time', speed && speed > 0 ? speed.toFixed(3) : ''];
    });
    return { table: withPts(RUN_COLUMNS, rows), day, race };
  }
  const rows = records.map(r => [...who(r), clock(r.BestLapTime), icGap(r.Difference), num(r.LapsComplete) === null ? '' : String(num(r.LapsComplete))]);
  return { table: withPts(TIMED_COLUMNS, rows), day, race };
}

/** Running order, from the order the sources list a round's sessions and each session's day. */
interface Placed {
  label: string;
  table: Table;
  race: boolean;
  day: string | null;
  order: number;
}

/** Sessions as a round holds them: the races in `sessions` (the main race last), the rest in `others`, in running order
 *  (by day, then as listed); the tables of one label (qualifying's parts) one session, its grid first, then the parts in
 *  running order. */
function sessionsOf(placed: readonly Placed[]): { sessions: ResultSession[]; others: ResultSession[] } {
  const ordered = [...placed].sort((a, b) => (a.day ?? '').localeCompare(b.day ?? '') || a.order - b.order);
  const byLabel = new Map<string, { label: string; race: boolean; tables: Table[] }>();
  for (const p of ordered) {
    const s = byLabel.get(p.label) ?? { label: p.label, race: p.race, tables: [] };
    s.tables.push(p.table);
    byLabel.set(p.label, s);
  }
  const grouped = [...byLabel.values()].map(s => {
    if (s.tables.length === 1) return { label: s.label, race: s.race, tables: [{ ...s.tables[0], title: s.label }] };
    const grid = s.tables.filter(t => t.title === s.label);
    return { label: s.label, race: s.race, tables: [...grid, ...s.tables.filter(t => t.title !== s.label)] };
  });
  return {
    sessions: grouped.filter(s => s.race).map(({ label, tables }) => ({ label, tables })),
    others: grouped.filter(s => !s.race).map(({ label, tables }) => ({ label, tables })),
  };
}

/**
 * An IndyCar event as its round: each listed session's answer read (`answers` by session id; null where the request
 * went unanswered), the race in `sessions`, the rest in running order. Nothing (and what was missed) when a request went
 * unanswered or the race's day lies more than three days from the round's dates (a name matched to the wrong round): the
 * stored round stays and is asked again next run. A session listed with no rows is left out.
 */
export function indycarRound(
  entry: Pick<SeriesRoundEntry, 'round' | 'name' | 'startDate' | 'endDate'>,
  event: IndyCarEvent,
  answers: ReadonlyMap<number, string | null>,
  spell: Spell,
): { round: ResultRound | null; missed: string[] } {
  const missed: string[] = [];
  const placed: Placed[] = [];
  let raceDay: string | null = null;
  event.sessions.forEach((s, i) => {
    const raw = answers.get(s.id);
    if (raw === undefined || raw === null) {
      missed.push(s.name);
      return;
    }
    const { label, title } = indycarLabel(s.name);
    const got = indycarSession(raw, title, spell);
    if (!got) return;
    if (got.race) raceDay = got.day;
    placed.push({ label, table: got.table, race: got.race, day: got.day, order: event.sessions.length - i });
  });
  if (raceDay !== null && !nearRound(raceDay, entry, 3, 3)) missed.push(`the race on ${raceDay}, outside round ${entry.round}'s dates`);
  if (missed.length > 0 || placed.length === 0) return { round: null, missed };
  const { sessions, others } = sessionsOf(placed);
  return { round: { round: entry.round, name: entry.name, date: raceDay ?? entry.endDate, sessions, others }, missed };
}

// ── NASCAR: its race feed (cf.nascar.com) ────────────────────────────────────

export interface NascarRace {
  id: number;
  name: string;
  /** YYYY-MM-DD, the day NASCAR dates the race. */
  day: string;
  /** A points race (race_type_id 1); the Clash, the Duels and the All-Star Race are not. */
  points: boolean;
  /** Its start as the list writes it, to order two races of one day (the Duels). */
  start: string;
}

/** The season's races from race_list_basic.json. */
export function nascarRaces(raw: string): NascarRace[] {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return [];
  }
  return (Array.isArray(data) ? data : [])
    .filter(isObj)
    .filter(r => typeof r.race_id === 'number' && /^\d{4}-\d{2}-\d{2}/.test(clean(r.race_date)))
    .map(r => ({ id: r.race_id as number, name: clean(r.race_name), day: clean(r.race_date).slice(0, 10), points: r.race_type_id === 1, start: clean(r.race_date) }));
}

/** Each round's points race by its day (within a day of the round's), and the Duels a Daytona 500 round also holds: the
 *  races named Duel in the four days before it, in the order they ran. They pay the top ten championship points. */
export function nascarRoundRaces(races: readonly NascarRace[], rounds: readonly Pick<SeriesRoundEntry, 'round' | 'startDate' | 'endDate'>[]): Map<number, { race: NascarRace; duels: NascarRace[] }> {
  const out = new Map<number, { race: NascarRace; duels: NascarRace[] }>();
  for (const r of rounds) {
    const race = races.filter(x => x.points && nearRound(x.day, r, 1, 1));
    if (race.length !== 1) continue;
    const duels = races
      .filter(x => !x.points && /\bduel\b/i.test(x.name) && nearRound(x.day, r, 4, 0) && x.day < r.startDate)
      .sort((a, b) => a.start.localeCompare(b.start) || a.id - b.id);
    out.set(r.round, { race: race[0], duels });
  }
  return out;
}

interface NascarFinish {
  finishing_position?: unknown;
  starting_position?: unknown;
  car_number?: unknown;
  driver_fullname?: unknown;
  team_name?: unknown;
  laps_completed?: unknown;
  finishing_status?: unknown;
  points_earned?: unknown;
  diff_laps?: unknown;
  diff_time?: unknown;
}

const carOf = (v: unknown): string => clean(v).replace(/^\*+/, '');

/**
 * A weekend feed's race as a session (`label`: "Race", "Duel 1"): its classification, then each stage's top ten and the
 * points it paid ("Stage 1", "Stage 2"; the Coca-Cola 600's three); its practices and qualifying beside it in running
 * order, each car's team from the race; and the race's day. Time is the winner's race time, then each car's gap
 * (diff_time, in milliseconds), "+N laps" (diff_laps, or its laps against the winner's where the feed gives a car none:
 * Austin Hill, entered for no points), or its status when it stopped ("Accident"). A car that did not qualify
 * (position 0) is left out; a practice or qualifying with no time (called off, the field set by the rule book) too.
 */
export function nascarWeekend(raw: string, label: string, spell: Spell): { race: ResultSession | null; others: ResultSession[]; day: string | null } | null {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  const race = isObj(data) && Array.isArray(data.weekend_race) && isObj(data.weekend_race[0]) ? data.weekend_race[0] : null;
  if (!race) return null;
  const finish = (Array.isArray(race.results) ? race.results : [])
    .filter(isObj)
    .map(r => r as NascarFinish)
    .filter(r => (num(r.finishing_position) ?? 0) >= 1)
    .sort((a, b) => (num(a.finishing_position) ?? 0) - (num(b.finishing_position) ?? 0));
  const teams = new Map(finish.map(r => [carOf(r.car_number), clean(r.team_name)]));
  const name = (n: unknown): string => spell(clean(n)) ?? clean(n);
  const tables: Table[] = [];
  if (finish.length) {
    const lead = num(finish[0].laps_completed);
    const rows = finish.map(r => {
      const status = clean(r.finishing_status);
      const laps = num(r.laps_completed);
      const down = Math.max(num(r.diff_laps) ?? 0, lead !== null && laps !== null ? lead - laps : 0);
      const gap = num(r.diff_time) ?? 0;
      const time = num(r.finishing_position) === 1 ? clock(race.total_race_time) : status && !/^running$/i.test(status) ? status : down > 0 ? lapsDown(down) : gap > 0 ? `+${seconds(gap / 1000)}` : '';
      const grid = num(r.starting_position);
      return [String(num(r.finishing_position)), name(r.driver_fullname), clean(r.team_name), grid && grid > 0 ? String(grid) : '', laps === null ? '' : String(laps), time, String(num(r.points_earned) ?? '')];
    });
    tables.push({ title: label, columns: RACE_COLUMNS, rows });
    const stages = (Array.isArray(race.stage_results) ? race.stage_results : []).filter(isObj).sort((a, b) => (num(a.stage_number) ?? 0) - (num(b.stage_number) ?? 0));
    for (const s of stages) {
      const rows = (Array.isArray(s.results) ? s.results : [])
        .filter(isObj)
        .filter(r => (num(r.finishing_position) ?? 0) >= 1)
        .sort((a, b) => (num(a.finishing_position) ?? 0) - (num(b.finishing_position) ?? 0))
        .map(r => [String(num(r.finishing_position)), name(r.driver_fullname), teams.get(carOf(r.car_number)) ?? '', String(num(r.stage_points) ?? '')]);
      if (rows.length) tables.push({ title: `Stage ${num(s.stage_number)}`, columns: STAGE_COLUMNS, rows });
    }
  }
  const placed: Placed[] = [];
  const runs = isObj(data) && Array.isArray(data.weekend_runs) ? data.weekend_runs.filter(isObj) : [];
  runs.forEach((run, i) => {
    const results = (Array.isArray(run.results) ? run.results : []).filter(isObj).filter(r => (num(r.finishing_position) ?? 0) >= 1);
    if (!results.some(r => (num(r.best_lap_time) ?? 0) > 0)) return;
    results.sort((a, b) => (num(a.finishing_position) ?? 0) - (num(b.finishing_position) ?? 0));
    const qualifying = run.run_type === 2;
    const runName = clean(run.run_name);
    const part = /\s-{1,2}\s(.+)$/.exec(runName);
    const label = qualifying ? 'Qualifying' : runName.replace(/^NCS\s+/i, '');
    const title = qualifying ? (part ? part[1] : 'Qualifying') : label;
    const who = (r: Record<string, unknown>): string[] => [String(num(r.finishing_position)), name(r.driver_name), teams.get(carOf(r.car_number)) ?? ''];
    const rows = qualifying
      ? results.map(r => [...who(r), seconds(num(r.best_lap_time)), (num(r.best_lap_speed) ?? 0) > 0 ? (num(r.best_lap_speed) as number).toFixed(3) : ''])
      : results.map((r, j) => {
          const delta = Math.abs(num(r.delta_leader) ?? 0);
          return [...who(r), seconds(num(r.best_lap_time)), j > 0 && delta > 0 ? `+${seconds(delta)}` : '', num(r.laps_completed) === null ? '' : String(num(r.laps_completed))];
        });
    placed.push({ label, table: { title, columns: qualifying ? RUN_COLUMNS : TIMED_COLUMNS, rows }, race: false, day: clean(run.run_date_utc) || null, order: i });
  });
  const day = /^\d{4}-\d{2}-\d{2}/.test(clean(race.race_date)) ? clean(race.race_date).slice(0, 10) : null;
  return { race: tables.length ? { label, tables } : null, others: sessionsOf(placed).others, day };
}

// ── Formula E: fiaformulae.com's result pages ────────────────────────────────

/** Formula E's season number on its site: season 12 is the 2025-26 championship, our 2026. */
export const feSeason = (season: number): number => season - 2014;

/** Whether the page's round is rounds.json's: a word of the slug's place ("12-shanghai", "2-ciudad-de-mexico") among the
 *  words of the round's name ("Mexico City E-Prix"), so a round Formula E numbers otherwise (a race called off, the
 *  rounds after it moved up) is left as stored, never kept under another round's name. The two races of one place pass
 *  either way. */
export function feSlugFits(slug: string, name: string): boolean {
  const words = new Set(nameKey(name).split(' '));
  return nameKey(slug.replace(/^\d+-/, '').replace(/-/g, ' '))
    .split(' ')
    .some(w => w.length > 2 && words.has(w));
}

/** The season's rounds as the results page links them ("12-shanghai"), keyed by their number. */
export function feRounds(html: string, feSeasonNumber: number): Map<number, string> {
  const $ = cheerio.load(html);
  const out = new Map<number, string>();
  $('a[href*="results-and-standings"]').each((_, a) => {
    const href = $(a).attr('href') ?? '';
    const q = new URLSearchParams(href.split('?')[1] ?? '');
    const slug = q.get('round');
    if (q.get('season') !== String(feSeasonNumber) || !slug || q.get('session')) return;
    const n = /^(\d+)-/.exec(slug);
    if (n && !out.has(Number(n[1]))) out.set(Number(n[1]), slug);
  });
  return out;
}

export type FeKind = 'race' | 'qualifying' | 'practice';

/** A round's sessions as its page links them, in running order (the page lists the latest first): "free-practice-1" as
 *  Practice 1, "qualifying" as Qualifying, "race" as Race. */
export function feSessions(html: string, slug: string): { key: string; label: string; kind: FeKind }[] {
  const $ = cheerio.load(html);
  const keys: string[] = [];
  $('a[href*="results-and-standings"]').each((_, a) => {
    const q = new URLSearchParams(($(a).attr('href') ?? '').split('?')[1] ?? '');
    const key = q.get('session');
    if (q.get('round') === slug && key && !keys.includes(key)) keys.push(key);
  });
  return keys.reverse().flatMap((key): { key: string; label: string; kind: FeKind }[] => {
    const fp = /^free-practice-(\d+)$/.exec(key);
    if (fp) return [{ key, label: `Practice ${fp[1]}`, kind: 'practice' }];
    if (key === 'qualifying') return [{ key, label: 'Qualifying', kind: 'qualifying' }];
    if (key === 'race') return [{ key, label: 'Race', kind: 'race' }];
    return [];
  });
}

/**
 * One session's table from its result page, read by its headings (Pos, Driver, Team, Grid, Time, Gap, Pts: the page
 * repeats Time and Pts for its narrow layout, the first is read). A race's lapped car "+1 lap" where the page writes
 * "1 Lap"; a car the page lists unplaced keeps what the page writes ("—", "DSQ"). The driver is the link to his page (a
 * row without one is left out: none in 2026); the team as teamSpeller spells Formula E's capitals. Null when the page
 * holds no such table.
 */
export function feTable(html: string, kind: FeKind, title: string, spell: Spell, team: (name: string) => string): Table | null {
  const $ = cheerio.load(html);
  const table = $('table').first();
  if (!table.length) return null;
  const heads = table
    .find('thead th')
    .map((_, th) => clean($(th).text()).toLowerCase())
    .get();
  const at = (word: string): number => heads.findIndex(h => h.startsWith(word));
  const [pos, driver, club, grid, time, gap, pts] = ['pos', 'driver', 'team', 'grid', 'time', 'gap', 'pts'].map(at);
  if (pos < 0 || driver < 0 || time < 0) return null;
  const rows: string[][] = [];
  table.find('tbody tr').each((_, tr) => {
    const cells = $(tr).children('td, th');
    if (cells.length < heads.length) return;
    const cell = (i: number): string => (i < 0 ? '' : clean(cells.eq(i).text()));
    const place = /^\d+/.exec(cell(pos))?.[0] ?? (/^[—–-]/.test(cell(pos)) ? '—' : cell(pos));
    const named = clean(cells.eq(driver).find('a[href*="/drivers/"]').first().text());
    if (!place || !named) return;
    const head = [place, spell(named) ?? named, team(cell(club))];
    if (kind === 'race') {
      const lapped = /^(\d+)\s+laps?$/i.exec(cell(time));
      rows.push([...head, cell(grid), lapped ? lapsDown(Number(lapped[1])) : cell(time), cell(pts)]);
    } else if (kind === 'practice') {
      rows.push([...head, cell(time), /^\+/.test(cell(gap)) ? cell(gap) : '']);
    } else rows.push([...head, cell(time)]);
  });
  if (rows.length === 0) return null;
  return { title, columns: kind === 'race' ? FE_RACE_COLUMNS : kind === 'practice' ? FE_PRACTICE_COLUMNS : FE_QUALIFYING_COLUMNS, rows };
}

// ── What a run fetches, and what it keeps ────────────────────────────────────

/** Whether a stored round is in this shape: its race read with the grid (Wikipedia's rounds, stored before, have none). */
export function inShape(r: ResultRound | undefined): boolean {
  const race = r?.sessions.at(-1)?.tables[0];
  return race !== undefined && race.columns.includes('Grid');
}

const dayAfter = (iso: string, days: number): string => new Date(Date.parse(`${iso}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

/** The rounds a run asks for, the newest first, at most `max`: each started round while it runs and for `settleDays`
 *  after (a penalty, a disqualification), and any not yet stored in this shape; never one rounds.json calls off. */
export function roundsDue(rounds: readonly Pick<SeriesRoundEntry, 'round' | 'startDate' | 'endDate' | 'cancelled'>[], stored: readonly ResultRound[] | null, now: Date, max: number, settleDays = 7): number[] {
  const today = now.toISOString().slice(0, 10);
  return rounds
    .filter(r => !r.cancelled && r.startDate <= today && (dayAfter(r.endDate, settleDays) >= today || !inShape(keptFor(stored, r))))
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
    .slice(0, Math.max(0, max))
    .map(r => r.round);
}

/** A round's stored result: its number, dated within a week of its dates. A season is told by its rounds' dates, not
 *  the year: Formula E's 2026 season opened in São Paulo on 6 December 2025. */
const keptFor = (stored: readonly ResultRound[] | null, e: Pick<SeriesRoundEntry, 'round' | 'startDate' | 'endDate'>): ResultRound | undefined =>
  (stored ?? []).find(r => r.round === e.round && r.date !== null && nearRound(r.date, e, 7, 7));

/** Each session a stored round in this shape holds that a fresh one lacks, or holds with fewer tables: an answer that came
 *  back empty (a feed's error page, a session with no rows) is no whole fetch. */
export function lacking(fresh: ResultRound, stored: ResultRound | undefined): string[] {
  if (!stored || !inShape(stored)) return [];
  const tables = (r: ResultRound) => new Map([...r.sessions, ...(r.others ?? [])].map(s => [s.label, s.tables.length]));
  const now = tables(fresh);
  return [...tables(stored)].filter(([label, n]) => (now.get(label) ?? 0) < n).map(([label]) => label);
}

/** The season's stored rounds with the fresh ones in their place, by date then round: a round is replaced whole, as only
 *  a whole fetch is kept, and never by one lacking a session the stored one holds (lacking). A stored round no round of
 *  the season's rounds.json dates (last season's) is dropped. */
export function mergeRounds(fresh: readonly ResultRound[], stored: readonly ResultRound[] | null, rounds: readonly Pick<SeriesRoundEntry, 'round' | 'startDate' | 'endDate'>[]): ResultRound[] {
  const out = new Map(rounds.flatMap(e => keptFor(stored, e) ?? []).map(r => [r.round as number, r]));
  for (const f of fresh) if (f.round !== null && lacking(f, out.get(f.round)).length === 0) out.set(f.round, f);
  return [...out.values()].sort((a, b) => (a.date ?? '').localeCompare(b.date ?? '') || (a.round ?? 0) - (b.round ?? 0));
}

// ── A weekend's sessions (O35, PR 6) ─────────────────────────────────────────

export type Kind = 'practice' | 'qualifying' | 'race';

/** A weekend's session as family B's pages show it: the timetable's entry (null for a stored session the timetable
 *  does not list: Formula E's round 1, Milwaukee Race 2's qualifying, which shares Race 1's row), its name on the pages,
 *  its kind, the stored session joined to it, its rounds.json line when it was called off, and whether it is an item
 *  of the timetable that is no session (the Indianapolis 500's Pit Stop Challenge: in the bar, without a page). */
export interface BUnit {
  e: CalendarEntry | null;
  name: string;
  kind: Kind;
  stored: ResultSession | null;
  off: CalledOff | null;
  item: boolean;
}

const PHRASE = /(Shakedown|FP\d|Final Practice|Practice(?: \d+)?|Warm-up|High-line|Qualifying Day \d+|Top 12 Qualifying|Last Chance Qualifying|Firestone Fast Six|Qualifying)$/i;

/** A timetable entry's name on the pages, the event's own words dropped: "Indianapolis 500 Practice 1" → "Practice 1",
 *  "Indianapolis 500 Fast Friday Practice" → "Fast Friday", "FP1 (Jeddah R4)" → "FP1", "America 250 Florida Duel 1 at
 *  Daytona" → "Duel 1", the round's race → "Race"; null for an item that is no session (a pit stop contest). */
export function pageName(session: string): string | null {
  const s = clean(session).replace(/\s*\([^()]*\bR\d+\)$/, '');
  if (/pit stop challenge/i.test(s)) return null;
  const duel = /\bDuel (\d+)\b/i.exec(s);
  if (duel) return `Duel ${duel[1]}`;
  const day = /\b(Fast Friday|Carb Day)(?: Practice)?$/i.exec(s);
  if (day) return day[1];
  const phrase = PHRASE.exec(s);
  if (phrase) return phrase[1];
  return kindOf(s) === 'race' ? 'Race' : s;
}

/** A session's kind by its name, the timetable's or the store's: family B's practice names beside render.ts's rule. */
export const kindOf = (name: string): Kind =>
  /\b(practice|fp\d|warm-up|high-line|shakedown|fast friday|carb day)\b/i.test(name) ? 'practice' : /qualif|fast (?:six|6)/i.test(name) ? 'qualifying' : sessionKind(name);

const RANK: Record<Kind, number> = { practice: 0, qualifying: 1, race: 2 };
/** Whether two names are one session's: FPn is Practice n, and a stored label meets by the words in its brackets too
 *  ("Final Practice (Carb Day)" is Carb Day). */
const sameName = (a: string, b: string): boolean => {
  const names = (s: string) => [s, /\(([^()]+)\)$/.exec(s)?.[1] ?? ''].filter(Boolean).map(x => x.trim().toLowerCase().replace(/^fp(\d)$/, 'practice $1'));
  return names(a).some(x => names(b).includes(x));
};

/** A round's sessions joined to its stored ones. A called-off session (rounds.json calledOff, by the timetable's name)
 *  joins nothing. Several qualifying entries over one stored qualifying (the Indianapolis 500's days, each a table of
 *  it) are one session, named Qualifying. Within a kind, the timetable's and the store's join by order where their
 *  counts agree, else only equal names join (FPn is Practice n). A stored session left over is a session of its own
 *  without a time, placed with its kind; a round the timetable does not list is its stored sessions alone. */
export function joinUnits(entries: readonly CalendarEntry[], stored: readonly ResultSession[], calledOff: readonly CalledOff[]): BUnit[] {
  let units: BUnit[] = entries.map(e => {
    const name = pageName(e.session);
    if (name === null) return { e, name: clean(e.session), kind: 'practice', stored: null, off: null, item: true };
    const off = calledOff.find(c => c.session === e.session || pageName(c.session) === name) ?? null;
    return { e, name, kind: kindOf(name), stored: null, off, item: false };
  });
  const open = (kind: Kind) => units.filter(u => !u.item && !u.off && u.kind === kind);
  const qualifying = open('qualifying');
  if (qualifying.length > 1 && stored.filter(s => kindOf(s.label) === 'qualifying').length === 1) {
    qualifying[0].name = 'Qualifying';
    units = units.filter(u => !qualifying.slice(1).includes(u));
  }
  const used = new Set<ResultSession>();
  for (const kind of ['practice', 'qualifying', 'race'] as const) {
    const a = open(kind);
    const b = stored.filter(s => kindOf(s.label) === kind);
    a.forEach((u, i) => {
      const s = a.length === b.length ? b[i] : b.find(x => !used.has(x) && sameName(x.label, u.name));
      if (s) {
        u.stored = s;
        used.add(s);
      }
    });
  }
  for (const s of stored.filter(x => !used.has(x))) {
    const kind = kindOf(s.label);
    const unit: BUnit = { e: null, name: s.label, kind, stored: s, off: null, item: false };
    const at = units.findIndex(u => !u.item && RANK[u.kind] > RANK[kind]);
    if (at < 0) units.push(unit);
    else units.splice(at, 0, unit);
  }
  return units;
}

// ── The kit: family B's weekend pages (O35, PR 6) ─────────────────────────────
// As drawn on One-Race Weekend Drafts (L, O, D, S) and answered on 25 Oct (B1–B5) and 17 Nov: a page a round and a
// page a session, from the groundwork's parts (weekend.ts), as family A's kit (multi-race.ts) draws its own.

const esc = escapeHtml;
const NUMBER = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const inWords = (n: number): string => NUMBER[n] ?? String(n);
const capital = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const andList = (items: readonly string[]): string => (items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : (items[0] ?? ''));

/** NASCAR's Chase (nascar.com, 12 Jan 2026): the season's last ten races, sixteen drivers in it. */
const CHASE_RACES = 10;
const CHASE_DRIVERS = 16;

/** A round's name as family B's pages print it, as drawn in O, D and S: without the place it carries in brackets
 *  ("Freeway Insurance 500 (Phoenix)"), and Formula E's without its double-header's race ("Tokyo E-Prix — Race 1"). */
export const shortRoundName = (name: string): string =>
  name
    .replace(/\s*\([^()]*\)\s*$/, '')
    .replace(/\s+[—–]\s+Race \d+$/i, '')
    .trim();

/** Formula E's season as the series names it (B2): "Season 12 · 2025–26". */
export const feSeasonLabel = (season: number): string => `Season ${feSeason(season)} · ${season - 1}–${String(season % 100).padStart(2, '0')}`;

/** Family B's data as its pages read it (FamilyKit.pageData): each round's name short, Formula E's season label, and each
 *  driver's code by family A's rule (codesOf: drivers.json's, else the surname's three letters, the initial and two
 *  where two of the season would take the same three, the operator's 26 Nov answer: Austin Dillon ADI, Ty Dillon TDI). */
export function familyBData(d: SeriesData): SeriesData {
  return {
    ...d,
    ...(d.slug === 'formula-e' && d.season ? { seasonLabel: feSeasonLabel(d.season) } : {}),
    ...(d.rounds ? { rounds: d.rounds.map(r => ({ ...r, name: shortRoundName(r.name) })) } : {}),
    results: d.results?.map(r => ({ ...r, name: shortRoundName(r.name) })) ?? d.results,
    codes: spelledAsRoster(d, d.teams ?? []).codes,
  };
}

/** A race moved, shortened or stopped (rounds.json `marks`), from the series' own report. */
export interface Mark {
  text: string;
  source: string;
}

/** rounds.json's `marks` for a round: each entry whole, with an https source, or left out. */
export function marksIn(raw: unknown): Mark[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap(m => (isObj(m) && typeof m.text === 'string' && m.text.trim() && typeof m.source === 'string' && /^https:\/\/\S+$/.test(m.source) ? [{ text: m.text, source: m.source }] : []));
}

/** A weekend's session on its pages (family A's rule and words, multi-race.ts unitStates): run once stored with a
 *  classification; called off (rounds.json calledOff); no results (rounds.json noResults); not stored once a later
 *  session is run; else still to run. `item` is a part of the timetable that is no session (the Pit Stop Challenge). */
export type BState = 'run' | 'up' | 'none' | 'unstored' | 'x' | 'item';

const tableIn = (u: BUnit): Table | null => (u.stored?.tables[0]?.rows.length ? u.stored.tables[0] : null);
const namedIn = (list: readonly CalledOff[] | undefined, u: BUnit): CalledOff | undefined => (list ?? []).find(c => c.session === u.e?.session || pageName(c.session) === u.name);

export function unitStates(r: Pick<CalendarRound, 'noResults'>, units: readonly BUnit[]): BState[] {
  return units.map((u, i) => {
    if (u.item) return 'item';
    if (u.off || u.stored?.none === 'called off') return 'x';
    if (tableIn(u)) return 'run';
    if (u.stored?.none !== undefined || namedIn(r.noResults, u)) return 'none';
    return units.slice(i + 1).some(x => tableIn(x) !== null) ? 'unstored' : 'up';
  });
}

/** A round on its pages: its weekend, its sessions joined to the stored ones, and each one's state. */
export interface BRound {
  w: Weekend;
  units: BUnit[];
  states: BState[];
}

export function roundOf(d: SeriesData, season: number, r: CalendarRound): BRound {
  const w = weekendOf(d, season, r);
  const units = joinUnits(w.sessions, [...(w.result?.others ?? []), ...(w.result?.sessions ?? [])], r.calledOff ?? []);
  return { w, units, states: unitStates(r, units) };
}

/** A double-header's other round (B1): the round before or after, at the same circuit or of the same name, on a
 *  touching day (Formula E's six, IndyCar's Milwaukee). */
export function twinOf(rounds: readonly BRound[], x: BRound): BRound | null {
  return (
    rounds.find(y => {
      const pair = y.w.r.round === x.w.r.round - 1 ? [y.w.r, x.w.r] : y.w.r.round === x.w.r.round + 1 ? [x.w.r, y.w.r] : null;
      if (!pair) return false;
      const [a, b] = pair;
      return ((a.venue !== null && a.venue === b.venue) || a.name === b.name) && dayNumber(b.startDate) - dayNumber(a.endDate) <= 1;
    }) ?? null
  );
}

/** The track's own date of an instant, YYYY-MM-DD. */
const localDay = (w: Weekend, iso: string): string => new Intl.DateTimeFormat('en-CA', { timeZone: w.tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso));
/** The Monday of a date's week, as a day number. */
const mondayOf = (day: string): number => {
  const n = dayNumber(day);
  return n - ((((n + 3) % 7) + 7) % 7);
};

/** The round's main race: its last race (the Daytona 500 after its Duels). */
function mainRace(x: BRound): number {
  for (let i = x.units.length - 1; i >= 0; i--) if (x.units[i].kind === 'race' && !x.units[i].item) return i;
  return -1;
}

/** A session's table's first row's name. */
function leader(u: BUnit): string {
  const t = tableIn(u);
  return t ? (t.rows[0]?.[cols(t).name] ?? '') : '';
}

/** The day a round's race ran at the track ("Sunday", or "Sunday 26 July"); the round's last day where the race has
 *  no time. */
function raceDay(x: BRound, long: boolean): string {
  const i = mainRace(x);
  const e = i >= 0 ? x.units[i].e : null;
  const day = e ? trackDay(x.w, e.start) : new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${x.w.r.endDate}T12:00:00Z`));
  return long ? day : day.split(' ')[0];
}

/** A round's name in a line: a double-header's two rounds of one name told apart ("Tokyo E-Prix, race 2", as D's twin
 *  card). */
const lineName = (x: BRound, twin: BRound | null): string =>
  twin && twin.w.r.name === x.w.r.name ? `${x.w.r.name}, race ${x.w.r.round < twin.w.r.round ? 1 : 2}` : x.w.r.name;

const unitWord = (d: SeriesData): string => (d.slug === 'nascar-cup' ? 'Race' : 'Round');

// ── The bar ──────────────────────────────────────────────────────────────────

/** One session on the bar (O, D): its day at the track and its leader's code once run; greyed with "no results" or
 *  "not stored", struck through "called off", dashed with your time while still to run; an item without a page. */
function unitEntry(x: BRound, u: BUnit, s: BState, current: BUnit | null): BarEntry {
  const { w } = x;
  const day = u.e ? esc(trackWeekday(w, u.e.start)) : '';
  const at = (note: string): string => [day, note].filter(Boolean).join(' · ');
  const href = sessionPath(w, u.name);
  if (s === 'run') return { label: u.name, note: at(esc(codeOf(w.d, leader(u)))), href, current: u === current };
  if (s === 'up') return { label: u.name, note: u.e ? `${yours(u.e.start, 'wt')}<span class="pd-vh"> · still to run</span>` : 'still to run', href, current: u === current, state: 'up' };
  if (s === 'item') return { label: /pit stop challenge/i.test(u.name) ? 'Pit Stop Challenge' : u.name, note: day, state: 'off' };
  return { label: u.name, note: at(s === 'x' ? 'called off' : s === 'none' ? 'no results' : 'not stored'), state: s === 'x' ? 'x' : 'off' };
}

/** A round's sessions on the bar; a round whose sessions run over more than a week (the Indianapolis 500, B3) by week,
 *  a race moved to the Monday (Nashville's) not. */
function unitEntries(x: BRound, current: BUnit | null): BarEntry[] {
  const days = x.units.flatMap(u => (u.e ? [localDay(x.w, u.e.start)] : [])).sort();
  const long = days.length > 1 && dayNumber(days[days.length - 1]) - dayNumber(days[0]) >= 7;
  const weeks = [...new Set(days.map(mondayOf))].sort((a, b) => a - b);
  const out: BarEntry[] = [];
  let week = -1;
  x.units.forEach((u, i) => {
    if (long && u.e) {
      const k = weeks.indexOf(mondayOf(localDay(x.w, u.e.start)));
      if (k !== week) out.push({ divider: `Week ${k + 1}` });
      week = k;
    }
    out.push(unitEntry(x, u, x.states[i], current));
  });
  return out;
}

/** The bar of every page of a round (O, D): its Overview, then its sessions; a double-header's (B1) both rounds', a
 *  divider naming each round but the first on its own pages. */
function roundBar(x: BRound, twin: BRound | null, current: BUnit | null): string {
  const entries: BarEntry[] = [{ label: 'Overview', note: twin ? `round ${x.w.r.round}` : 'the weekend', href: x.w.path, current: current === null }];
  const order = twin ? [x, twin].sort((a, b) => a.w.r.round - b.w.r.round) : [x];
  order.forEach((y, i) => {
    if (twin && !(i === 0 && y === x)) entries.push({ divider: `Round ${y.w.r.round}` });
    entries.push(...unitEntries(y, y === x ? current : null));
  });
  return bar(x.w, entries);
}

// ── The Overview ─────────────────────────────────────────────────────────────

/** The strip's Final line once the race is stored or called off (O, D, S): who won, a double-header's which race, a
 *  race run on a Monday. */
function finalLine(x: BRound, twin: BRound | null): string | null {
  const i = mainRace(x);
  if (i < 0) return null;
  const u = x.units[i];
  if (x.states[i] === 'x') return esc(u.off?.note ?? 'The race was called off.');
  if (x.states[i] !== 'run') return null;
  const which = twin ? ` race ${x.w.r.round < twin.w.r.round ? 1 : 2}` : '';
  const monday = u.e && trackDay(x.w, u.e.start).startsWith('Monday') ? ', on the Monday' : '';
  return `<b>${esc(leader(u))}</b> won${which}${monday}`;
}

/** NASCAR's race in its Chase (1 to 10), or 0. */
function chaseRace(d: SeriesData, round: number): number {
  const total = d.rounds?.length ?? 0;
  const k = round - (total - CHASE_RACES);
  return d.slug === 'nascar-cup' && total >= CHASE_RACES && k >= 1 ? k : 0;
}

/** The sixteen in NASCAR's Chase: the first sixteen of its own table, once the Chase's reset sets them apart (the
 *  sixteenth with at least twice the seventeenth's points); none before. */
export function chaseDrivers(d: Pick<SeriesData, 'standings'>): Set<string> {
  const t = d.standings?.[0];
  if (!t) return new Set();
  const c = cols(t);
  const pts = (row: string[] | undefined): number => Number.parseFloat(row?.[c.pts] ?? '') || 0;
  const top = t.rows.slice(0, CHASE_DRIVERS);
  const next = t.rows[CHASE_DRIVERS];
  if (c.name < 0 || top.length < CHASE_DRIVERS || (next && pts(top[CHASE_DRIVERS - 1]) < 2 * pts(next))) return new Set();
  return new Set(top.map(row => row[c.name]));
}

/** A Chase race's result with its Chase column (S): "Chase" beside each of the sixteen. */
function withChase(x: BRound, t: Table): Table {
  const chase = chaseRace(x.w.d, x.w.r.round) ? chaseDrivers(x.w.d) : new Set<string>();
  const at = cols(t).name;
  return chase.size && at >= 0 ? { ...t, columns: [...t.columns, 'Chase'], rows: t.rows.map(row => [...row, chase.has(row[at]) ? 'Chase' : '']) } : t;
}

/** The race's result (O, D, S): its day, a double-header's round, NASCAR's laps; the marks; the podium; the top ten;
 *  the way to every driver on the race's page. */
function raceSection(x: BRound, twin: BRound | null, u: BUnit, marks: readonly Mark[]): string {
  const { w } = x;
  const t = tableIn(u);
  if (!t) return '';
  const laps = w.d.slug === 'nascar-cup' ? (t.rows[0]?.[t.columns.indexOf('Laps')] ?? '') : '';
  const hint = [u.e ? trackDay(w, u.e.start) : '', twin ? `round ${w.r.round}` : '', /^\d+$/.test(laps) ? `${laps} laps` : ''].filter(Boolean).map(esc).join(' · ');
  const chips = marks.length ? `<span class="pd-wk-marks">${marks.map(m => `<em class="pd-wk-mark">${esc(m.text)}</em>`).join('')}</span>` : '';
  const all = `<p class="pd-wk-links"><a class="pd-wk-link" href="${sessionPath(w, u.name)}">All ${t.rows.length} on the race's page</a></p>`;
  return section('Race result', hint, `${chips}${podium(w, t)}${classTable(w, withChase(x, t), 10)}${all}`);
}

/** NASCAR's stages (B4, answered 17 Nov "Winners only"): a line a stage, its winner, team and points; each stage's top
 *  ten on the race's page. */
function stagesSection(x: BRound, u: BUnit): string {
  const { w } = x;
  const stages = (u.stored?.tables ?? []).filter(t => /^Stage \d+$/.test(t.title) && t.rows.length);
  if (!stages.length) return '';
  const rows = stages.map(t => {
    const c = cols(t);
    const row = t.rows[0];
    const team = teamAt(w, row, c);
    return (
      `<tr><td class="p">${esc(t.title.replace(/^Stage /, ''))}</td><td class="d">${tick(w.d, team)}<b>${esc(codeOf(w.d, row[c.name] ?? ''))}</b><span>${esc(row[c.name] ?? '')}</span></td>` +
      `<td class="tm">${esc(teamLabel(team))}</td><td class="pt">${esc(c.pts >= 0 ? (row[c.pts] ?? '') : '')}</td></tr>`
    );
  });
  const head = '<tr><th class="p">Stage</th><th class="d">Winner</th><th class="tm">Team</th><th class="pt">Pts</th></tr>';
  const link = `<p class="pd-wk-links"><a class="pd-wk-link" href="${sessionPath(w, u.name)}#${tabAnchor([stages[0].title])}">Each stage's top ten</a></p>`;
  const hint = `${andList(stages.map(t => t.title))} winners and their points`;
  return section('The stages', esc(hint), `<div class="pd-wk-scroll"><table class="pd-wk-tbl"><thead>${head}</thead><tbody>${rows.join('')}</tbody></table></div>${link}`);
}

/** The line a greyed card and the bar's page say for a session without a classification (#1206's words). */
function noneLine(x: BRound, u: BUnit, s: BState): string {
  if (s === 'x') return u.off?.note ?? 'Called off.';
  if (s === 'none') {
    const why = namedIn(x.w.r.noResults, u)?.note.replace(/[.\s]+$/, '') ?? '';
    return why ? `${why}: no results are available for this session.` : 'No results are available for this session.';
  }
  return 'No results are stored for this session.';
}

/** A session's card (O): three rows in practice, ten in qualifying, eight in a Duel; greyed, with its line, without a
 *  classification. A stored session the timetable does not list says so where its time would be. */
function unitCard(x: BRound, u: BUnit, s: BState, used: Used): string {
  const { w } = x;
  const rows = u.kind === 'practice' ? 3 : u.kind === 'race' ? 8 : 10;
  const t = s === 'run' ? tableIn(u) : null;
  if (u.e) {
    const e = { ...u.e, session: u.name };
    return t ? sessionCard(w, e, used, { table: t, rows }) : sessionCard(w, e, used, { table: null, page: false, empty: noneLine(x, u, s), rows });
  }
  const c = t ? cols(t) : null;
  const list =
    t && c
      ? t.rows
          .slice(0, rows)
          .map(
            row =>
              `<li><span class="p">${esc(row[c.pos] ?? '')}</span>${tick(w.d, teamAt(w, row, c))}<b>${esc(codeOf(w.d, row[c.name] ?? ''))}</b><span class="nm">${esc(row[c.name] ?? '')}</span>` +
              `<span class="tt">${esc(bestTime(t, row))}</span>${c.pts >= 0 ? `<span class="pp">${esc(row[c.pts] ?? '')}</span>` : ''}</li>`,
          )
          .join('')
      : '';
  const go = t ? `<a class="pd-sc-go" href="${sessionPath(w, u.name)}">All ${t.rows.length} on its page →</a>` : '<span class="pd-sc-go is-off">No page yet</span>';
  return (
    `<article class="pd-sc${rows === 3 ? ' is-sm' : ''}${t ? '' : ' is-off'}"><header><div><h3>${esc(u.name)}</h3><p>Not in our timetable</p></div></header>` +
    `${list ? `<ol class="pd-sc-rows">${list}</ol>` : ''}${t ? '' : `<p class="pd-sc-empty">${esc(noneLine(x, u, s))}</p>`}${go}</article>`
  );
}

/** At the track's Format, from the sessions that ran: the practices before qualifying, qualifying, the Duels, the
 *  practices after it, NASCAR's stages; IndyCar's kind of track first, from its Track line ("Oval: one practice,
 *  qualifying, final practice", O). */
function formatLine(x: BRound, track: string | undefined): string {
  const ran = x.units.filter((u, i) => !u.item && x.states[i] !== 'x');
  const q = ran.findIndex(u => u.kind === 'qualifying');
  const count = (n: number, one: string, many: string): string => (n === 1 ? `one ${one}` : `${inWords(n)} ${many}`);
  const before = (q < 0 ? ran : ran.slice(0, q)).filter(u => u.kind === 'practice').length;
  const parts: string[] = before ? [count(before, 'practice', 'practices')] : [];
  if (q >= 0) parts.push('qualifying');
  const races = ran.filter(u => u.kind === 'race');
  const duels = races.filter(u => /^Duel \d/.test(u.name)).length;
  if (duels) parts.push(count(duels, 'Duel', 'Duels'));
  const later = q < 0 ? [] : ran.slice(q + 1).filter(u => u.kind === 'practice').map(u => (/final practice|carb day/i.test(u.name) ? 'final practice' : /warm-up/i.test(u.name) ? 'warm-up' : 'practice'));
  for (let i = 0; i < later.length; ) {
    let n = 1;
    while (later[i + n] === later[i]) n++;
    parts.push(later[i] === 'practice' ? count(n, 'practice', 'practices') : later[i]);
    i += n;
  }
  const main = races[races.length - 1];
  const stages = main?.stored?.tables.filter(t => /^Stage \d+$/.test(t.title)).length ?? 0;
  if (stages) parts.push(`${inWords(stages + 1)} stages`);
  if (!parts.length) return '';
  const kind = !track ? '' : /\boval\b/i.test(track) ? 'Oval' : /\bstreet\b/i.test(track) ? 'Street circuit' : /\broad\b/i.test(track) ? 'Road course' : '';
  return kind ? `${kind}: ${parts.join(', ')}` : capital(parts.join(', '));
}

/** The other round of a double-header (D), above the championship: its number, its name, its race's day and winner. */
function twinCard(x: BRound, twin: BRound): string {
  const i = mainRace(twin);
  const who = i >= 0 && twin.states[i] === 'run' ? leader(twin.units[i]) : '';
  return (
    `<a class="pd-wk-next" href="${twin.w.path}" style="border-left-color:var(--pd-ink)"><small>The double-header’s other round · ${twin.w.r.round}</small><b>${esc(lineName(twin, x))}</b>` +
    `<span>${esc(raceDay(twin, true))}${who ? ` · ${esc(who)} won` : ''}</span></a>`
  );
}

/** NASCAR's championship box: Formula 1's, a race at a time; in the Chase, NASCAR's own table after the latest race
 *  ("The Chase after race 33", S) and none after an earlier one, whose table the store does not hold. */
function nascarChamp(x: BRound, raced: boolean): { title: string; rows: Standing[] } | null {
  const { d, r } = x.w;
  const latest = Math.max(0, ...raceWins(d).keys());
  const after = raced ? r.round : Math.min(r.round - 1, latest);
  if (after <= 0) return null;
  if (chaseRace(d, after)) return after === latest ? { title: `The Chase after race ${after}`, rows: championship(d, after).slice(0, 5) } : null;
  return { title: raced || after < r.round - 1 ? `Championship after race ${after}` : `Championship before race ${r.round}`, rows: championship(d, after).slice(0, 5) };
}

/** A weekend with its band's dates its sessions' span where they run beyond the round's (the Indianapolis 500, B3). */
function spanned(w: Weekend): Weekend {
  const days = w.sessions.map(e => localDay(w, e.start)).sort();
  if (!days.length) return w;
  const from = days[0] < w.r.startDate ? days[0] : w.r.startDate;
  const to = days[days.length - 1] > w.r.endDate ? days[days.length - 1] : w.r.endDate;
  return from === w.r.startDate && to === w.r.endDate ? w : { ...w, r: { ...w.r, startDate: from, endDate: to } };
}

/** A round's Overview (L, O, D, S): after its race, the result, NASCAR's stages and the earlier sessions' cards; before
 *  it, the sessions run so far and those still to come, as Formula 1's; beside them a double-header's other round, the
 *  championship, the track and the next round. */
function overviewPage(x: BRound, twin: BRound | null, o: FamilyBOptions): Page {
  const { w } = x;
  const { d, r } = w;
  const used = nothingUsed();
  const unit = unitWord(d);
  const final = finalLine(x, twin);
  const after = final !== null;
  const i = mainRace(x);
  const card = (u: BUnit): string => unitCard(x, u, x.states[x.units.indexOf(u)], used);
  const done = x.units.filter((u, k) => !u.item && x.states[k] !== 'up' && !(after && k === i));
  const ahead = x.units.flatMap((u, k) => (x.states[k] === 'up' && u.e ? [{ ...u.e, session: u.name }] : []));
  const parts: string[] = [];
  if (after) {
    if (x.states[i] === 'run') parts.push(raceSection(x, twin, x.units[i], o.marks?.(d.slug, r.round) ?? []), d.slug === 'nascar-cup' ? stagesSection(x, x.units[i]) : '');
    if (done.length) parts.push(section('Earlier in the weekend', 'Each session’s leading results, in the order they ran', `<div class="pd-sc-grid">${done.map(card).join('')}</div>`));
  } else {
    if (done.length) parts.push(section('Done so far', 'Each finished session’s leading results', `<div class="pd-sc-grid">${done.map(card).join('')}</div>`));
    if (ahead.length) {
      const note =
        '<p class="pd-wk-note">A session’s forecast is for its start while it is within ten days: the rain over that hour, or over six hours when it is further off. Each session’s results join this page after it ends.</p>';
      parts.push(section(done.length ? 'Still to come' : 'The weekend', 'The track’s days: your time, the track’s underneath', weekendRows(w, ahead, used) + note));
    }
    if (!x.units.length) parts.push(section('The weekend', '', '<p class="pd-wk-empty">The weekend’s session times are not published yet; they appear here as soon as they are.</p>'));
  }
  const tags = [...(twin ? [`Double-header: round ${twin.w.r.round} on ${raceDay(twin, false)}`] : []), ...(chaseRace(d, r.round) ? [`The Chase · race ${chaseRace(d, r.round)} of ${CHASE_RACES}`] : [])];
  const band = weekendBand(spanned(w), { ...(d.seasonLabel ? { season: d.seasonLabel } : {}), ...(unit === 'Race' ? { crumb: `Race ${r.round} of ${(d.rounds ?? []).length}` } : {}), tags });
  const track = o.track?.(d.slug, r.round);
  const format = formatLine(x, track);
  const facts: [string, string][] = [...(track ? [['Track', track] as [string, string]] : []), ...(format ? [['Format', format] as [string, string]] : [])];
  const champ = d.slug === 'nascar-cup' ? nascarChamp(x, after) : undefined;
  // The first round of a double-header leaves its next round to the other round's card, as D draws it.
  const first = twin !== null && twin.w.r.round === r.round + 1;
  const side = aside(first ? { ...w, d: { ...d, rounds: (d.rounds ?? []).filter(y => y.round !== twin.w.r.round) } } : w, after, {
    facts,
    unit,
    ...(twin ? { before: twinCard(x, twin) } : {}),
    ...(champ !== undefined ? { champ } : {}),
  });
  const body =
    `<div class="pd-wkp pd-s-${esc(d.slug)}">${band}${strip(ahead.length ? { ...w, sessions: ahead } : w, final)}${roundBar(x, twin, null)}` +
    `<div class="pd-wk-main"><div class="pd-wk-col">${parts.join('')}</div>${side}</div>${credit(used)}</div>`;
  return { path: w.path, title: `${d.name} · ${lineName(x, twin)} ${w.season}`, body: htmlBlock(body), template: 'page-wide' };
}

// ── A session's page ─────────────────────────────────────────────────────────

/** A round's Duels (the Daytona 500's), whose points the Results fold adds to the race's. */
function duelsOf(r: ResultRound | undefined): ResultSession[] {
  return (r?.sessions ?? []).filter(s => /^Duel \d+$/.test(s.label));
}

/** A session's page (L.3): its classification, every row; a qualifying's grid and parts, or a NASCAR race's result and
 *  stages, as tabs; before it runs, its forecast; the next round. */
function unitPage(x: BRound, twin: BRound | null, u: BUnit, s: BState): Page {
  const { w } = x;
  const { d, r } = w;
  const used = nothingUsed();
  const unit = unitWord(d);
  const tables = (u.stored?.tables ?? []).filter(t => t.rows.length);
  const race = u.kind === 'race';
  const shown = (t: Table, k: number): Table => (race && k === 0 ? withChase(x, t) : t);
  // nascar.com's Daytona 500 result counts the Duels' points in; ours keeps the race's, so its result says so (the operator, 7 Dec).
  const note = race && u === x.units[mainRace(x)] && duelsOf(w.result).length ? '<p class="pd-wk-note">Points for the race alone; Results adds the Duels’.</p>' : '';
  const drawn = (t: Table, k: number): string => classTable(w, shown(t, k)) + (k === 0 ? note : '');
  let classification: string;
  if (tables.length > 1) {
    const panels: TabPanel[] = tables.map((t, k) => ({ tab: [k ? t.title : race ? 'Result' : 'Grid'], body: drawn(t, k) }));
    classification = section('Classification', race ? 'The result, then each stage’s top ten' : 'The grid, then each part', resultTabs(panels));
  } else if (tables.length) {
    classification = section('Classification', `All ${tables[0].rows.length}, as classified`, drawn(tables[0], 0));
  } else {
    classification = section('Classification', '', '<p class="pd-wk-empty">Not run yet. Its results join this page when it ends.</p>');
  }
  const band = u.e
    ? sessionBand(w, { ...u.e, session: u.name }, unit)
    : `<section class="pd-ss-band"><div class="pd-ss-band-in"><p class="pd-wk-crumb"><a href="${seriesPath(d.slug)}">${esc(d.name)}</a> › <a href="${seasonPath(d.slug, w.season)}">${w.season}</a> › ` +
      `<a href="${w.path}">${esc(unit)} ${r.round} · ${esc(r.name)}</a></p><h1>${esc(u.name)}</h1><p class="pd-ss-sub">Its time is not in our timetable</p></div></section>`;
  const forecast = s === 'up' && u.e ? forecastBox(w, u.e, used) : '';
  const body =
    `<div class="pd-wkp pd-s-${esc(d.slug)}">${band}${roundBar(x, twin, u)}` +
    `<div class="pd-wk-main"><div class="pd-wk-col">${classification}</div><aside class="pd-wk-aside">${forecast}${nextRound(w, unit)}</aside></div>${credit(used)}</div>`;
  return { path: sessionPath(w, u.name), title: `${d.name} · ${lineName(x, twin)} ${w.season}: ${u.name}`, body: htmlBlock(body), template: 'page-wide' };
}

// ── The Results fold, the pages, the kit ─────────────────────────────────────

/** The Results page's fold: the race's scorers, as Formula 1's standard weekend; the Daytona 500's with its Duels
 *  (Duel, Race, Total), whose points count. */
export function familyBFold(d: SeriesData, r: ResultRound): string {
  const duels = duelsOf(r);
  if (!duels.length) return pointsTable(d, weekendPoints(r), false);
  const by = new Map<string, { name: string; team: string; duel: number; race: number; pos: number }>();
  const add = (t: Table | undefined, key: 'duel' | 'race'): void => {
    const c = t ? cols(t) : null;
    if (!t || !c || c.name < 0 || c.pts < 0) return;
    for (const row of t.rows) {
      const x = by.get(row[c.name]) ?? { name: row[c.name], team: c.team >= 0 ? (row[c.team] ?? '') : '', duel: 0, race: 0, pos: 99 };
      x[key] += Number.parseFloat(row[c.pts] ?? '') || 0;
      if (key === 'race') x.pos = Number(row[c.pos]) || 99;
      by.set(x.name, x);
    }
  };
  for (const s of duels) add(s.tables[0], 'duel');
  add(r.sessions.find(s => s.label === 'Race')?.tables[0], 'race');
  const rows = [...by.values()].filter(x => x.duel + x.race > 0).sort((a, b) => b.duel + b.race - (a.duel + a.race) || a.pos - b.pos);
  if (!rows.length) return '';
  const head = '<tr><th class="d">Driver</th><th class="tm">Team</th><th class="n">Duel</th><th class="n">Race</th><th class="n tot">Total</th></tr>';
  const body = rows
    .map(
      x =>
        `<tr><td class="d">${tick(d, x.team)}<b>${esc(codeOf(d, x.name))}</b><span>${esc(x.name)}</span></td><td class="tm">${esc(teamLabel(x.team))}</td>` +
        `<td class="n">${x.duel || '–'}</td><td class="n">${x.race || '–'}</td><td class="n tot">${x.duel + x.race}</td></tr>`,
    )
    .join('');
  return `<table class="pd-wk-tbl pd-wk-pts"><thead>${head}</thead><tbody>${body}</tbody></table><p class="pd-wk-note">Every driver who scored this weekend (${rows.length}), by the weekend's total; equal totals by the race result.</p>`;
}

/** What family B's kit needs from the publisher beyond SeriesData: rounds.json's fields the shared reader leaves. */
export interface FamilyBOptions {
  /** A round's `marks`: its race moved, shortened or stopped, each from the series' own report. */
  marks?: (slug: string, round: number) => readonly Mark[];
  /** A round's `track` (IndyCar's, as its event page gives it: "1.33-mile concrete oval"). */
  track?: (slug: string, round: number) => string | undefined;
  /** The publisher's log: a weekend's sessions not stored, and stored ones the timetable does not list. */
  log?: (line: string) => void;
}

/** Family B's weekend pages: its season, each round's Overview, and a page for each session run or still to run; a
 *  session greyed (no results, not stored, called off) has none. */
function familyBPages(d: SeriesData, o: FamilyBOptions): Page[] {
  if (!built(d, 'weekends') || !d.season || !d.rounds?.length) return [];
  const season = d.season;
  const rounds = d.rounds.map(r => roundOf(d, season, r));
  const pages: Page[] = [seasonPage(d, season, { unit: unitWord(d), ...(d.seasonLabel ? { title: d.seasonLabel } : {}) })];
  for (const x of rounds) {
    const twin = twinOf(rounds, x);
    const seen = new Set<string>();
    pages.push(overviewPage(x, twin, o));
    x.units.forEach((u, i) => {
      const s = x.states[i];
      const at = `${d.slug} R${x.w.r.round} ${u.name}`;
      if (s === 'unstored') o.log?.(`${at}: not stored`);
      if (!u.e) o.log?.(`${at}: stored, not in the timetable`);
      if (s !== 'run' && s !== 'up') return;
      if (seen.has(sessionSlug(u.name))) {
        o.log?.(`${at}: a second session of that name, no page`);
        return;
      }
      seen.add(sessionSlug(u.name));
      pages.push(unitPage(x, twin, u, s));
    });
  }
  return pages;
}

/** Family B's kit (O35, KITS.B in scripts/wp-publish.mts): its weekends, its Results fold, its pages' view of the
 *  data; no Overview standings block until its Standings are drawn (PR 7, the operator's "Later, drawn first"). */
export function kit(o: FamilyBOptions = {}): FamilyKit {
  return {
    weekendPages: d => familyBPages(d, o),
    resultsFold: familyBFold,
    overviewStandings: () => '',
    pageData: familyBData,
  };
}
