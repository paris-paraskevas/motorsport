// A season's title race (O29): each round's name, local race day and winner, and the points of the season's top three
// after every round, from Jolpica, into content/series/<slug>/title-race-<season>.json. The file's words (the band's
// line, the turning points, the decider) are written by hand and kept: a run replaces only `rounds` and `drivers`, and
// the numbers of a decider before the last round. In the series' current season (rounds.json's), the names are the
// site's own (O30): a driver as drivers.json writes him, by Jolpica's code ("Kimi Antonelli" for its "Andrea Kimi
// Antonelli"), and a race as rounds.json names it, a bracketed place dropped ("São Paulo Grand Prix" for its "Brazilian
// Grand Prix"). A past season keeps Jolpica's names: drivers.json and rounds.json are the current season's.
//
//   npx tsx scripts/fetch-title-race.mts 2025
//   npx tsx scripts/fetch-title-race.mts 2026 --slug f1
//
// By hand, after a season's last race (rules.md § 12):
//   1. Run it for the season while it is still the series' current one (the season of content/series/<slug>/rounds.json).
//      It writes the numbers and prints each round's day, winner and the three totals, and the names it took from the
//      site's files. A season run after the series has moved on keeps Jolpica's names.
//   2. Check the totals against formula1.com's season results for each of the three (/en/results/<season>/drivers/…),
//      and the days and winners against /en/results/<season>/races.
//   3. Write the band's line (`intro`), the turning points (`turns`) and the decider in the same file, every claim with
//      its sources, checked against formula1.com or the FIA. A title settled before the last round: give the decider
//      its `round` and the three it was between as `drivers` ([{ "name": … }], the names as step 1 printed them), then
//      run it again, before the series moves on (after that the names are Jolpica's, the three's no longer match and
//      the run stops without writing). It writes each one's team, points before and after the round and place in its
//      race, and prints them for the same checks as step 2.
//   4. npx tsx scripts/bundle-content.mts, then the publish run --only /series/<slug>/.
//
// Jolpica allows four calls a second and 500 an hour, so the calls go 650 ms apart: 28 for a 24-round season, one more
// for a decider before the last round.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { matchCircuit } from '../lib/circuits';
import { JOLPICA_USER_AGENT } from '../lib/fetch-upstream';
import { loadRounds } from '../lib/rounds-loader';
import { loadCuratedDrivers, loadTeamNames, officialTeamName, type TitleRaceFile } from '../lib/series-content';

const argv = process.argv.slice(2);
const season = Number(argv[0]);
const slugAt = argv.indexOf('--slug');
const slug = slugAt >= 0 ? argv[slugAt + 1] : 'f1';
if (!Number.isInteger(season) || season < 1950 || !slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('usage: npx tsx scripts/fetch-title-race.mts <season> [--slug f1]');
  process.exit(1);
}

const BASE = `https://api.jolpi.ca/ergast/${slug}/${season}`;
const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
let calls = 0;

interface JDriver { driverId: string; code?: string; givenName: string; familyName: string }
interface JResult { position: string; Driver: JDriver; Constructor: { name: string } }
interface JRace { round: string; raceName: string; date: string; time?: string; Results?: JResult[] }
interface JStanding { position: string; points: string; Driver: JDriver; Constructors: { name: string }[] }

async function get<T>(path: string): Promise<T> {
  for (let attempt = 0; attempt < 4; attempt++) {
    await wait(650);
    calls++;
    const res = await fetch(`${BASE}/${path}`, { headers: { accept: 'application/json', 'user-agent': JOLPICA_USER_AGENT } });
    if (res.status === 429) {
      await wait(5000 * (attempt + 1));
      continue;
    }
    if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
    return (await res.json()) as T;
  }
  throw new Error(`${path}: still rate limited after four tries`);
}

/** The race's own calendar day where it was run: Jolpica dates a race in UTC, which puts a night race in the Americas
 *  on the next day (Las Vegas 2025: 23 November in UTC, 22 November on formula1.com). */
async function raceDay(race: JRace): Promise<{ day: string; local: boolean }> {
  const tz = (await matchCircuit(race.raceName))?.tz;
  if (!tz || !race.time) return { day: race.date, local: false };
  const at = new Date(`${race.date}T${race.time}`);
  return { day: new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(at), local: true };
}

const fullName = (d: JDriver) => `${d.givenName} ${d.familyName}`;

const dir = join(process.cwd(), 'content', 'series', slug);
const curated = await loadRounds(dir);
const current = curated?.season === season;
const roster = new Map<string, string>();
for (const t of current ? ((await loadCuratedDrivers(slug))?.teams ?? []) : []) for (const x of t.drivers) if (x.code) roster.set(x.code, x.name);
const raceNames = new Map<number, string>(current ? (curated?.rounds ?? []).map(r => [r.round, r.name.replace(/\s*\([^)]*\)\s*$/, '')]) : []);
/** A driver by the site's name in the current season, matched by code; else Jolpica's. */
const siteName = (d: JDriver): string => (d.code ? roster.get(d.code) : undefined) ?? fullName(d);
const renamed = new Set<string>();
/** siteName for a name the file writes, each change kept for the print. */
function nameOf(d: JDriver): string {
  const name = siteName(d);
  if (name !== fullName(d)) renamed.add(`${fullName(d)} → ${name}`);
  return name;
}

const races = (await get<{ MRData: { RaceTable: { Races: JRace[] } } }>('races/?limit=100')).MRData.RaceTable.Races;
if (races.length === 0) throw new Error(`no ${season} calendar`);
const winners = new Map(
  (await get<{ MRData: { RaceTable: { Races: JRace[] } } }>('results/1/?limit=100')).MRData.RaceTable.Races.map(r => [Number(r.round), r.Results?.[0]]),
);
const last = races.length;
if (!winners.has(last)) throw new Error(`round ${last} has no result yet: run this after the season's last race`);
// Whether the standings hold sprint points too, for the chart's line "sprints included".
const sprints = Number((await get<{ MRData: { total: string } }>('sprint/?limit=1')).MRData.total) > 0;

const names = await loadTeamNames(slug);
// A season with no lines of its own in team-names.json takes the newest season's (2025 has none: its "Red Bull" is
// formula1.com's "Red Bull Racing", as in 2026). Step 2 checks every name the run prints.
const newest = Object.keys(names ?? {}).filter(k => /^\d{4}$/.test(k)).sort().pop();
const team = (name: string) => officialTeamName(names, names?.[String(season)] ? String(season) : newest, name);

const tables: JStanding[][] = [];
for (let r = 1; r <= last; r++) {
  const table = (await get<{ MRData: { StandingsTable: { StandingsLists: { DriverStandings: JStanding[] }[] } } }>(`${r}/driverstandings/?limit=100`)).MRData.StandingsTable.StandingsLists[0]?.DriverStandings ?? [];
  // An empty table would write a round with no leader and no points that the loader takes as whole.
  if (table.length === 0) throw new Error(`round ${r}: no standings`);
  tables.push(table);
}
const finalTable = tables[last - 1];
const three = finalTable.slice(0, 3);
if (three.length < 3) throw new Error('fewer than three drivers in the final standings');
const lastRace = (await get<{ MRData: { RaceTable: { Races: JRace[] } } }>(`${last}/results/?limit=100`)).MRData.RaceTable.Races[0];

const rounds: TitleRaceFile['rounds'] = [];
const unmatched: string[] = [];
for (const race of races) {
  const n = Number(race.round);
  const w = winners.get(n);
  const { day, local } = await raceDay(race);
  if (!local) unmatched.push(`${n} ${race.raceName}`);
  const top = tables[n - 1]?.[0];
  const name = raceNames.get(n) ?? race.raceName;
  if (name !== race.raceName) renamed.add(`R${n} ${race.raceName} → ${name}`);
  rounds.push({
    round: n,
    name,
    date: day,
    winner: w ? nameOf(w.Driver) : '',
    team: w ? team(w.Constructor.name) : '',
    leader: top ? nameOf(top.Driver) : '',
    lead: Number(top?.points ?? 0),
  });
}
const drivers: TitleRaceFile['drivers'] = three.map(s => ({
  name: nameOf(s.Driver),
  code: s.Driver.code ?? s.Driver.familyName.slice(0, 3).toUpperCase(),
  team: team(s.Constructors[s.Constructors.length - 1]?.name ?? ''),
  last: Number(lastRace?.Results?.find(x => x.Driver.driverId === s.Driver.driverId)?.position) || null,
  points: tables.map(t => Number(t.find(x => x.Driver.driverId === s.Driver.driverId)?.points ?? 0)),
}));

// Keep every word already written by hand; replace the numbers.
const file = join(process.cwd(), 'content', 'series', slug, `title-race-${season}.json`);
const kept: Record<string, unknown> = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
for (const k of ['season', 'sprints', 'rounds', 'drivers']) delete kept[k];

// A decider before the last round (O30): the file names its round and the three it was between; the run writes each
// one's team, points before and after the round and place in its race.
const decider = kept.decider as { round?: unknown; drivers?: { name?: unknown }[] } | undefined;
let decided = '';
if (decider?.round !== undefined) {
  const at = Number(decider.round);
  if (!Number.isInteger(at) || at < 2 || at > last) throw new Error(`decider.round ${JSON.stringify(decider.round)}: not a round from 2 to ${last}`);
  const named = Array.isArray(decider.drivers) ? decider.drivers.map(x => x?.name) : [];
  if (named.length !== 3 || !named.every((x): x is string => typeof x === 'string')) throw new Error('decider.drivers: name the three it was between, each as { "name": … }');
  const race = (await get<{ MRData: { RaceTable: { Races: JRace[] } } }>(`${at}/results/?limit=100`)).MRData.RaceTable.Races[0];
  const filled = named.map(name => {
    const res = race?.Results?.find(x => siteName(x.Driver) === name);
    const id = res?.Driver.driverId;
    const before = tables[at - 2].find(x => x.Driver.driverId === id);
    const after = tables[at - 1].find(x => x.Driver.driverId === id);
    if (!res || !before || !after) throw new Error(`decider: no ${name} in round ${at}'s result and the standings either side of it`);
    return { name, team: team(res.Constructor.name), before: Number(before.points), position: Number(res.position) || null, after: Number(after.points) };
  });
  decider.drivers = filled;
  decided = `decider, round ${at} (${rounds[at - 1].name}): ${filled.map(x => `${x.name} (${x.team}) ${x.before} → P${x.position ?? '–'} → ${x.after}`).join('; ')}`;
}
const words = Object.entries(kept).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v, null, 2).replace(/\n/g, '\n  ')}`);
const line = (x: object) => `    ${JSON.stringify(x).replace(/":/g, '": ').replace(/,"/g, ', "')}`;
writeFileSync(
  file,
  `{\n  "season": ${season},\n${words.map(w => `${w},\n`).join('')}  "sprints": ${sprints},\n  "rounds": [\n${rounds.map(line).join(',\n')}\n  ],\n  "drivers": [\n${drivers.map(line).join(',\n')}\n  ]\n}\n`,
);

for (const r of rounds) {
  const totals = drivers.map(d => `${d.code} ${String(d.points[r.round - 1]).padStart(3)}`).join('  ');
  console.log(`${String(r.round).padStart(2)}  ${r.date}  ${r.name.padEnd(26)} ${r.winner.padEnd(18)} ${totals}  led by ${r.leader} ${r.lead}`);
}
console.log(`teams: ${[...new Set([...drivers.map(d => d.team), ...rounds.map(r => r.team)])].join(', ')}`);
if (renamed.size) console.log(`the site's names: ${[...renamed].join('; ')}`);
if (decided) console.log(decided);
if (unmatched.length) console.log(`UTC days, no circuit time zone matched: ${unmatched.join('; ')}`);
console.log(`${calls} calls; wrote ${file}`);
