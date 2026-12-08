// Publish the standings, results and calendars to WordPress (slot O10).
//
// The old loader (scripts/warm-live-data.mts) filled a database the Worker read;
// this runs the same production fetchers from a clean IP (GitHub Actions), keeps
// what they return as JSON on the `paddock-data` branch (the workflow commits it
// only when something changed: git history is the backup), and writes each
// finished page through the WordPress REST API. Readers only see finished pages.
//
// A feed that fails falls back to its last committed JSON and is marked STALE
// (lib/wp/health.ts decideFeed); a page is never written from an empty fetch, and
// only a page carrying the publisher's marker is ever overwritten.
//
//   npx tsx scripts/wp-publish.mts --dry-run --out .wp-out                       fetch and render to files; no WordPress
//   npx tsx scripts/wp-publish.mts --data paddock-data                           fetch, store, publish
//   npx tsx scripts/wp-publish.mts --from-ref origin/paddock-data --dry-run --out .wp-out   stored data only; no fetch
//   npx tsx scripts/wp-publish.mts --test-page                                   one draft page written and read back
//   add --only /calendar/ to any of these                                        one family of pages, the others left as they are
//   add --only /calendar/,/series/f1/                                            several families
//
// Formula 1's weekend pages (O19) also keep f1/sessions.json (OpenF1's weather, race control and tyres per session) and
// f1/maps.json (each circuit's pole-lap map); its race pages' lap charts (O28) keep f1/laps.json (Jolpica's places lap by
// lap and pit stops, asked once a race). Every series keeps <slug>/forecast.json (MET Norway, its circuits racing within
// ten days, O33).
//
// Publishing needs WP_SITE_URL (an https origin), WP_USER and WP_APP_PASSWORD (an
// application password; never printed). Every log line starts with the run's
// correlation id and a phase code: F fetch · N decide · W write data · R render · P publish.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { runStandingsHealth, HEALTH_SEASON } from '../lib/standings-health';
import { runResultsHealth } from '../lib/results-health';
import { listSeriesSlugs, loadSeries, loadSeriesMeta } from '../lib/series';
import { loadSessionsOverrides } from '../lib/sessions-overrides';
import { loadChampionNotes, loadCuratedChampions, loadCuratedDrivers, loadHistoricTeamColors, loadRecordNotes, loadStandingsNotes, loadTeamNames, loadTitleRaces, officialTeamName } from '../lib/series-content';
import { fetchUpstream } from '../lib/fetch-upstream';
import { fetchF1SeasonSprints } from '../lib/results/f1';
import { fetchOpenF1WeekendSessions, fetchSessionClassification, hasResolvedDrivers } from '../lib/results/openf1';
import { fetchOpenF1, OF1_REVALIDATE } from '../lib/openf1/client';
import { fastestLapsByDriver, fetchLapLocation, fetchLaps } from '../lib/openf1/laps';
import type { OF1RaceControl, OF1Session, OF1Stint, OF1Weather } from '../lib/openf1/types';
import { circuitMap, driverStints, finishedAt, poleLap, sessionMarks, weatherSummary, type MapsStore, type SessionExtras, type SessionsStore } from '../lib/openf1/weekend';
import { venueForecast, type VenueForecast } from '../lib/met-norway';
import { fetchDTMSeasonResults } from '../lib/results/dtm';
import { buildEventResultsUrl, discoverGtWorldEventListings, roundForGtWorldEvent } from '../lib/results/gt-world';
import { extractLiveProps, parseSelectOptions } from '../lib/results/wec';
import { loadCircuits, matchCircuitEntry, normalise, venueCandidates } from '../lib/circuits';
import contentFs from '../lib/content-fs';
import type { CancelledRoundEntry, Series, SeriesRoundEntry } from '../lib/types';
import { seriesFamily, seriesList } from '../lib/wp/series';
import { lapChartNotes, weekendPages } from '../lib/wp/weekend';
import {
  alkamelSession,
  calledOffLine,
  emptyCrews,
  enduranceKit,
  fetchedRound,
  gtSessionOptions,
  gtTable,
  mergeRounds,
  nameSpeller,
  respell,
  roundsDue,
  sessionsCalledOff,
  teamSpeller,
  WEC_CLASSES,
  wecCarCrew,
  wecCarsDue,
  wecDriverName,
  wecDriversDue,
  wecSession,
  wecTable,
  withResultTeams,
  withWecCrews,
  type WecClass,
  type WecCrews,
} from '../lib/wp/endurance';
import {
  built,
  calendarEntries,
  calendarMonthPages,
  carrySessions,
  escapeHtml,
  hashOf,
  heading,
  lapsDue,
  listingPath,
  mapsDue,
  nearestOpenF1,
  nextAsk,
  onlyFamily,
  racingSession,
  weekendDue,
  weekendWhole,
  openf1Session,
  openf1Wanted,
  paragraph,
  planSync,
  raceLaps,
  resultRounds,
  sendWithRetry,
  siteOf,
  withSession,
  seriesPages,
  standingsTables,
  tableBlock,
  withMarker,
  wpPaths,
  MARKER,
  type CalendarEntry,
  type CalendarRound,
  type Family,
  type FamilyKit,
  type LapsStore,
  type Page,
  type ResultRound,
  type ResultSession,
  type SeriesData,
  type SeriesSite,
  type Table,
  type WpPageRow,
} from '../lib/wp/render';
import { decideFeed, resultsShrank, statusPage, type FeedHealth, type FeedKind, type Fresh } from '../lib/wp/health';
// Family A (O33): Formula 2, Formula 3, MotoGP, WorldSBK and DTM (familyA below).
import { fetchFomJson, roundOfMeeting, type FomManifest, type FomSessionResponse } from '../lib/results/fom-api';
import { buildSessionClassification } from '../lib/results/motogp';
import { MOTOGP_API_BASE, MOTOGP_CATEGORY_UUID_EXPORT, resolveMotoGPSeasonUuid } from '../lib/standings/motogp';
import {
  answered,
  datedByLastDay,
  dtmAsk,
  dtmEvents,
  dtmQualifyingPoints,
  dtmRead,
  dtmRows,
  dtmShown,
  dtmTime,
  dtmWanted,
  dtmWinnersTimes,
  fomQualifyingLabel,
  fomTable,
  initialsSpeller,
  multiRaceKit,
  roundOver,
  sessionNone,
  sessionsWanted,
  spelledAsRoster,
  timedTable,
  withWinnerTime,
  WSBK_RACES,
  wsbkCarried,
  wsbkDue,
  wsbkHeld,
  wsbkRaceTable,
  wsbkReclassified,
  wsbkScored,
  wsbkTimedTable,
  type DtmGroups,
  type RosterTeam,
} from '../lib/wp/multi-race';
import { calledOffOf } from '../lib/wp/render';
import * as familyB from '../lib/wp/family-b';
import { nordschleifeKit, nordschleifeRounds, raceResultsOf, type NordRace } from '../lib/wp/nordschleife';

const argv = process.argv.slice(2);
// An unknown argument, or a flag missing its value, stops the run: "--only" with nothing after it would publish every page.
for (let i = 0; i < argv.length; i++) {
  if (['--out', '--data', '--from-ref', '--only', '--openf1-max'].includes(argv[i])) {
    if (argv[i + 1] === undefined || argv[i + 1].startsWith('--')) {
      console.error(`${argv[i]} needs a value`);
      process.exit(1);
    }
    i++;
  } else if (!['--dry-run', '--test-page'].includes(argv[i])) {
    console.error(`unknown argument ${argv[i]}`);
    process.exit(1);
  }
}
const opt = (name: string): string | undefined => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : undefined;
};
const DRY = argv.includes('--dry-run');
const TEST = argv.includes('--test-page');
const OUT = opt('--out');
const DATA = opt('--data');
const FROM_REF = opt('--from-ref');
/** Only the pages whose path starts here ("/calendar/"): a page family goes live once its design does. */
const ONLY = opt('--only');
/** Formula 1 sessions a run asks OpenF1 about, against its 30 calls a minute: up to this many practice and sprint
 *  qualifying classifications (slot O15, four calls each, inside eight minutes), and as many sessions' weekend data
 *  (slot O19, two or three calls each, inside five minutes with up to six maps); 0 asks OpenF1 nothing. 12 take about
 *  two minutes of each; the season's backfill run takes more. */
const OPENF1_MAX = Number(opt('--openf1-max') ?? 12);

const RUN = process.env.GITHUB_RUN_ID ? `wp-publish#${process.env.GITHUB_RUN_ID}` : `local-${Date.now().toString(36)}`;
const log = (phase: string, msg: string): void => console.error(`${RUN} ${phase} ${msg}`);
const errorText = (err: unknown): string => (err instanceof Error ? err.message : String(err));

if (DRY && !OUT) {
  console.error('--dry-run needs --out <dir>');
  process.exit(1);
}
if (FROM_REF !== undefined && !/^[\w./-]+$/.test(FROM_REF)) {
  console.error('--from-ref takes a branch, tag or commit');
  process.exit(1);
}
if (ONLY !== undefined && !/^\/[a-z0-9/-]*(,\/[a-z0-9/-]*)*$/.test(ONLY)) {
  console.error('--only takes a path that starts with /, such as /calendar/, or several separated by commas');
  process.exit(1);
}
// 60 sessions are 240 calls, eight minutes of the run's twenty, then five at most for their weekend data.
if (!Number.isInteger(OPENF1_MAX) || OPENF1_MAX < 0 || OPENF1_MAX > 60) {
  console.error('--openf1-max takes a whole number from 0 to 60');
  process.exit(1);
}
// A stray DATA_SOURCE=db turns every fetcher into a reader of a database this job does not have.
if (process.env.DATA_SOURCE === 'db') {
  console.error('DATA_SOURCE=db is set: the fetchers would read a database instead of fetching. Unset it.');
  process.exit(1);
}

// ── WordPress ────────────────────────────────────────────────────────────────

interface WpRestPage {
  id: number;
  slug: string;
  parent: number;
  status: string;
  title?: { raw?: string };
  content?: { raw?: string };
}

/** WordPress still answered 429 when a request's tries ended: the run sends nothing more, and the next run carries on. */
class SlowedDown extends Error {}

function wordpress() {
  const site = (process.env.WP_SITE_URL ?? '').trim().replace(/\/+$/, '');
  const user = (process.env.WP_USER ?? '').trim();
  const password = (process.env.WP_APP_PASSWORD ?? '').trim();
  if (!site || !user || !password) return null;
  if (!/^https:\/\/[^/\s]+$/.test(site)) throw new Error('WP_SITE_URL must be an https origin with no path, e.g. https://example.com');
  const auth = `Basic ${Buffer.from(`${user}:${password}`).toString('base64')}`;
  let retries = 0;
  let slowed = '';

  async function call(method: 'GET' | 'POST', path: string, body?: unknown): Promise<{ json: unknown; totalPages: number }> {
    if (slowed) throw new SlowedDown(slowed);
    // A 429 is waited out and tried again as its Retry-After says (sendWithRetry, lib/wp/render.ts), each one logged.
    const res = await sendWithRetry(
      () =>
        fetch(`${site}/wp-json/wp/v2/${path}`, {
          method,
          headers: { Authorization: auth, Accept: 'application/json', ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
          body: body === undefined ? undefined : JSON.stringify(body),
          signal: AbortSignal.timeout(30_000),
        }),
      {
        what: `${method} /wp-json/wp/v2/${path.split('?')[0]} on ${new URL(site).host}`,
        sleep: ms => new Promise(resolve => setTimeout(resolve, ms)),
        log: (line, waited) => {
          if (waited) retries++;
          log('P', line);
        },
        now: () => Date.now(),
      },
    );
    const text = await res.text();
    if (res.status === 429) {
      slowed = `${method} /wp-json/wp/v2/${path.split('?')[0]} still answered HTTP 429 when its tries ended`;
      throw new SlowedDown(slowed);
    }
    if (!res.ok) throw new Error(`${method} /wp-json/wp/v2/${path.split('?')[0]} answered HTTP ${res.status}: ${text.slice(0, 200)}`);
    return { json: text ? (JSON.parse(text) as unknown) : null, totalPages: Number(res.headers.get('x-wp-totalpages') ?? '1') };
  }

  const toRow = (p: WpRestPage): WpPageRow => ({ id: p.id, slug: p.slug, parent: p.parent, status: p.status, content: p.content?.raw ?? '' });

  return {
    host: new URL(site).host,
    /** The tries waited out after a 429 so far this run. */
    retries: (): number => retries,
    async listPages(): Promise<WpPageRow[]> {
      const rows: WpPageRow[] = [];
      for (let page = 1, total = 1; page <= total && page <= 50; page++) {
        const { json, totalPages } = await call('GET', listingPath(page));
        total = totalPages;
        for (const p of json as WpRestPage[]) rows.push(toRow(p));
      }
      return rows;
    },
    /** The new page's id and the slug WordPress gave it, which can differ from the one asked for. */
    async createPage(fields: { title: string; slug: string; parent: number; status: 'publish' | 'draft'; content: string; template?: string }): Promise<{ id: number; slug: string }> {
      const { json } = await call('POST', 'pages', fields);
      const page = json as Partial<WpRestPage> | null;
      if (typeof page?.id !== 'number') throw new Error('POST /wp-json/wp/v2/pages answered without a page id');
      return { id: page.id, slug: typeof page.slug === 'string' ? page.slug : '' };
    },
    async updatePage(id: number, fields: { title: string; content: string; status?: 'draft'; template?: string }): Promise<void> {
      await call('POST', `pages/${id}`, fields);
    },
    async getPage(id: number): Promise<WpRestPage> {
      const { json } = await call('GET', `pages/${id}?context=edit`);
      return json as WpRestPage;
    },
  };
}

type WordPress = NonNullable<ReturnType<typeof wordpress>>;

// ── The first live run: one draft page written and read back ────────────────

async function testPage(wp: WordPress): Promise<number> {
  const page: Page = {
    path: '/paddock-publisher-test/',
    title: 'Paddock publisher test',
    body: [
      heading('A test page'),
      paragraph('A table, a link and a name with markup in it, which must come back as text.'),
      tableBlock(['Pos', 'Driver'], [['1', 'Kimi <b>Antonelli</b> & "Co"'], ['2', { text: 'Series', href: '/series/' }]]),
    ].join('\n\n'),
  };
  const hash = hashOf(page);
  const content = withMarker(page.body, hash, page.path);
  const row = wpPaths(await wp.listPages()).get(page.path);
  if (row && !MARKER.test(row.content)) {
    log('P', `FAIL ${page.path} exists as page ${row.id} without the publisher's mark: left alone`);
    return 1;
  }
  const id = row ? row.id : (await wp.createPage({ title: page.title, slug: 'paddock-publisher-test', parent: 0, status: 'draft', content })).id;
  if (row) await wp.updatePage(id, { title: page.title, content, status: 'draft' });
  const back = await wp.getPage(id);
  const raw = back.content?.raw ?? '';
  const mark = MARKER.exec(raw);
  const checks: [string, boolean][] = [
    ['the page is a draft', back.status === 'draft'],
    ['the marker came back first, with the same hash and address', mark?.[1] === hash && mark?.[2] === page.path],
    ['the table came back', /<table[\s>]/.test(raw) && raw.includes('</table>')],
    ['the markup in a name stayed text', raw.includes(escapeHtml('Kimi <b>Antonelli</b> & "Co"'))],
    ['the link came back', raw.includes('<a href="/series/">Series</a>')],
  ];
  for (const [what, ok] of checks) log('P', `${ok ? 'PASS' : 'FAIL'} ${what}`);
  log('P', `test page ${id} on ${wp.host}: ${checks.every(([, ok]) => ok) ? 'PASS' : 'FAIL'}`);
  return checks.every(([, ok]) => ok) ? 0 : 1;
}

async function runTestPage(): Promise<number> {
  try {
    const wp = wordpress();
    if (!wp) {
      log('P', 'WP_SITE_URL, WP_USER and WP_APP_PASSWORD are needed for the test page');
      return 1;
    }
    return await testPage(wp);
  } catch (err) {
    log('P', `FAIL ${errorText(err)}`);
    return 1;
  }
}

// ── Stored data (the paddock-data branch) ────────────────────────────────────

const KINDS: FeedKind[] = ['standings', 'results', 'calendar'];
const relOf = (slug: string, kind: FeedKind): string => `${slug}/${kind}.json`;

function readStored<T>(rel: string): T | null {
  try {
    if (FROM_REF) {
      return JSON.parse(execFileSync('git', ['show', `${FROM_REF}:${rel}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })) as T;
    }
    if (!DATA) return null;
    const file = join(DATA, rel);
    return existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as T) : null;
  } catch {
    return null;
  }
}

/** Writes the file only when its text changed; true when it did. */
function writeStored(rel: string, value: unknown): boolean {
  if (!DATA) return false;
  const file = join(DATA, rel);
  const text = `${JSON.stringify(value, null, 2)}\n`;
  if (existsSync(file) && readFileSync(file, 'utf8') === text) return false;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
  return true;
}

/** YYYY-MM-DD of the last commit that changed a stored file, from git. */
function committedDay(rel: string): string | null {
  try {
    const args = FROM_REF ? ['log', '-1', '--format=%cs', FROM_REF, '--', rel] : ['-C', DATA ?? '.', 'log', '-1', '--format=%cs', '--', rel];
    const out = execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
}

/** Whether stored or fetched data can carry a page: the right shape, and not empty. */
const usable: Record<FeedKind, (v: unknown) => boolean> = {
  standings: v => Array.isArray(v) && v.length > 0 && v.every(t => Array.isArray((t as Table)?.rows) && (t as Table).rows.length > 0),
  results: v => Array.isArray(v) && v.length > 0 && v.every(r => Array.isArray((r as ResultRound)?.sessions)),
  calendar: v => Array.isArray(v) && v.length > 0 && v.every(e => typeof (e as CalendarEntry)?.start === 'string'),
};

// ── Fetch ────────────────────────────────────────────────────────────────────

/** A fetch with its own timeout, timed, never throwing. */
async function timed<T>(run: () => Promise<T>, ms: number): Promise<{ value: T | null; error?: string; ms: number }> {
  const started = Date.now();
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const value = await Promise.race([
      run(),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error(`timeout after ${ms / 1000}s`)), ms);
      }),
    ]);
    return { value, ms: Date.now() - started };
  } catch (err) {
    return { value: null, error: errorText(err), ms: Date.now() - started };
  } finally {
    clearTimeout(timer);
  }
}

interface Fetched {
  standings: Map<string, Fresh<Table[]>>;
  results: Map<string, Fresh<ResultRound[]>>;
  calendar: Map<string, Fresh<CalendarEntry[]>>;
}

interface JolpiQualifyingPage {
  MRData?: {
    total?: string;
    RaceTable?: {
      Races?: Array<{
        season?: string;
        round?: string;
        raceName?: string;
        date?: string;
        QualifyingResults?: Array<{
          position?: string;
          Driver?: { givenName?: string; familyName?: string };
          Constructor?: { name?: string };
          Q1?: string;
          Q2?: string;
          Q3?: string;
        }>;
      }>;
    };
  };
}

/** Formula 1's qualifying this season from jolpi.ca (slot O15), one entry a round, teams named as formula1.com names
 *  them. Every page or none: jolpi.ca clamps a page to 100 entries (lib/results/f1.ts:9-14) and splits a round
 *  across two, so a page that fails throws, and the stored qualifying is carried instead of a half classification. */
async function fetchF1Qualifying(): Promise<unknown[]> {
  const teamNames = await loadTeamNames('f1');
  const rounds = new Map<string, { round: number; raceName: string; date: string; results: unknown[] }>();
  for (let offset = 0; offset < 1200; offset += 100) {
    const res = await fetchUpstream(`https://api.jolpi.ca/ergast/f1/current/qualifying.json?limit=100&offset=${offset}`);
    if (!res.ok) throw new Error(`jolpi.ca qualifying answered ${res.status} at offset ${offset}`);
    const page = (await res.json()) as JolpiQualifyingPage;
    const races = page.MRData?.RaceTable?.Races ?? [];
    for (const race of races) {
      const key = race.round ?? '';
      const r = rounds.get(key) ?? { round: Number(race.round), raceName: race.raceName ?? '', date: race.date ?? '', results: [] };
      for (const q of race.QualifyingResults ?? []) {
        r.results.push({
          position: Number(q.position),
          driverName: `${q.Driver?.givenName ?? ''} ${q.Driver?.familyName ?? ''}`.trim(),
          team: officialTeamName(teamNames, race.season, q.Constructor?.name ?? ''),
          q1: q.Q1 ?? '',
          q2: q.Q2 ?? '',
          q3: q.Q3 ?? '',
        });
      }
      rounds.set(key, r);
    }
    const total = Number(page.MRData?.total);
    if (!Number.isFinite(total)) throw new Error(`jolpi.ca qualifying gave no total at offset ${offset}`);
    if (offset + 100 >= total) break;
    if (races.length === 0) throw new Error(`jolpi.ca qualifying stopped at offset ${offset} of ${total}`);
  }
  return [...rounds.values()];
}

/** Formula 1's practices and sprint qualifying (slot O15): the season's stored ones carried, then up to OPENF1_MAX
 *  sessions more from OpenF1, each logged, inside eight minutes so a throttled backfill never takes the whole job past
 *  its twenty. A session is kept only with every driver named, by drivers.json's car numbers or OpenF1's own names,
 *  so a throttled /drivers answer is fetched again by a later run instead of stored without names. */
async function f1OpenF1Sessions(out: Fetched, now: Date, season: number, endOf: (round: number) => string | null): Promise<void> {
  const fresh = out.results.get('f1');
  if (!fresh?.data) return;
  let rounds = carrySessions(fresh.data, readStored<ResultRound[]>(relOf('f1', 'results')), season);
  const wanted = openf1Wanted(rounds, out.calendar.get('f1')?.data ?? [], now, OPENF1_MAX);
  if (wanted.length > 0) {
    const roster = new Map(
      ((await loadCuratedDrivers('f1'))?.teams ?? []).flatMap(t => t.drivers.flatMap(d => (typeof d.number === 'number' ? [[String(d.number), { name: d.name, team: t.name }] as const] : []))),
    );
    const year = new Date(wanted[0].start).getUTCFullYear();
    const listed = await timed(() => fetchOpenF1WeekendSessions(new Date(Date.UTC(year, 0, 1)), new Date(Date.UTC(year, 11, 31))), 60_000);
    log('F', `results f1-openf1 ${listed.value?.length ?? 0} sessions listed, ${wanted.length} wanted${listed.error ? ` ERROR ${listed.error}` : ''}`);
    const deadline = Date.now() + 8 * 60_000;
    for (const [i, e] of wanted.entries()) {
      if (Date.now() > deadline) {
        log('F', `results f1-openf1 out of time: ${wanted.length - i} sessions left for the next run`);
        break;
      }
      if (e.round === null) continue;
      const match = nearestOpenF1(listed.value ?? [], e);
      if (!match) {
        log('F', `results f1-openf1 R${e.round} ${e.session} NOT LISTED`);
        continue;
      }
      const t = await timed(() => fetchSessionClassification(match), 90_000);
      const session = t.value && hasResolvedDrivers(t.value) ? openf1Session(e.session, t.value.entries, roster) : null;
      if (session) rounds = withSession(rounds, e.round, e.event, endOf(e.round), session);
      const outcome = session ? `OK ${session.tables[0].rows.length} rows` : t.error ? `ERROR ${t.error}` : t.value?.entries.length ? 'UNNAMED (kept for a later run)' : 'EMPTY';
      log('F', `results f1-openf1 R${e.round} ${e.session} ${outcome} ${t.ms}ms`);
    }
  }
  out.results.set('f1', { ...fresh, data: rounds });
}

/** Formula 1's weekend pages (slot O19) keep two files beside its results from OpenF1: each circuit's map from its
 *  latest pole lap (f1/maps.json), and each finished session's weather, race control's marks and tyres
 *  (f1/sessions.json); the forecasts are every series' (seriesForecasts). What to ask for is decided in
 *  lib/wp/render.ts (mapsDue, weekendDue, nextAsk), where it is tested; this fetches and keeps. A part OpenF1 did not
 *  give is asked for again within the hour while the session is less than a day over, then daily. `--openf1-max 0`
 *  asks OpenF1 nothing. */
const F1_SESSIONS = 'f1/sessions.json';
const F1_MAPS = 'f1/maps.json';
/** Maps a run draws (about three calls each), and the minutes the weekend data may take of the run's twenty. */
const MAPS_A_RUN = 6;
const WEEKEND_MS = 5 * 60_000;
const DAY_MS = 24 * 3_600_000;

/** OpenF1 allows 30 calls a minute, and the shared client's bucket starts full, so a run sent 30 at once and 30 more
 *  within the minute: OpenF1 answered 429 and four of a dozen sessions came back empty (2026-10-22). The weekend
 *  data's calls go 2.1 s apart instead, 28 a minute at most. */
const OPENF1_GAP_MS = 2_100;
let openf1At = 0;
async function spaced<T>(call: () => Promise<T>): Promise<T> {
  const wait = openf1At + OPENF1_GAP_MS - Date.now();
  if (wait > 0) await new Promise(resolve => setTimeout(resolve, wait));
  openf1At = Date.now();
  return call();
}

async function f1Weekend(out: Fetched, now: Date, season: number): Promise<void> {
  const calendar = out.calendar.get('f1')?.data ?? [];
  if (calendar.length === 0) return;
  const rounds = await calendarRounds(roundsFile('f1').rounds, calendar, false, themeOutlines());
  const roundOf = new Map(rounds.map(r => [r.round, r]));
  const t = now.getTime();
  const deadline = Date.now() + WEEKEND_MS;
  let changed = 0;

  if (OPENF1_MAX === 0) {
    log('F', 'weekend f1 OpenF1 not asked (--openf1-max 0)');
    return;
  }
  const listed = await timed(() => spaced(() => fetchOpenF1WeekendSessions(new Date(Date.UTC(season, 0, 1)), new Date(Date.UTC(season, 11, 31)))), 60_000);
  const sessions = listed.value ?? [];
  log('F', `weekend f1 ${sessions.length} OpenF1 sessions listed${listed.error ? ` ERROR ${listed.error}` : ''}`);

  // Each circuit's map first: a few calls each, and every weekend page shows one. A failed redraw keeps the map it had.
  const maps = readStored<MapsStore>(F1_MAPS) ?? {};
  let lastSeason: OF1Session[] | null = null;
  for (const want of mapsDue(rounds, calendar, sessions, maps, season, now, MAPS_A_RUN)) {
    if (Date.now() > deadline) {
      log('F', 'map f1 out of time: the rest for the next run');
      break;
    }
    let source = want.session ? { key: want.session.session_key, year: season } : null;
    if (!want.session) {
      lastSeason ??= await spaced(() => fetchOpenF1<OF1Session>('sessions', { year: season - 1, session_name: 'Qualifying' }, { revalidate: OF1_REVALIDATE.daily }));
      for (const s of lastSeason) {
        if ((await matchCircuitEntry(s.location, s.circuit_short_name))?.slug === want.circuit) source = { key: s.session_key, year: season - 1 };
      }
    }
    const pole = source ? poleLap(fastestLapsByDriver(await spaced(() => fetchLaps(source.key)))) : null;
    const map = source && pole ? circuitMap(pole, await spaced(() => fetchLapLocation(source.key, pole)), source.year, source.key) : null;
    const tomorrow = new Date(t + DAY_MS).toISOString();
    const had = maps[want.circuit];
    maps[want.circuit] = map ?? (had && 'points' in had ? { ...had, next: tomorrow } : { miss: now.toISOString(), next: tomorrow });
    log('F', `map f1 ${want.circuit} ${map ? `OK ${source?.year} ${map.points.length} points` : `${source ? 'NONE' : 'NO QUALIFYING FOUND'}: tried again tomorrow`}`);
  }
  if (writeStored(F1_MAPS, maps)) changed++;

  // Each finished session's race control, weather and (races and sprints) tyres, the newest first.
  const store = readStored<SessionsStore>(F1_SESSIONS) ?? {};
  const year = (store[String(season)] ??= {});
  const ask = <T,>(endpoint: string, key: number) => spaced(() => fetchOpenF1<T>(endpoint, { session_key: key }, { revalidate: OF1_REVALIDATE.immutable }));
  const { due, unlisted } = weekendDue(calendar, sessions, store, season, now, OPENF1_MAX);
  if (unlisted.length) log('F', `weekend f1 ${unlisted.length} finished sessions OpenF1 does not list, such as R${unlisted[0].round} ${unlisted[0].session}`);
  let asked = 0;
  for (const { entry: e, session: s } of due) {
    if (Date.now() > deadline) {
      log('F', `weekend f1 out of time after ${asked} sessions: the rest for the next run`);
      break;
    }
    asked++;
    const round = e.round as number;
    const have = year[String(round)]?.[e.session];
    const racing = racingSession(e.session);
    const messages = await ask<OF1RaceControl>('race_control', s.session_key);
    // The session's real end: when race control said it finished, else the later planned end with an hour to spare.
    const ended = finishedAt(messages) ?? Math.max(Date.parse(e.end), Date.parse(s.date_end) || 0) + 3_600_000;
    const weather = weatherSummary(await ask<OF1Weather>('weather', s.session_key), { from: Date.parse(e.start) - 15 * 60_000, to: ended }) ?? have?.weather;
    // A race's marks carry its safety car laps for the lap chart (O28).
    const marks = messages.length ? sessionMarks(messages, e.start, roundOf.get(round)?.tz, e.session === 'Race') : have?.marks;
    const tyres = racing ? await ask<OF1Stint>('stints', s.session_key) : [];
    const stints = tyres.length ? driverStints(tyres) : have?.stints;
    const extras: SessionExtras = { key: s.session_key, at: now.toISOString(), ...(weather ? { weather } : {}), ...(marks ? { marks } : {}), ...(racing && stints?.length ? { stints } : {}) };
    if (!weekendWhole(extras, e.session)) extras.next = nextAsk(ended, now);
    (year[String(round)] ??= {})[e.session] = extras;
    log('F', `weekend f1 R${round} ${e.session} weather ${weather ? 'OK' : 'NONE'} marks ${marks ? JSON.stringify(marks) : 'NONE'}${racing ? ` tyres ${stints?.length ?? 0}` : ''}${extras.next ? `; again after ${extras.next.slice(0, 16)}Z` : ''}`);
  }
  if (writeStored(F1_SESSIONS, store)) changed++;
  log('W', `weekend f1 ${asked} sessions asked; ${changed} of 2 files changed`);
}

/** Formula 1's lap chart (slot O28) keeps f1/laps.json: each race's places lap by lap and its pit stops from Jolpica,
 *  asked for a race with a stored classification until they are whole, then never again (lapsDue and raceLaps in
 *  lib/wp/render.ts, where they are tested). The race's result names the drivers and their grid, its laps come 100
 *  timings a page and its pit stops 100 a page: about 15 calls a race. Jolpica allows 4 calls a second and 500 an hour,
 *  shared with everyone on the same address, GitHub's runners included: the calls go 600 ms apart inside four minutes.
 *  A 429 is waited out as WordPress's is (sendWithRetry): as its Retry-After says, 30 s without one, five tries, none
 *  ending past the four minutes. (Cloudflare, in front of Jolpica, answers its 429s with a Retry-After in seconds;
 *  Jolpica's own throttle sends none, and its hour is a fixed window per address, so a spent one answers 429 until it
 *  turns.) When the tries end the laps stop for the run, and the race is asked again from its first page
 *  next run. Laps not whole are a miss, asked again within the hour on race day and daily after (nextAsk).
 *  The stops are Jolpica's rather than OpenF1's stints: those were a lap early or missing in 8 of 2026's first 17 races
 *  (the operator's answer of 25 Oct). */
const F1_LAPS = 'f1/laps.json';
const JOLPICA_GAP_MS = 600;
const LAPS_MS = 4 * 60_000;

class Throttled extends Error {}

async function f1Laps(out: Fetched, now: Date, season: number): Promise<void> {
  const rounds = out.results.get('f1')?.data ?? readStored<ResultRound[]>(relOf('f1', 'results')) ?? [];
  const calendar = out.calendar.get('f1')?.data ?? [];
  const store = readStored<LapsStore>(F1_LAPS) ?? {};
  const year = (store[String(season)] ??= {});
  const due = lapsDue(rounds, store, season, now);
  const deadline = Date.now() + LAPS_MS;
  let at = 0;
  let calls = 0;
  let waits = 0;
  const ask = async (url: string): Promise<unknown> => {
    const res = await sendWithRetry(
      // Every try, the first or one after a 429, goes JOLPICA_GAP_MS after the last.
      async () => {
        const wait = at + JOLPICA_GAP_MS - Date.now();
        if (wait > 0) await new Promise(resolve => setTimeout(resolve, wait));
        at = Date.now();
        calls++;
        return fetchUpstream(url);
      },
      {
        what: `GET ${url.replace(/^https:\/\//, '')}`,
        sleep: ms => new Promise(resolve => setTimeout(resolve, ms)),
        log: (line, waited) => {
          if (waited) waits++;
          log('F', `laps f1 ${line}`);
        },
        now: () => Date.now(),
        until: deadline,
      },
    );
    if (res.status === 429) throw new Throttled();
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  };
  let asked = 0;
  for (const [i, round] of due.entries()) {
    if (Date.now() > deadline) {
      log('F', `laps f1 out of time: ${due.length - i} races left for the next run`);
      break;
    }
    asked++;
    const before = calls;
    const base = `https://api.jolpi.ca/ergast/f1/${season}/${round}`;
    let why: string;
    try {
      const results = await ask(`${base}/results.json?limit=100`);
      // Every page of an answer, 100 items a page, to the answer's total.
      const all = async (what: 'laps' | 'pitstops'): Promise<unknown[]> => {
        const pages: unknown[] = [];
        for (let offset = 0; offset < 3000; offset += 100) {
          const page = await ask(`${base}/${what}.json?limit=100&offset=${offset}`);
          pages.push(page);
          if (!(offset + 100 < Number((page as { MRData?: { total?: string } } | null)?.MRData?.total))) break;
        }
        return pages;
      };
      const got = raceLaps(results, await all('laps'), await all('pitstops'));
      if (got.complete) {
        year[String(round)] = { laps: got.laps, at: now.toISOString(), drivers: got.drivers };
        log('F', `laps f1 R${round} OK ${got.laps} laps ${calls - before} calls`);
        continue;
      }
      why = got.why;
    } catch (err) {
      if (err instanceof Throttled) {
        log('F', `laps f1 R${round} THROTTLED: the rest next run`);
        break;
      }
      why = errorText(err);
    }
    // Asked again within the hour while the race is less than a day over, daily after.
    const end = calendar.find(e => e.round === round && e.session === 'Race')?.end ?? `${rounds.find(r => r.round === round)?.date}T23:59:59Z`;
    const next = nextAsk(Date.parse(end) || now.getTime(), now);
    year[String(round)] = { miss: now.toISOString(), next };
    log('F', `laps f1 R${round} MISS ${why} after ${calls - before} calls; again after ${next.slice(0, 16)}Z`);
  }
  const changed = writeStored(F1_LAPS, store);
  const waited = waits > 0 ? `, ${waits} ${waits === 1 ? 'wait' : 'waits'} after a 429` : '';
  log('W', `laps f1 ${asked} of ${due.length} races asked, ${calls} calls${waited}; ${F1_LAPS} ${changed ? 'changed' : 'unchanged'}`);
}

// ── Family C (O34): FIA WEC, IMSA and GT World ───────────────────────────────
//
// Every session of a round (the operator's All 3), each car's crew from its own race with every name spelled as the
// series' drivers.json spells it (C2), the teams as they write themselves (team-names.json). A round is fetched while it
// runs and for a week after, or until it is stored in this shape, then kept and never asked again, though spelled again
// every run, so an edit to drivers.json or team-names.json reaches it. A round is kept only from a whole fetch: a request
// unanswered, or the run's time running out, leaves the stored round as it was, asked again next run. What a run decides
// lives in lib/wp/endurance.ts (roundsDue, fetchedRound, mergeRounds, respell, withWecCrews, wecCarsDue), where it is
// tested. WEC's tables name no driver: each car's crew comes from its car page for that race, kept in wec/crews.json with
// each driver's name, read once more after the race when first read before it. The three share one deadline inside the
// run's twenty minutes; what is left waits for the next run.

const FAMILY_C_MS = 4 * 60_000;
/** Family C asks nothing once the run is this old, whatever its own deadline says: the job has twenty minutes in all. */
const FAMILY_C_LATEST = Date.now() + 14 * 60_000;
/** The rounds a run fetches for each, the newest first: Al Kamel's files are quick, fiawec.com's component is slow. */
const FAMILY_C_ROUNDS: Record<string, number> = { imsa: 11, 'gt-world': 4, wec: 3 };
const WEC_CREWS = 'wec/crews.json';
const FIAWEC = 'https://www.fiawec.com';
const FIAWEC_RESULTS = `${FIAWEC}/en/page/resultats-1`;
const FIAWEC_COMPONENT = `${FIAWEC}/en/_components/Editorial%3ACMS%3ACompleteResultsComponent`;
const BROWSER_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';

/** Each host's last request, so the next waits its gap: one request at a time, as the old loader asked. */
const lastAsked = new Map<string, number>();

/** A page or file as text, spaced `gapMs` from the last request to its host; null on any failure. */
async function politeText(url: string, gapMs: number, init: { method?: string; headers?: Record<string, string>; body?: string } = {}): Promise<string | null> {
  const host = new URL(url).host;
  const wait = (lastAsked.get(host) ?? 0) + gapMs - Date.now();
  if (wait > 0) await new Promise(resolve => setTimeout(resolve, wait));
  lastAsked.set(host, Date.now());
  try {
    const res = await fetchUpstream(url, { ...init, headers: { 'User-Agent': BROWSER_UA, ...init.headers } });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

/** content/series/<slug>/<file> through the content bundle, or null. */
function seriesJson<T>(slug: string, file: string): T | null {
  try {
    return JSON.parse(contentFs.readFileSync(join(process.cwd(), 'content', 'series', slug, file))) as T;
  } catch {
    return null;
  }
}

/** drivers.json's spelling of a name (endurance.ts nameSpeller). */
async function spellerOf(slug: string): Promise<(name: string) => string | null> {
  return nameSpeller(((await loadCuratedDrivers(slug))?.teams ?? []).flatMap(t => t.drivers.map(d => d.name)));
}

/** A team as team-names.json spells it (endurance.ts teamSpeller); a name the feed writes in capitals with no line
 *  there is kept for the log. */
async function teamSpelling(slug: string, season: number, unlisted: Set<string>): Promise<(name: string) => string> {
  const lines = (await loadTeamNames(slug))?.[String(season)];
  const spell = teamSpeller(lines && typeof lines === 'object' ? lines : {});
  return name => {
    const out = spell(name);
    if (out === null && /\p{Lu}{2}/u.test(name) && !/\p{Ll}/u.test(name)) unlisted.add(name);
    return out ?? name;
  };
}

interface FamilyCRun {
  rounds: ResultRound[];
  due: number;
  got: number;
}

/** IMSA: each round's files as alkamel-rounds.json lists them, the race and every other session. */
async function imsaRounds(entries: SeriesRoundEntry[], stored: ResultRound[] | null, now: Date, deadline: number, season: number): Promise<FamilyCRun> {
  const files = seriesJson<{ rounds?: { round: number; url: string; sessions?: { label: string; url: string }[] }[] }>('imsa', 'alkamel-rounds.json')?.rounds ?? [];
  const spell = await spellerOf('imsa');
  const unlisted = new Set<string>();
  const team = await teamSpelling('imsa', season, unlisted);
  const due = roundsDue(entries, stored, now, FAMILY_C_ROUNDS.imsa);
  const fresh: ResultRound[] = [];
  for (const round of due) {
    if (Date.now() > deadline) {
      log('F', 'results imsa out of time: the rest for the next run');
      break;
    }
    const entry = entries.find(e => e.round === round);
    const listed = files.find(f => f.round === round);
    if (!entry || !listed) {
      log('F', `results imsa R${round} not in alkamel-rounds.json`);
      continue;
    }
    const sessions: (ResultSession & { race: boolean })[] = [];
    const missed: string[] = [];
    for (const s of [...(listed.sessions ?? []), { label: 'Race', url: listed.url }]) {
      const raw = await politeText(s.url, 300);
      if (raw === null) missed.push(s.label);
      const session = raw ? alkamelSession(raw, s.label, s.label === 'Race', spell, team) : null;
      if (session) sessions.push({ ...session, race: s.label === 'Race' });
      else log('F', `results imsa R${round} ${s.label} ${raw ? 'EMPTY' : 'NOT FOUND'} ${s.url}`);
    }
    const got = fetchedRound(entry, sessions, missed);
    if (got) fresh.push(got);
    log('F', `results imsa R${round} ${sessions.length} of ${(listed.sessions?.length ?? 0) + 1} sessions${missed.length ? `; ${missed.join(', ')} unanswered: kept as stored, asked again next run` : ''}`);
  }
  const rounds = respell(mergeRounds(fresh, stored, season), spell, team);
  if (unlisted.size) log('F', `results imsa teams with no line in team-names.json: ${[...unlisted].join(', ')}`);
  return { rounds, due: due.length, got: fresh.length };
}

/** GT World: each round's event page and every session it offers. */
async function gtWorldRounds(entries: SeriesRoundEntry[], stored: ResultRound[] | null, now: Date, deadline: number, season: number): Promise<FamilyCRun> {
  const due = roundsDue(entries, stored, now, FAMILY_C_ROUNDS['gt-world']);
  const fresh: ResultRound[] = [];
  const events = due.length ? await discoverGtWorldEventListings(season) : [];
  const spell = await spellerOf('gt-world');
  for (const round of due) {
    if (Date.now() > deadline) {
      log('F', 'results gt-world out of time: the rest for the next run');
      break;
    }
    const entry = entries.find(e => e.round === round);
    // The listing's link names the event ("Brands Hatch"); its slug ("brands-hatch") when the link reads otherwise.
    const event = events.find(e => (roundForGtWorldEvent(e.eventName) ?? roundForGtWorldEvent(e.eventSlug.replace(/-/g, ' '))) === round);
    if (!entry || !event) {
      log('F', `results gt-world R${round} not on the results listing`);
      continue;
    }
    const page = await politeText(`https://www.gt-world-challenge-europe.com/results/${season}/${encodeURI(event.eventSlug)}`, 1000);
    const sessions: (ResultSession & { race: boolean })[] = [];
    const missed: string[] = page === null ? ['the event page'] : [];
    for (const o of page ? gtSessionOptions(page) : []) {
      if (Date.now() > deadline) {
        missed.push(`${o.label} on (out of time)`);
        break;
      }
      const html = await politeText(buildEventResultsUrl({ year: season, eventSlug: event.eventSlug, raceId: o.id }), 1000);
      if (html === null) missed.push(o.label);
      const table = html ? gtTable(html, o.label, o.race, spell) : null;
      if (table) sessions.push({ label: o.label, tables: [table], race: o.race });
      else log('F', `results gt-world R${round} ${o.label} ${html ? 'EMPTY' : 'NOT FOUND'}`);
    }
    const got = fetchedRound(entry, sessions, missed);
    if (got) fresh.push(got);
    log('F', `results gt-world R${round} ${event.eventSlug} ${sessions.length} sessions${missed.length ? `; ${missed.join(', ')} unanswered: kept as stored, asked again next run` : ''}`);
  }
  // GT World writes its teams as the teams do: no team-names.json, the names only.
  return { rounds: respell(mergeRounds(fresh, stored, season), spell, name => name), due: due.length, got: fresh.length };
}

/** fiawec.com's results component, replayed as its page does (lib/results/wec.ts:13-28): the last props, one change. */
function wecPost(props: Record<string, unknown>, updated: Record<string, number>): Promise<string | null> {
  return politeText(FIAWEC_COMPONENT, 700, {
    method: 'POST',
    headers: {
      Accept: 'application/vnd.live-component+html, text/html',
      'Content-Type': 'application/x-www-form-urlencoded',
      Origin: FIAWEC,
      Referer: FIAWEC_RESULTS,
      'Sec-Fetch-Site': 'same-origin',
      'Sec-Fetch-Mode': 'cors',
      'X-Requested-With': 'XMLHttpRequest',
    },
    body: new URLSearchParams({ data: JSON.stringify({ props, updated }) }).toString(),
  });
}

/** One WEC round: every session the component lists for its race, a table a class (a session for every class asks only
 *  the classes the race ran), in running order (the component lists the latest first). */
async function wecRound(
  props: Record<string, unknown>,
  raceId: number,
  entry: SeriesRoundEntry,
  categories: Partial<Record<WecClass, number>>,
  team: (name: string) => string,
  deadline: number,
): Promise<{ round: ResultRound | null; missed: string[]; props: Record<string, unknown> }> {
  const raceHtml = await wecPost(props, { raceId });
  if (!raceHtml) return { round: null, missed: ['the race'], props };
  let p = extractLiveProps(raceHtml) ?? props;
  const listed = parseSelectOptions(raceHtml, 'sessionChanged').reverse();
  const classOf = (id: unknown): WecClass | undefined => WEC_CLASSES.find(c => categories[c] === id);
  const byLabel = new Map<string, ResultSession & { race: boolean }>();
  const missed: string[] = [];
  let raced: WecClass[] = [];
  for (const o of [...listed.filter(x => /^race$/i.test(x.label)), ...listed.filter(x => !/^race$/i.test(x.label))]) {
    if (Date.now() > deadline) {
      missed.push(`${o.label} on (out of time)`);
      break;
    }
    const s = wecSession(o.label);
    if (!s) {
      log('F', `results wec R${entry.round} ${o.label}: no classification`);
      continue;
    }
    const html = await wecPost(p, { sessionId: o.id });
    if (!html) {
      missed.push(o.label);
      continue;
    }
    p = extractLiveProps(html) ?? p;
    const want = s.classes ?? (raced.length ? raced : [...WEC_CLASSES]);
    const tables: Table[] = [];
    const shown = classOf(p.categoryId);
    if (shown && want.includes(shown)) {
      const t = wecTable(html, shown, s.race, team);
      if (t) tables.push(t);
    }
    for (const cls of want) {
      const id = categories[cls];
      if (cls === shown || id === undefined) continue;
      const catHtml = await wecPost(p, { categoryId: id });
      if (!catHtml) {
        missed.push(`${o.label} ${cls}`);
        continue;
      }
      p = extractLiveProps(catHtml) ?? p;
      const t = wecTable(catHtml, cls, s.race, team);
      if (t) tables.push(t);
    }
    if (s.race) raced = tables.map(t => t.title as WecClass);
    const into = byLabel.get(s.label) ?? { label: s.label, tables: [], race: s.race };
    into.tables.push(...tables);
    byLabel.set(s.label, into);
  }
  const order = listed.map(o => wecSession(o.label)?.label).filter((l): l is string => Boolean(l));
  const sessions = [...byLabel.values()]
    .filter(s => s.tables.length > 0)
    .map(s => ({ ...s, tables: [...s.tables].sort((a, b) => WEC_CLASSES.indexOf(a.title as WecClass) - WEC_CLASSES.indexOf(b.title as WecClass)) }))
    .sort((a, b) => order.indexOf(a.label) - order.indexOf(b.label));
  return { round: fetchedRound(entry, sessions, missed), missed, props: p };
}

/** WEC: the due rounds' sessions from the results component, then the crews still missing from the car pages and the
 *  names drivers.json cannot spell from the drivers' pages, kept in wec/crews.json. */
async function wecRounds(entries: SeriesRoundEntry[], stored: ResultRound[] | null, now: Date, deadline: number, season: number): Promise<FamilyCRun> {
  const manifest = seriesJson<{ categories?: Partial<Record<WecClass, number>>; races?: { round: number; raceId: number }[] }>('wec', 'fiawec-races.json');
  const raceIds = new Map((manifest?.races ?? []).map(r => [r.round, r.raceId]));
  const unlisted = new Set<string>();
  const team = await teamSpelling('wec', season, unlisted);
  const spell = await spellerOf('wec');
  const due = roundsDue(entries.filter(e => raceIds.has(e.round)), stored, now, FAMILY_C_ROUNDS.wec);
  const fresh: ResultRound[] = [];
  let props = due.length ? extractLiveProps((await politeText(FIAWEC_RESULTS, 700)) ?? '') : null;
  if (due.length && !props) log('F', 'results wec the results page gave no component props');
  for (const round of due) {
    if (!props || Date.now() > deadline) break;
    const entry = entries.find(e => e.round === round);
    const raceId = raceIds.get(round);
    if (!entry || raceId === undefined) continue;
    const got = await wecRound(props, raceId, entry, manifest?.categories ?? {}, team, deadline);
    props = got.props;
    if (got.round) fresh.push(got.round);
    const kept = got.missed.length ? `; ${got.missed.join(', ')} unanswered: kept as stored, asked again next run` : '';
    log('F', `results wec R${round} race ${raceId}: ${got.round ? [...got.round.sessions, ...(got.round.others ?? [])].map(s => s.label).join(', ') : 'NOTHING'}${kept}`);
  }
  const rounds = respell(mergeRounds(fresh, stored, season), spell, team);

  const crews = readStored<WecCrews>(WEC_CREWS) ?? emptyCrews();
  let pages = 0;
  for (const { raceId, car, afterRace } of wecCarsDue(rounds, raceIds, crews)) {
    if (Date.now() > deadline) {
      log('F', 'crews wec out of time: the rest for the next run');
      break;
    }
    pages++;
    const html = await politeText(`${FIAWEC}/en/car/${season}/${encodeURIComponent(car)}?race=${raceId}`, 1000);
    const crew = html ? wecCarCrew(html) : [];
    if (crew.length === 0) {
      log('F', `crews wec race ${raceId} #${car} ${html ? 'NO DRIVERS' : 'NOT FOUND'}`);
      continue;
    }
    (crews.races[String(raceId)] ??= {})[car] = crew.map(d => d.id);
    for (const d of crew) crews.drivers[d.id] = { ...crews.drivers[d.id], card: d.card };
    // Read with the race classified: the crew it raced with, not read again.
    if (afterRace) {
      const after = ((crews.afterRace ??= {})[String(raceId)] ??= []);
      if (!after.includes(car)) after.push(car);
    }
  }
  for (const id of wecDriversDue(crews, spell)) {
    if (Date.now() > deadline) break;
    pages++;
    const name = wecDriverName((await politeText(`${FIAWEC}/en/driver/${season}/${id}`, 1000)) ?? '');
    if (name) crews.drivers[id].name = name;
    else log('F', `crews wec driver ${id} (${crews.drivers[id].card}) NO NAME`);
  }
  const changed = writeStored(WEC_CREWS, crews);
  log('W', `crews wec ${pages} pages read; ${WEC_CREWS} ${changed ? 'changed' : 'unchanged'}`);
  if (unlisted.size) log('F', `results wec teams with no line in team-names.json: ${[...unlisted].join(', ')}`);
  return { rounds: withWecCrews(rounds, raceIds, crews, spell), due: due.length, got: fresh.length };
}

/** Family C's results into the run, a series at a time inside one deadline. A series that answered for no due round
 *  keeps its stored results and reads STALE. */
async function familyC(out: Fetched, now: Date, roundsOf: (slug: string) => SeriesRoundEntry[], seasonOf: (slug: string) => number): Promise<void> {
  const deadline = Math.min(Date.now() + FAMILY_C_MS, FAMILY_C_LATEST);
  const runs: [string, typeof imsaRounds][] = [
    ['imsa', imsaRounds],
    ['gt-world', gtWorldRounds],
    ['wec', wecRounds],
  ];
  for (const [slug, run] of runs) {
    const started = Date.now();
    try {
      const got = await run(roundsOf(slug), readStored<ResultRound[]>(relOf(slug, 'results')), now, deadline, seasonOf(slug));
      const silent = got.due > 0 && got.got === 0;
      out.results.set(slug, { data: got.rounds.length ? got.rounds : null, partial: silent, error: silent ? 'no due round answered' : got.rounds.length ? undefined : 'empty answer' });
      log('F', `results ${slug} ${silent ? 'SILENT' : 'OK'} ${got.got} of ${got.due} due rounds fetched, ${got.rounds.length} kept ${Date.now() - started}ms`);
    } catch (err) {
      out.results.set(slug, { data: null, error: errorText(err) });
      log('F', `results ${slug} ERROR ${errorText(err)} ${Date.now() - started}ms`);
    }
  }
}

/** MET Norway's forecasts for every series (O33, All 4): each circuit holding a session within ten days, asked once a
 *  run whichever series race there, from the newest answer any series' file keeps (venueForecast keeps or revalidates
 *  it), and kept in each such series' <slug>/forecast.json, Formula 1's f1/forecast.json as before. A series racing
 *  nowhere within ten days writes no file, or empties the one it had. */
const forecastFile = (slug: string): string => `${slug}/forecast.json`;

async function seriesForecasts(slugs: readonly string[], out: Fetched, rally: (slug: string) => boolean, now: Date): Promise<void> {
  const circuits = await loadCircuits();
  const outlines = themeOutlines();
  const t = now.getTime();
  const kept = new Map<string, Record<string, VenueForecast>>();
  const soon = new Map<string, Set<string>>();
  for (const slug of slugs) {
    kept.set(slug, readStored<Record<string, VenueForecast>>(forecastFile(slug)) ?? {});
    const calendar = out.calendar.get(slug)?.data ?? [];
    // No calendar this run (its loader failed): its stored forecasts stay as they are, never emptied.
    if (!calendar.length) continue;
    const keys = new Set<string>();
    soon.set(slug, keys);
    const roundOf = new Map((await calendarRounds(roundsFile(slug).rounds, calendar, rally(slug), outlines)).map(r => [r.round, r]));
    for (const e of calendar) {
      const key = e.round === null ? null : roundOf.get(e.round)?.circuit;
      if (key && !e.dateOnly && Date.parse(e.end) > t && Date.parse(e.start) < t + 10 * DAY_MS) keys.add(key);
    }
  }
  const answers = new Map<string, VenueForecast>();
  for (const key of new Set([...soon.values()].flatMap(s => [...s]))) {
    const c = circuits[key];
    if (!c) continue;
    const held = [...kept.values()].flatMap(f => (f[key] ? [f[key]] : [])).sort((a, b) => (a.fetched < b.fetched ? 1 : a.fetched > b.fetched ? -1 : 0))[0] ?? null;
    const got = await venueForecast(c.lat, c.lon, held, now);
    if (got.value) answers.set(key, got.value);
    const who = [...soon].filter(([, s]) => s.has(key)).map(([slug]) => slug);
    log('F', `forecast ${key} ${got.status}${got.value ? ` ${got.value.steps.length} steps` : ''} for ${who.join(', ')}`);
  }
  let changed = 0;
  for (const slug of soon.keys()) {
    const forecasts: Record<string, VenueForecast> = {};
    for (const key of soon.get(slug) ?? []) {
      const v = answers.get(key);
      if (v) forecasts[key] = v;
    }
    const had = readStored<unknown>(forecastFile(slug)) !== null;
    if ((Object.keys(forecasts).length > 0 || had) && writeStored(forecastFile(slug), forecasts)) changed++;
  }
  log('W', `forecasts ${answers.size} circuits for ${[...soon.values()].filter(s => s.size > 0).length} series; ${changed} files changed`);
}

// ── Family A (O33): Formula 2, Formula 3, MotoGP, WorldSBK and DTM ───────────

/** Family A's sessions beside its races (Task 2.b, All 3): each asked once and kept from then on (carrySessions), all
 *  inside FAMILY_A_MS so a backfill never holds the job up; what is left waits for the next run, logged. */
const FAMILY_A_MS = 5 * 60_000;
/** Family A asks nothing once the run is this old, whatever its own deadline says (family B's FAMILY_B_LATEST): the
 *  job has twenty minutes in all, and the publish step comes after. */
const FAMILY_A_LATEST = Date.now() + 14 * 60_000;
/** The most a run asks one source for: MotoGP's or WorldSBK's API a classification each (and a session list a round),
 *  FOM's a meeting's practice and qualifying. */
const FAMILY_A_MAX = 20;
/** The pause after each call to MotoGP's and WorldSBK's API: a backfill asks each for FAMILY_A_MAX in a row. */
const FAMILY_A_GAP_MS = 300;
/** A browser's User-Agent, which the old fetchers send for the same reason: Pulselive's CloudFront turns some other
 *  agents away (lib/standings/wsbk.ts), and motorsport.com's pages are a browser's. */
const FAMILY_A_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';
/** The timetable's names of MotoGP's timed sessions, as its results API types them. */
const MOTOGP_SESSIONS = new Map<string, { type: string; number?: number }>([
  ['FP1', { type: 'FP', number: 1 }],
  ['Practice', { type: 'PR' }],
  ['FP2', { type: 'FP', number: 2 }],
  ['Q1', { type: 'Q', number: 1 }],
  ['Q2', { type: 'Q', number: 2 }],
  ['Warm Up', { type: 'WUP' }],
]);
/** WorldSBK's, as its events API names them (its list writes some with a trailing space: Jerez 2026's "FP2 "). */
const WSBK_SESSIONS = new Map([['FP1', 'FP1'], ['FP2', 'FP2'], ['FP3', 'FP3'], ['Superpole', 'SP'], ['Warm Up', 'WUP']]);
const WSBK_API = 'https://api.wsbk.pulselive.com';

/** Formula 2's and 3's practice and qualifying from FOM's own rows: every meeting that has begun is asked for what its
 *  round does not hold yet, the newest first and about FAMILY_A_MAX calls a run, and where the qualifying answers
 *  empty (Monaco's and Monza's groups, Baku's and Madrid's two), each qualifying by its number. A session FOM
 *  answers for with no rows is kept as "no classification" once its meeting is over, so it is not asked for again; a
 *  call FOM does not answer leaves nothing behind and is made again next run. */
async function fomSessions(out: Fetched, brand: 'f2' | 'f3', season: number, entries: SeriesRoundEntry[], now: Date, deadline: number): Promise<void> {
  const fresh = out.results.get(brand);
  if (!fresh?.data) return;
  let rounds = carrySessions(fresh.data, readStored<ResultRound[]>(relOf(brand, 'results')), season);
  // The stored sessions go into the run first: a failure below leaves them in place.
  out.results.set(brand, { ...fresh, data: rounds });
  const manifest = await timed(() => fetchFomJson<FomManifest>(brand, `/driver-standings-breakdown?season=${season}`), 60_000);
  const today = now.toISOString().slice(0, 10);
  let asked = 0;
  let kept = 0;
  let none = 0;
  /** FOM's answer; null when it did not answer. */
  const ask = async (path: string) => {
    asked++;
    return (await timed(() => fetchFomJson<FomSessionResponse>(brand, path), 60_000)).value;
  };
  // The newest meeting first: the weekend being run before a season's backfill.
  for (const [i, m] of [...(manifest.value?.meetings ?? []).entries()].reverse()) {
    if (m.meetingKey == null || !m.meetingStartDate || m.meetingStartDate > today) continue;
    const round = roundOfMeeting(m, i + 1, entries);
    const held = () => (rounds.find(r => r.round === round)?.others ?? []).map(o => o.label);
    const practice = !held().includes('Practice');
    const qualifying = !held().includes('Qualifying') && held().filter(l => /^Qualifying ./.test(l)).length < 2;
    if (!practice && !qualifying) continue;
    if (Date.now() > deadline || asked >= FAMILY_A_MAX) {
      log('F', `results ${brand}-sessions ${asked} asked this run: the rest waits for the next`);
      break;
    }
    const over = roundOver(m.meetingEndDate ?? m.meetingStartDate, now);
    /** An answer into its round: its table, or once the meeting is over that FOM holds none (`"results": []`, as it
     *  answers for Monaco's qualifying without a group). An answer in any other shape leaves nothing behind. */
    const keep = (label: string, answer: FomSessionResponse | null) => {
      if (!answer || held().includes(label)) return;
      const t = answered(answer.sessionResults?.results, rows => fomTable(label, rows as Parameters<typeof fomTable>[1]));
      if (t === undefined || (t === null && !over)) return;
      rounds = withSession(rounds, round, m.meetingCountryName ?? m.meetingLocation ?? '', m.meetingEndDate ?? null, t ? { label, tables: [t] } : { label, tables: [], none: 'no classification' });
      if (t) kept++;
      else none++;
    };
    if (practice) keep('Practice', await ask(`/practice?meeting=${m.meetingKey}&session=0`));
    if (qualifying) {
      const one = await ask(`/qualifying?meeting=${m.meetingKey}`);
      // FOM names an ordinary qualifying "Qualifying 0"; a weekend of groups or of two answers "Qualifying 1", empty.
      if (one && !one.sessionResults?.results?.length && /[1-9]$/.test(one.sessionResults?.session ?? ''))
        for (const n of [1, 2]) {
          const s = await ask(`/qualifying?meeting=${m.meetingKey}&session=${n}`);
          keep(fomQualifyingLabel(s?.sessionResults?.shortName, n), s);
        }
      else keep('Qualifying', one);
    }
  }
  log('F', `results ${brand}-sessions ${manifest.value ? `${asked} asked, ${kept} kept${none ? `, ${none} without a classification` : ''}` : `ERROR ${manifest.error ?? 'no meetings'}`}`);
  out.results.set(brand, { ...fresh, data: rounds });
}

/** A JSON answer from MotoGP's or WorldSBK's API, asked as the old fetchers ask, then a short pause; null on any
 *  failure (no answer, an error status, not JSON). */
async function getJson<T>(url: string): Promise<T | null> {
  const t = await timed(async () => {
    const res = await fetchUpstream(url, { headers: { Accept: 'application/json', 'User-Agent': FAMILY_A_UA } });
    return res.ok ? ((await res.json()) as T) : null;
  }, 30_000);
  await new Promise(resolve => setTimeout(resolve, FAMILY_A_GAP_MS));
  return t.value;
}

/** A timed session as its API lists it: its status (FINISHED, CANCELLED, …) and the way to its classification: a
 *  table; null when its API answered and holds none; undefined when its API did not answer, or answered in a shape
 *  nothing can be drawn from. Only an answer of none is ever kept as "no classification". */
interface RiderSession {
  status: string;
  table(): Promise<Table | null | undefined>;
  /** WorldSBK's: the API session its table is read from, kept with it (ResultSession.from). */
  from?: string;
}
type FindSession = (round: number, label: string) => Promise<RiderSession | null>;

/** MotoGP's and WorldSBK's practice, qualifying, Superpole and warm-up straight from their own APIs (the old site's
 *  fetchers drop a Q1 under ten riders, Qatar 2026's eight, and miss WorldSBK's "FP2 "), the newest first, at most
 *  FAMILY_A_MAX a run. A session the API lists cancelled is kept as "called off"; one it lists finished and answers
 *  for with an empty classification (MotoGP's Indonesian warm-up, 2026) as "no classification" once its round is
 *  over; anything else, a call that failed above all, leaves nothing behind and is asked again next run. */
async function riderSessions(out: Fetched, slug: 'motogp' | 'wsbk', season: number, entries: SeriesRoundEntry[], names: ReadonlySet<string>, finder: () => Promise<FindSession>, now: Date, deadline: number): Promise<void> {
  const fresh = out.results.get(slug);
  if (!fresh?.data) return;
  let rounds = carrySessions(fresh.data, readStored<ResultRound[]>(relOf(slug, 'results')), season);
  // The stored sessions go into the run first: a failure below leaves them in place.
  out.results.set(slug, { ...fresh, data: rounds });
  // WorldSBK's tables drawn by the old fetcher's reader are asked for again (wsbkHeld), FAMILY_A_MAX a run like the rest.
  const wanted = sessionsWanted(slug === 'wsbk' ? wsbkHeld(rounds) : rounds, out.calendar.get(slug)?.data ?? [], names, now, FAMILY_A_MAX);
  const find = wanted.length ? await finder() : null;
  for (const [i, e] of wanted.entries()) {
    if (Date.now() > deadline) {
      log('F', `results ${slug}-sessions out of time: ${wanted.length - i} sessions left for the next run`);
      break;
    }
    const round = e.round;
    if (round === null || !find) continue;
    const entry = entries.find(r => r.round === round);
    const s = await find(round, e.session);
    const table = s && !/cancel/i.test(s.status) ? await s.table() : undefined;
    const none = s ? sessionNone(s.status, table, roundOver(entry?.endDate, now)) : undefined;
    // A table held already (a WorldSBK session asked for again, wsbkHeld) is replaced by a table, never by none.
    const held = (rounds.find(r => r.round === round)?.others?.find(o => o.label === e.session)?.tables.length ?? 0) > 0;
    if (table || (none && !held)) rounds = withSession(rounds, round, e.event, entry?.endDate ?? null, table ? { label: e.session, tables: [table], ...(s?.from ? { from: s.from } : {}) } : { label: e.session, tables: [], none });
    log('F', `results ${slug}-sessions R${round} ${e.session} ${table ? `OK ${table.rows.length} rows` : none ? `${none.toUpperCase()}${held ? ': the table held is kept' : ''}` : !s ? 'NOT LISTED' : table === null ? `EMPTY (${s.status || 'no status'})` : `NO ANSWER (${s.status || 'no status'})`}`);
  }
  out.results.set(slug, { ...fresh, data: rounds });
}

/** MotoGP's sessions: the season's events once a run, each matched to its round by dates (rounds.json), its session
 *  list once a round, then each session's classification (lib/results/motogp.ts buildSessionClassification). */
async function motogpFinder(season: number, entries: SeriesRoundEntry[]): Promise<FindSession> {
  type Event = { id?: string; test?: boolean; date_start?: string; date_end?: string };
  type Listed = { id?: string; type?: string; number?: number | null; status?: string };
  const uuid = await resolveMotoGPSeasonUuid(season);
  const events = (uuid ? await getJson<Event[]>(`${MOTOGP_API_BASE}/motogp/v1/results/events?seasonUuid=${uuid}`) : null) ?? [];
  const lists = new Map<string, Promise<Listed[]>>();
  return async (round, label) => {
    const r = entries.find(x => x.round === round);
    const want = MOTOGP_SESSIONS.get(label);
    const ev = r && events.find(e => e.id && e.test !== true && (e.date_start ?? '').slice(0, 10) <= r.endDate && r.startDate <= (e.date_end ?? e.date_start ?? '').slice(0, 10));
    if (!want || !ev?.id) return null;
    const id = ev.id;
    if (!lists.has(id)) lists.set(id, getJson<Listed[]>(`${MOTOGP_API_BASE}/motogp/v1/results/sessions?eventUuid=${id}&categoryUuid=${MOTOGP_CATEGORY_UUID_EXPORT}`).then(x => (Array.isArray(x) ? x : [])));
    const s = (await lists.get(id))?.find(x => x?.type === want.type && (want.number === undefined || x.number === want.number));
    if (!s?.id) return null;
    const sid = s.id;
    return {
      status: String(s.status ?? ''),
      table: async () => {
        // No rows is the API's own "none": HTTP 200 with `"classification": []` (Indonesia's warm-up, 2026).
        const c = await getJson<{ classification?: unknown }>(`${MOTOGP_API_BASE}/motogp/v1/results/session/${sid}/classification?test=false`);
        return answered(c?.classification, rows => timedTable(label, buildSessionClassification(rows as Parameters<typeof buildSessionClassification>[0]).entries, 'Rider'));
      },
    };
  };
}

type WsbkItem = { id?: string; attributes?: Record<string, unknown> };

/** WorldSBK's API as one run reads it: the season's rounds (numbered by sequence_order, as its races) and a round's
 *  SBK sessions, each asked once a run however many steps want them; null where the API did not answer. */
function wsbkEvents(season: number) {
  let rounds: Promise<{ data?: WsbkItem[] } | null> | undefined;
  const lists = new Map<string, Promise<WsbkItem[] | null>>();
  return {
    season,
    /** A round's id at the API. */
    src: async (round: number | null): Promise<string | null> => {
      rounds ??= getJson<{ data?: WsbkItem[] }>(`${WSBK_API}/wsbk-events/v1/seasons/${season}/rounds`);
      const id = (await rounds)?.data?.find(r => r.attributes?.sequence_order === round)?.attributes?.source_id;
      return typeof id === 'string' ? id : null;
    },
    list: (src: string): Promise<WsbkItem[] | null> => {
      const asked = lists.get(src) ?? getJson<{ data?: WsbkItem[] }>(`${WSBK_API}/wsbk-events/v1/seasons/${season}/rounds/${src}/sessions`).then(x => (Array.isArray(x?.data) ? x.data.filter(s => String(s?.id ?? '').includes('-SBK-')) : null));
      lists.set(src, asked);
      return asked;
    },
    results: (src: string, session: string) => getJson<{ data?: unknown }>(`${WSBK_API}/wsbk-results/v1/seasons/${season}/categories/SBK/rounds/${src}/sessions/${session}/results`),
  };
}
type WsbkEvents = ReturnType<typeof wsbkEvents>;

/** WorldSBK's sessions: a round's SBK session list, then each session's results, read by family A (wsbkTimedTable:
 *  the old fetcher's reader, lib/results/wsbk.ts parseSessionClassification, reads their laps as milliseconds). */
function wsbkFinder(api: WsbkEvents): FindSession {
  return async (round, label) => {
    const short = WSBK_SESSIONS.get(label);
    const src = short ? await api.src(round) : null;
    if (!short || !src) return null;
    const s = (await api.list(src))?.find(x => String(x.attributes?.short_name ?? '').trim() === short);
    const sid = s?.attributes?.source_id;
    if (typeof sid !== 'string') return null;
    return {
      status: String(s?.attributes?.status ?? ''),
      table: async () => {
        const env = await api.results(src, sid);
        return answered(env?.data, () => wsbkTimedTable(label, env));
      },
      from: sid,
    };
  };
}

/** WorldSBK's races as the series classifies them (Task 2.b): each read from its own result, whose times are digits
 *  (wsbkRaceTable), not taken from the old fetcher, which reads them as milliseconds; a race its API holds twice was
 *  stopped and restarted (Magny-Cours 2026's Race 1: "001" the nine laps before the red flag, "101" the restart, the
 *  official result) and is read from its restart; a retirement scores nothing. A round's session list and its races
 *  are read while the round is being run and until each race is known to be one part or two and read (wsbkDue);
 *  from then only a restarted race is read again, and a race keeps the table read before, also on a run its API
 *  does not answer (wsbkCarried). Every rider's total is checked against the official table each run. */
async function wsbkRaces(out: Fetched, api: WsbkEvents, entries: SeriesRoundEntry[], now: Date, deadline: number): Promise<void> {
  const fresh = out.results.get('wsbk');
  if (!fresh?.data) return;
  const fetched = fresh.data;
  let rounds = datedByLastDay(wsbkCarried(fetched, readStored<ResultRound[]>(relOf('wsbk', 'results')), api.season), entries);
  // What is known already goes in first: a failure below leaves a restarted race as it was stored.
  out.results.set('wsbk', { ...fresh, data: wsbkScored(rounds) });
  const put = (round: number | null, label: string, patch: Partial<ResultSession>) => {
    rounds = rounds.map(r => (r.round === round ? { ...r, sessions: r.sessions.map(s => (s.label === label ? { ...s, ...patch } : s)) } : r));
  };
  const again = wsbkReclassified(rounds, fetched);
  if (again.size) log('F', `results wsbk races: ${[...again].join(', ')} classified again since read: read again`);
  const due = wsbkDue(rounds, round => entries.find(e => e.round === round)?.endDate, now, again);
  let read = 0;
  for (const [i, r] of due.entries()) {
    if (Date.now() > deadline || i >= FAMILY_A_MAX) {
      log('F', `results wsbk points: the session lists of ${due.length - i} rounds wait for the next run`);
      break;
    }
    const src = await api.src(r.round);
    const list = src ? await api.list(src) : null;
    if (!src || !list) {
      log('F', `results wsbk points: no session list for R${r.round} this run; its races stay as they are`);
      continue;
    }
    const over = roundOver(entries.find(e => e.round === r.round)?.endDate ?? r.date, now);
    for (const [short, label, superpole] of WSBK_RACES) {
      const same = list.filter(s => String(s.attributes?.short_name ?? '').trim() === short).map(s => String(s.attributes?.source_id ?? '')).sort();
      const held = r.sessions.find(s => s.label === label);
      // A race run once and read before, of a round that is over and not classified again, keeps its table.
      if (!same.length || !held || (same.length === 1 && held.from !== undefined && over && !again.has(`${r.round}|${label}`))) continue;
      const last = same[same.length - 1];
      const env = await api.results(src, last);
      const t = env ? wsbkRaceTable(label, env, superpole) : null;
      if (t) {
        put(r.round, label, { tables: [t], parts: same.length, from: last });
        read++;
      } else if (same.length === 1) put(r.round, label, { parts: 1 });
      if (same.length > 1 || !t) log('F', `results wsbk R${r.round} ${label}: ${same.length > 1 ? 'restarted, ' : ''}${t ? `its classification from session ${last}` : `session ${last} ${env ? 'gave no classification' : 'did not answer'} and the race stays as it is`}${same.length > 1 ? ` (of ${same.join(', ')})` : ''}`);
    }
  }
  if (due.length) log('F', `results wsbk races: ${read} read from their own results this run`);
  const data = wsbkScored(rounds);
  const table = out.standings.get('wsbk')?.data?.[0];
  if (table) {
    const sum = new Map<string, number>();
    for (const r of data)
      for (const s of r.sessions) {
        const t = s.tables[0];
        const name = t?.columns.indexOf('Rider') ?? -1;
        const pts = t?.columns.indexOf('Pts') ?? -1;
        if (t && name >= 0 && pts >= 0) for (const row of t.rows) sum.set(row[name], (sum.get(row[name]) ?? 0) + (Number(row[pts]) || 0));
      }
    const name = table.columns.indexOf('Rider');
    const pts = table.columns.indexOf('Pts');
    const off = table.rows.filter(row => (sum.get(row[name]) ?? 0) !== Number(row[pts]));
    log('F', `results wsbk points: ${table.rows.length - off.length} of ${table.rows.length} riders' totals equal the official table${off.length ? ` (not ${off.map(row => `${row[name]} ${sum.get(row[name]) ?? 0} for ${row[pts]}`).join(', ')})` : ''}`);
  }
  out.results.set('wsbk', { ...fresh, data });
}

const DTM_RESULTS = 'https://www.motorsport.com/dtm/results';
/** The most motorsport.com pages DTM's step fetches a run, the season's results page among them, a page every 1.5 s. */
const DTM_PAGES_MAX = 20;

/** A motorsport.com page as text, then a pause: its pages are scraped, the politest-treated kind of source. */
async function dtmPage(url: string): Promise<string | null> {
  const t = await timed(async () => {
    const res = await fetchUpstream(url, { headers: { 'User-Agent': FAMILY_A_UA, Accept: 'text/html' } });
    return res.ok ? await res.text() : null;
  }, 30_000);
  await new Promise(resolve => setTimeout(resolve, 1500));
  return t.value;
}

/** DTM (Task 2.b): each round dated by its last day (rounds.json; the old fetcher's dates are placeholders), names as
 *  drivers.json spells motorsport.com's initials in the results, the standings and the sessions, minutes with colons,
 *  a winner whose line shows the gap to a disqualified car given his own time (Oschersleben's second race), and each
 *  practice and qualifying from motorsport.com once it has run, asked by itself until its round holds it (dtmWanted).
 *  Qualifying's points (3-2-1; at the Norisring the grid's top three) stay as far as the official table bears them
 *  out (dtmQualifyingPoints). */
async function dtmData(out: Fetched, season: number, entries: SeriesRoundEntry[], now: Date, deadline: number): Promise<void> {
  const fresh = out.results.get('dtm');
  if (!fresh?.data) return;
  const spell = initialsSpeller(((await loadCuratedDrivers('dtm'))?.teams ?? []).flatMap(t => t.drivers as { name: string; also?: string[] }[]));
  const tidy = (t: Table): Table => {
    const name = t.columns.indexOf('Driver');
    const time = t.columns.indexOf('Time');
    return { ...t, rows: t.rows.map(r => r.map((v, i) => (i === name ? spell(v) : i === time ? dtmTime(v) : v))) };
  };
  const stored = readStored<ResultRound[]>(relOf('dtm', 'results'));
  const dated = datedByLastDay(carrySessions(fresh.data, stored, season), entries).map(r => ({
    ...r,
    sessions: r.sessions.map(s => ({ ...s, tables: s.tables.map(tidy) })),
    ...(r.others ? { others: r.others.map(s => ({ ...s, tables: s.tables.map(tidy) })) } : {}),
  }));
  const standings = out.standings.get('dtm');
  if (standings?.data) out.standings.set('dtm', { ...standings, data: standings.data.map(t => (t.columns.includes('Driver') ? tidy(t) : t)) });
  // A winner's time an earlier run read goes in without a page. What is held goes into the run first: a failure
  // below leaves the stored sessions and that time in place.
  const winners = dtmWinnersTimes(dated, stored, season);
  let rounds = winners.rounds;
  out.results.set('dtm', { ...fresh, data: rounds });

  const file = roundsFile('dtm').rounds as { round?: number; qualifyingGroups?: DtmGroups }[];
  const groupsOf = (round: number) => file.find(x => x.round === round)?.qualifyingGroups;
  const wanted = dtmWanted(rounds, out.calendar.get('dtm')?.data ?? [], groupsOf, now);
  if (winners.pending.length || wanted.length) rounds = await dtmPages(rounds, { season, entries, spell, tidy, pending: winners.pending, wanted, groupsOf, now, deadline });
  const points = dtmQualifyingPoints(rounds, out.standings.get('dtm')?.data?.find(t => t.columns.includes('Driver')));
  log('F', `results dtm points: ${points.report}`);
  out.results.set('dtm', { ...fresh, data: points.rounds });
}

/** DTM's pages on motorsport.com a run asks for, at most DTM_PAGES_MAX with the season's results page: a race whose
 *  winner's line shows a gap, then each session wanted, the newest first. motorsport.com's events are taken as the
 *  rounds in the order of their ids, and a page is kept only when it says so itself (dtmShown): its event's own
 *  days inside the round's, and the session asked for the one its table shows. */
async function dtmPages(
  start: ResultRound[],
  o: {
    season: number;
    entries: SeriesRoundEntry[];
    spell: (name: string) => string;
    tidy: (t: Table) => Table;
    pending: { round: number; label: string }[];
    wanted: { round: number; label: string; event: string }[];
    groupsOf: (round: number) => DtmGroups | undefined;
    now: Date;
    deadline: number;
  },
): Promise<ResultRound[]> {
  let rounds = start;
  const landing = await dtmPage(`${DTM_RESULTS}/${o.season}/`);
  let pages = 1;
  const events = landing ? dtmEvents(landing, o.season) : [];
  if (!events.length) {
    log('F', `results dtm-sessions: motorsport.com's results page ${landing ? 'lists no events' : 'did not answer'}; ${o.pending.length + o.wanted.length} pages wait for the next run`);
    return rounds;
  }
  const order = [...o.entries].sort((a, b) => (a.startDate < b.startDate ? -1 : a.startDate > b.startDate ? 1 : 0)).map(e => e.round);
  const room = () => pages < DTM_PAGES_MAX && Date.now() <= o.deadline;
  /** A page of a round's event with the session its table shows; 'other' when its days are not the round's; null
   *  when it did not answer, or motorsport.com lists no event for the round yet. */
  const read = async (round: number, st: string): Promise<{ html: string; session: string | null } | 'other' | null> => {
    const entry = o.entries.find(e => e.round === round);
    const slug = events[order.indexOf(round)];
    if (!entry || !slug) return null;
    pages++;
    const html = await dtmPage(`${DTM_RESULTS}/${o.season}/${slug}/?st=${st}`);
    if (!html) return null;
    const shown = dtmShown(html);
    if (!shown.start || !shown.end || shown.start > entry.endDate || shown.end < entry.startDate) {
      log('F', `results dtm R${round}: motorsport.com's ${slug} is dated ${shown.start ?? 'nothing'} to ${shown.end ?? 'nothing'}, the round ${entry.startDate} to ${entry.endDate}: nothing kept from it`);
      return 'other';
    }
    return { html, session: shown.session };
  };

  for (const p of o.pending) {
    if (!room()) break;
    const st = p.label === 'Race 1' ? 'RACE1' : 'RACE2';
    const got = await read(p.round, st);
    const own = got && got !== 'other' && got.session === st ? dtmRows(got.html).find(x => x.pos === '1') : undefined;
    if (!own) continue;
    rounds = rounds.map(r =>
      r.round !== p.round
        ? r
        : {
            ...r,
            sessions: r.sessions.map(s => {
              const t = s.tables[0];
              if (s.label !== p.label || !t || o.spell(own.name) !== t.rows[0]?.[t.columns.indexOf('Driver')]) return s;
              log('F', `results dtm R${p.round} ${p.label}: the winner's time ${own.time} for the gap to a car out of the classification`);
              return withWinnerTime(s, own.time);
            }),
          },
    );
  }

  const refused = new Set<number>();
  const tabsOf = new Map<number, readonly string[]>();
  /** A session's table from its page (dtmAsk, dtmRead). Null when its event's own pages say there is none;
   *  undefined when nothing answered or the page does not say what it shows; 'other' when the page is another
   *  event's. The event's first page this run names its sessions, and where they lead to another page than
   *  rounds.json did (a weekend in groups it does not name), the session is asked once more, by them. */
  const ask = async (round: number, label: string): Promise<Table | null | undefined | 'other'> => {
    const groups = o.groupsOf(round);
    for (let attempt = 0; attempt < 2; attempt++) {
      const st = dtmAsk(label, groups, tabsOf.get(round));
      if (st === null || st === undefined) return st;
      if (!room()) return undefined;
      const got = await read(round, st);
      if (!got || got === 'other') return got ?? undefined;
      const answer = dtmRead(label, st, got.html, groups, tabsOf.get(round));
      if (answer.tabs) tabsOf.set(round, answer.tabs);
      if (answer.table !== 'again') return answer.table;
    }
    return undefined;
  };
  for (const [i, w] of o.wanted.entries()) {
    if (refused.has(w.round)) continue;
    if (!room()) {
      log('F', `results dtm-sessions out of pages or time: ${o.wanted.length - i} sessions wait for the next run`);
      break;
    }
    const found = await ask(w.round, w.label);
    if (found === 'other') {
      refused.add(w.round);
      continue;
    }
    const end = o.entries.find(e => e.round === w.round)?.endDate ?? null;
    const none = found === null && roundOver(end, o.now);
    if (found) rounds = withSession(rounds, w.round, w.event, end, { label: w.label, tables: [o.tidy(found)] });
    else if (none) rounds = withSession(rounds, w.round, w.event, end, { label: w.label, tables: [], none: 'no classification' });
    log('F', `results dtm-sessions R${w.round} ${w.label} ${found ? `OK ${found.rows.length} rows` : none ? 'NO CLASSIFICATION' : found === null ? 'EMPTY' : 'NO ANSWER'}`);
  }
  return rounds;
}

/** Family A's step after the races are fetched. A part that fails is logged and what its series holds stays: each
 *  part puts its stored sessions into the run before it asks for anything. */
async function familyA(out: Fetched, now: Date, roundsOf: (slug: string) => SeriesRoundEntry[], seasonOf: (slug: string) => number): Promise<void> {
  const deadline = Math.min(Date.now() + FAMILY_A_MS, FAMILY_A_LATEST);
  const wsbk = wsbkEvents(seasonOf('wsbk'));
  const steps: [string, () => Promise<void>][] = [
    ['f2', () => fomSessions(out, 'f2', seasonOf('f2'), roundsOf('f2'), now, deadline)],
    ['f3', () => fomSessions(out, 'f3', seasonOf('f3'), roundsOf('f3'), now, deadline)],
    ['motogp', () => riderSessions(out, 'motogp', seasonOf('motogp'), roundsOf('motogp'), new Set(MOTOGP_SESSIONS.keys()), () => motogpFinder(seasonOf('motogp'), roundsOf('motogp')), now, deadline)],
    ['wsbk', () => riderSessions(out, 'wsbk', seasonOf('wsbk'), roundsOf('wsbk'), new Set(WSBK_SESSIONS.keys()), async () => wsbkFinder(wsbk), now, deadline)],
    ['wsbk-points', () => wsbkRaces(out, wsbk, roundsOf('wsbk'), now, deadline)],
    ['dtm', () => dtmData(out, seasonOf('dtm'), roundsOf('dtm'), now, deadline)],
  ];
  for (const [slug, step] of steps) {
    try {
      await step();
    } catch (err) {
      log('F', `results ${slug}-sessions ERROR ${errorText(err)}: the stored sessions stay as they were`);
    }
  }
}

async function fetchEverything(slugs: string[], now: Date): Promise<Fetched> {
  const out: Fetched = { standings: new Map(), results: new Map(), calendar: new Map() };

  // Calendars first: the results fetchers below need each series' rounds and season.
  const series = new Map<string, Series | null>();
  await Promise.all(
    slugs.map(async slug => {
      const t = await timed(() => loadSeries(slug), 30_000);
      series.set(slug, t.value);
      if (!t.value) {
        out.calendar.set(slug, { data: null, error: t.error ?? 'no calendar' });
        log('F', `calendar ${slug} ERROR ${t.error ?? ''} ${t.ms}ms`);
        return;
      }
      // Each session in the round its sessions.json block names, where the weekend grouping would put it in another.
      const entries = calendarEntries(t.value, now, await loadSessionsOverrides(join(process.cwd(), 'content', 'series', slug)));
      // A series with no feed (the ADAC 24h) is curated only, and always current.
      const failed = t.value.configured && t.value.stale;
      out.calendar.set(slug, { data: entries.length ? entries : null, partial: failed, error: failed ? 'calendar feed did not answer' : undefined });
      log('F', `calendar ${slug} ${failed ? 'CURATED-ONLY' : 'OK'} ${entries.length} sessions ${t.ms}ms`);
    }),
  );
  const roundsOf = (slug: string) => series.get(slug)?.rounds?.rounds ?? [];
  const seasonOf = (slug: string) => series.get(slug)?.meta.season ?? HEALTH_SEASON;

  // The forecasts never stop the run either: on an error the stored files stay as they were.
  try {
    await seriesForecasts(slugs, out, slug => series.get(slug)?.meta.category === 'rally', now);
  } catch (err) {
    log('F', `forecasts ERROR ${errorText(err)}: the stored forecast files stay as they were`);
  }

  // Standings: the health registry (13 series in parallel, 30 s each, lib/health-core.ts).
  for (const r of await runStandingsHealth()) {
    const tables = r.value === undefined ? [] : standingsTables(r.slug, r.value);
    out.standings.set(r.slug, {
      data: tables.length ? tables : null,
      partial: r.status === 'LOW',
      error: r.error ?? (tables.length ? undefined : `${r.status.toLowerCase()} answer`),
    });
    log('F', `standings ${r.slug} ${r.status} ${r.rows} rows ${r.ms}ms${r.error ? ` ${r.error}` : ''}`);
  }

  // Results: the registry in parallel, then the surfaces it does not reach one at a
  // time, as the old loader ran them (the politest-treated sources: a burst is what
  // gets an IP blocked, scripts/warm-live-data.mts:115-117).
  const registry = new Map((await runResultsHealth()).map(r => [r.slug, r]));
  for (const r of registry.values()) log('F', `results ${r.slug} ${r.status} ${r.rows} rows ${r.ms}ms${r.error ? ` ${r.error}` : ''}`);
  const setResults = (slug: string, payload: unknown, error?: string) => {
    const rounds = payload === null || payload === undefined ? [] : resultRounds(slug, payload, roundsOf(slug));
    out.results.set(slug, { data: rounds.length ? rounds : null, error: error ?? (rounds.length ? undefined : 'empty answer') });
  };
  // Formula E's from its own result pages in family B's block (O35), with IndyCar's and NASCAR's.
  for (const slug of ['f2', 'f3', 'motogp', 'wsbk', 'wrc']) {
    const r = registry.get(slug);
    setResults(slug, r?.value ?? null, r?.error);
  }

  const extra = async (label: string, run: () => Promise<unknown>) => {
    const t = await timed(run, 120_000);
    const rows = Array.isArray(t.value) ? t.value.length : t.value ? 1 : 0;
    log('F', `results ${label} ${t.error ? 'ERROR' : rows ? 'OK' : 'EMPTY'} ${rows} items ${t.ms}ms${t.error ? ` ${t.error}` : ''}`);
    return t;
  };
  // F1: the Grand Prix list from the registry, the sprint list and the qualifying beside it, then the practices.
  const sprints = await extra('f1-sprints', () => fetchF1SeasonSprints());
  const qualifying = await extra('f1-qualifying', () => fetchF1Qualifying());
  const f1 = registry.get('f1');
  setResults('f1', f1?.value === undefined ? null : { races: f1.value, sprints: sprints.value ?? [], qualifying: qualifying.value ?? [] }, f1?.error);
  await f1OpenF1Sessions(out, now, seasonOf('f1'), round => roundsOf('f1').find(r => r.round === round)?.endDate ?? null);
  // The weekend pages' data never stops the run: an error is logged, and the stored files stay as they were.
  try {
    await f1Weekend(out, now, seasonOf('f1'));
  } catch (err) {
    log('F', `weekend f1 ERROR ${errorText(err)}: the stored weekend files stay as they were`);
  }
  // The lap chart's laps never stop the run either.
  try {
    await f1Laps(out, now, seasonOf('f1'));
  } catch (err) {
    log('F', `laps f1 ERROR ${errorText(err)}: ${F1_LAPS} stays as it was`);
  }
  // Family B (O35): IndyCar, NASCAR Cup and Formula E, every session from each series' own results (familyBResults below).
  await familyBResults(out, now, roundsOf, seasonOf);
  const dtm = await extra('dtm', () => fetchDTMSeasonResults(seasonOf('dtm'), roundsOf('dtm')));
  setResults('dtm', dtm.value, dtm.error);
  // Family A (O33): every session beside the races (familyA above).
  await familyA(out, now, roundsOf, seasonOf);
  // Family D (O37): the NLS and the 24 Hours from their curated results (content/series/<slug>/race-results.json, from
  // the organisers' official PDFs), never fetched; a file the reader refuses keeps the stored results, STALE.
  for (const slug of ['nls', 'adac-ravenol-24h']) {
    try {
      const rounds = nordschleifeRounds(slug, curatedRaces(slug, seasonOf(slug)), roundsOf(slug));
      out.results.set(slug, { data: rounds.length ? rounds : null, error: rounds.length ? undefined : 'no curated race' });
      log('F', `results ${slug} CURATED ${rounds.length} races`);
    } catch (err) {
      out.results.set(slug, { data: null, error: errorText(err) });
      log('F', `results ${slug} ERROR ${errorText(err)}`);
    }
  }
  // Family C (O34): IMSA, GT World and WEC, every session and each race's crews (familyC above).
  await familyC(out, now, roundsOf, seasonOf);

  return out;
}

/** Family D's curated races for a season (O37): content/series/<slug>/race-results.json, checked (raceResultsOf). Its
 *  results above and its pages (KITS.D) read the same file; a wrong value throws. */
function curatedRaces(slug: string, season: number): NordRace[] {
  const raw: unknown = JSON.parse(contentFs.readFileSync(join(process.cwd(), 'content', 'series', slug, 'race-results.json')));
  return raceResultsOf(slug, raw).get(season) ?? [];
}

// ── Family B (O35): IndyCar, NASCAR Cup and Formula E ────────────────────────
//
// Every session of a round from each series' own results (the operator's answers of 12 Nov): indycar.com's results
// service; NASCAR's race feed, the one nascar.com's pages read (the finish, each stage's top ten, practice and
// qualifying, and the Duels with the Daytona 500, whose top tens score); fiaformulae.com's result pages. Each name as
// the series' drivers.json spells it when every word matches. A round is fetched while it runs and for a week after, or
// until it is stored in this shape, then kept and never asked again, though spelled again every run, so an edit to
// drivers.json reaches it. A round is kept only from a whole fetch: a request unanswered, an answer unreadable where a
// classification is due, or the run's time running out leaves the stored round as it was, asked again next run, and a
// round fetched again is kept only if it holds every session of the stored one. What a run asks for and keeps lives in
// lib/wp/family-b.ts, where it is tested; the requests are made here. The three share one deadline inside the run's
// twenty minutes; what is left waits for the next run.

const FAMILY_B_MS = 4 * 60_000;
/** Family B asks nothing once the run is this old, whatever its own deadline says: the job has twenty minutes in all. */
const FAMILY_B_LATEST = Date.now() + 14 * 60_000;
/** The rounds a run fetches for each, the newest first: an IndyCar event is up to twelve requests (six take about two
 *  minutes), a Formula E round four or five pages; a NASCAR weekend is one request (three with the Duels), so a run can
 *  take its whole season, the round in its week after the race among them. */
const FAMILY_B_ROUNDS: Record<string, number> = { indycar: 6, 'nascar-cup': 40, 'formula-e': 6 };
const INDYCAR_API = 'https://www.indycar.com/api/results';
/** The NTT INDYCAR SERIES on indycar.com's results service (its own pages ask with it). */
const INDYCAR_SERIES = 'b856a4f1-e85c-4fac-8c36-fd58d962227a';
const NASCAR_FEED = 'https://cf.nascar.com/cacher';
const FORMULA_E = 'https://www.fiaformulae.com/en/results-and-standings';
const FAMILY_B_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';

/** Each host's last request, so the next waits its gap: one request at a time. */
const familyBAsked = new Map<string, number>();

/** A page or file as text, spaced `gapMs` from the last request to its host; null on any failure. */
async function familyBText(url: string, gapMs: number): Promise<string | null> {
  const host = new URL(url).host;
  const wait = (familyBAsked.get(host) ?? 0) + gapMs - Date.now();
  if (wait > 0) await new Promise(resolve => setTimeout(resolve, wait));
  familyBAsked.set(host, Date.now());
  try {
    const res = await fetchUpstream(url, { headers: { 'User-Agent': FAMILY_B_UA, Accept: url.endsWith('.json') || url.includes('/api/') ? 'application/json' : 'text/html' } });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

/** drivers.json's spelling of a driver's name, or of one it lists under `also`, and a team's: the season's line in
 *  team-names.json (the entrant names IndyCar's results write), else family B's own (lib/wp/family-b.ts nameSpeller,
 *  teamSpeller). */
async function familyBNames(slug: string, season: number): Promise<{ spell: (name: string) => string | null; team: (name: string) => string }> {
  const teams = ((await loadCuratedDrivers(slug))?.teams ?? []) as unknown as RosterTeam[];
  const lines = (await loadTeamNames(slug))?.[String(season)];
  const named = teamSpeller(lines && typeof lines === 'object' ? lines : {});
  const written = familyB.teamSpeller(teams.map(t => t.name));
  return { spell: familyB.nameSpeller(teams.flatMap(t => t.drivers)), team: name => named(name) ?? written(name) };
}

interface FamilyBRun {
  rounds: ResultRound[];
  due: number;
  got: number;
}

const familyBMissed = (missed: readonly string[]): string => (missed.length ? `; ${missed.join(', ')} unanswered: kept as stored, asked again next run` : '');
const familyBSessions = (r: ResultRound | null): string => (r ? [...r.sessions, ...(r.others ?? [])].map(s => s.label).join(', ') : 'NOTHING');

/** A series' rounds as the run keeps them (lib/wp/family-b.ts mergeRounds): a round fetched again that lacks a session
 *  of the stored one stays as stored, and the log says which; every round's drivers and teams spelled again; `got`
 *  counts the rounds kept from this run. */
function familyBKept(
  slug: string,
  fresh: ResultRound[],
  stored: ResultRound[] | null,
  entries: SeriesRoundEntry[],
  names: { spell: (name: string) => string | null; team: (name: string) => string },
  due: number,
): FamilyBRun {
  const merged = familyB.mergeRounds(fresh, stored, entries);
  const refused = fresh.filter(f => !merged.includes(f));
  for (const f of refused) {
    const lacks = familyB.lacking(f, merged.find(r => r.round === f.round));
    log('F', `results ${slug} R${f.round} kept as stored: this answer lacks ${lacks.join(', ')}, which the stored round holds; asked again next run`);
  }
  return { rounds: familyB.respell(merged, names.spell, names.team), due, got: fresh.length - refused.length };
}

/** IndyCar: the season's events and their sessions from SeasonDropDown, each event by its name to its round, then each
 *  of its sessions' classification. */
async function indycarFamilyB(entries: SeriesRoundEntry[], stored: ResultRound[] | null, now: Date, deadline: number, season: number): Promise<FamilyBRun> {
  const names = await familyBNames('indycar', season);
  const { spell } = names;
  const due = familyB.roundsDue(entries, stored, now, FAMILY_B_ROUNDS.indycar);
  const fresh: ResultRound[] = [];
  const list = due.length ? await familyBText(`${INDYCAR_API}/SeasonDropDown?id=${INDYCAR_SERIES}`, 1000) : null;
  if (due.length && list === null) log('F', 'results indycar the season list did not answer');
  const byRound = familyB.matchByName(list ? familyB.indycarEvents(list, season) : [], entries);
  for (const round of due) {
    if (Date.now() > deadline) {
      log('F', 'results indycar out of time: the rest for the next run');
      break;
    }
    const entry = entries.find(e => e.round === round);
    const event = byRound.get(round);
    if (!entry || !event) {
      if (list !== null) log('F', `results indycar R${round} has no event of its name in IndyCar's season list (a new sponsor's name for rounds.json?)`);
      continue;
    }
    const answers = new Map<number, string | null>();
    for (const s of event.sessions) {
      if (Date.now() > deadline) break;
      answers.set(s.id, await familyBText(`${INDYCAR_API}/EventsSessionDetails?id=${s.id}`, 1000));
    }
    const got = familyB.indycarRound(entry, event, answers, spell);
    if (got.round) fresh.push(got.round);
    log('F', `results indycar R${round} ${event.name}: ${familyBSessions(got.round)}${familyBMissed(got.missed)}`);
  }
  return familyBKept('indycar', fresh, stored, entries, names, due.length);
}

/** NASCAR: the season's races from race_list_basic.json, each round's by its day, then its weekend feed (and the Duels'
 *  for the Daytona 500). The Duels join the round's races once the 500 is classified, its other sessions until then. */
async function nascarFamilyB(entries: SeriesRoundEntry[], stored: ResultRound[] | null, now: Date, deadline: number, season: number): Promise<FamilyBRun> {
  const names = await familyBNames('nascar-cup', season);
  const { spell } = names;
  const due = familyB.roundsDue(entries, stored, now, FAMILY_B_ROUNDS['nascar-cup']);
  const fresh: ResultRound[] = [];
  const list = due.length ? await familyBText(`${NASCAR_FEED}/${season}/1/race_list_basic.json`, 500) : null;
  if (due.length && list === null) log('F', 'results nascar-cup the race list did not answer');
  const byRound = familyB.nascarRoundRaces(list ? familyB.nascarRaces(list) : [], entries);
  const feed = (id: number) => familyBText(`${NASCAR_FEED}/${season}/1/${id}/weekend-feed.json`, 500);
  for (const round of due) {
    if (Date.now() > deadline) {
      log('F', 'results nascar-cup out of time: the rest for the next run');
      break;
    }
    const entry = entries.find(e => e.round === round);
    const races = byRound.get(round);
    if (!entry || !races) {
      if (list !== null) log('F', `results nascar-cup R${round} has no points race on its day in NASCAR's race list`);
      continue;
    }
    const missed: string[] = [];
    const raw = await feed(races.race.id);
    const weekend = raw ? familyB.nascarWeekend(raw, 'Race', spell) : null;
    if (!weekend) missed.push(raw ? 'the race (unreadable)' : 'the race');
    const duels: ResultSession[] = [];
    for (const [i, d] of races.duels.entries()) {
      if (Date.now() > deadline) {
        missed.push(`Duel ${i + 1} (out of time)`);
        break;
      }
      const duelRaw = await feed(d.id);
      const duel = duelRaw ? familyB.nascarWeekend(duelRaw, `Duel ${i + 1}`, spell) : null;
      if (!duelRaw) missed.push(`Duel ${i + 1}`);
      // The Duels run before the 500: once it is classified, a Duel's answer with no classification is no whole fetch.
      else if (!duel?.race && weekend?.race) missed.push(`Duel ${i + 1} (unreadable)`);
      if (duel?.race) duels.push(duel.race);
    }
    if (weekend?.day && !familyB.nearRound(weekend.day, entry, 1, 1)) missed.push(`the race on ${weekend.day}, outside round ${round}'s dates`);
    let got: ResultRound | null = null;
    if (weekend && missed.length === 0) {
      const sessions = weekend.race ? [...duels, weekend.race] : [];
      const others = weekend.race ? weekend.others : [...weekend.others, ...duels];
      if (sessions.length || others.length) got = { round, name: entry.name, date: weekend.day ?? entry.endDate, sessions, ...(others.length ? { others } : {}) };
    }
    if (got) fresh.push(got);
    log('F', `results nascar-cup R${round} race ${races.race.id}: ${familyBSessions(got)}${familyBMissed(missed)}`);
  }
  return familyBKept('nascar-cup', fresh, stored, entries, names, due.length);
}

/** Formula E: the season's rounds as its results page links them, then each round's sessions as its race page links them. */
async function formulaEFamilyB(entries: SeriesRoundEntry[], stored: ResultRound[] | null, now: Date, deadline: number, season: number): Promise<FamilyBRun> {
  const names = await familyBNames('formula-e', season);
  const { spell, team } = names;
  const due = familyB.roundsDue(entries, stored, now, FAMILY_B_ROUNDS['formula-e']);
  const fresh: ResultRound[] = [];
  const number = familyB.feSeason(season);
  const index = due.length ? await familyBText(`${FORMULA_E}?season=${number}`, 1500) : null;
  if (due.length && index === null) log('F', 'results formula-e the results page did not answer');
  const slugs = index ? familyB.feRounds(index, number) : new Map<number, string>();
  const page = (slug: string, session: string) => familyBText(`${FORMULA_E}?season=${number}&round=${encodeURIComponent(slug)}&session=${session}`, 1500);
  for (const round of due) {
    if (Date.now() > deadline) {
      log('F', 'results formula-e out of time: the rest for the next run');
      break;
    }
    const entry = entries.find(e => e.round === round);
    const slug = slugs.get(round);
    if (!entry || !slug) {
      if (index !== null) log('F', `results formula-e R${round} is not on Formula E's results page`);
      continue;
    }
    if (!familyB.feSlugFits(slug, entry.name)) {
      log('F', `results formula-e R${round} is ${slug} on Formula E's results page, not ${entry.name}: left as stored (are the rounds numbered as Formula E numbers them?)`);
      continue;
    }
    const racePage = await page(slug, 'race');
    const missed: string[] = racePage === null ? ['the race page'] : [];
    const races: ResultSession[] = [];
    const others: ResultSession[] = [];
    for (const s of racePage ? familyB.feSessions(racePage, slug) : []) {
      if (Date.now() > deadline) {
        missed.push(`${s.label} on (out of time)`);
        break;
      }
      const html = s.key === 'race' ? racePage : await page(slug, s.key);
      if (html === null) {
        missed.push(s.label);
        continue;
      }
      const table = familyB.feTable(html, s.kind, s.label, spell, team);
      if (table) (s.kind === 'race' ? races : others).push({ label: s.label, tables: [table] });
    }
    const got: ResultRound | null =
      missed.length === 0 && races.length + others.length > 0 ? { round, name: entry.name, date: entry.endDate, sessions: races, ...(others.length ? { others } : {}) } : null;
    if (got) fresh.push(got);
    log('F', `results formula-e R${round} ${slug}: ${familyBSessions(got)}${familyBMissed(missed)}`);
  }
  return familyBKept('formula-e', fresh, stored, entries, names, due.length);
}

/** Family B's results into the run, a series at a time inside one deadline. A series that answered for no due round
 *  keeps its stored results and reads STALE. */
async function familyBResults(out: Fetched, now: Date, roundsOf: (slug: string) => SeriesRoundEntry[], seasonOf: (slug: string) => number): Promise<void> {
  const deadline = Math.min(Date.now() + FAMILY_B_MS, FAMILY_B_LATEST);
  const runs: [string, typeof indycarFamilyB][] = [
    ['indycar', indycarFamilyB],
    ['nascar-cup', nascarFamilyB],
    ['formula-e', formulaEFamilyB],
  ];
  for (const [slug, run] of runs) {
    const started = Date.now();
    if (started > deadline) {
      out.results.set(slug, { data: null, error: 'out of time' });
      log('F', `results ${slug} out of time: nothing asked, the stored results kept`);
      continue;
    }
    try {
      const got = await run(roundsOf(slug), readStored<ResultRound[]>(relOf(slug, 'results')), now, deadline, seasonOf(slug));
      const silent = got.due > 0 && got.got === 0;
      out.results.set(slug, { data: got.rounds.length ? got.rounds : null, partial: silent, error: silent ? 'no due round fetched' : got.rounds.length ? undefined : 'empty answer' });
      log('F', `results ${slug} ${silent ? 'SILENT' : 'OK'} ${got.got} of ${got.due} due rounds fetched, ${got.rounds.length} kept ${Date.now() - started}ms`);
    } catch (err) {
      out.results.set(slug, { data: null, error: errorText(err) });
      log('F', `results ${slug} ERROR ${errorText(err)} ${Date.now() - started}ms`);
    }
  }
}

// ── The families' pages (O33) ────────────────────────────────────────────────

/** What each family draws itself: a series' meta.json names its family (site.family), and its kit draws the series'
 *  weekends, its Results fold and its Overview's standings block. Each family adds its import above and its one line
 *  here. */
const KITS: Partial<Record<Family, FamilyKit>> = {
  F1: { weekendPages },
  // Family C (O34): a called-off round's tile says where it was first set and when it was called off (C5), and a
  // weekend names its sessions called off; rounds.json holds both beyond d.cancelled and d.rounds. Its log names a
  // weekend's sessions the timetable and the store do not share.
  C: enduranceKit({
    offLine: (slug, c) => calledOffLine(roundsFile(slug).cancelled.find(x => x.originalRound === c.round && x.name === c.name)) || (c.reason ?? `Round ${c.round}`),
    calledOff: (slug, round) => sessionsCalledOff(roundsFile(slug).rounds.find(r => r.round === round)),
    log: line => log('R', `weekend ${line}`),
  }),
  // Family A (O33): its log names a weekend's stored sessions no page shows, those not stored, and each order made
  // from two qualifying groups.
  A: multiRaceKit({ log: line => log('R', `weekend ${line}`) }),
  // Family B (O35): a race moved, shortened or stopped (`marks`) and IndyCar's track (`track`) are rounds.json fields
  // the shared reader leaves; its log names a weekend's sessions not stored and stored ones the timetable lacks.
  B: familyB.kit({
    marks: (slug, round) => familyB.marksIn((roundsFile(slug).rounds.find(r => r.round === round) as { marks?: unknown } | undefined)?.marks),
    track: (slug, round) => {
      const track = (roundsFile(slug).rounds.find(r => r.round === round) as { track?: unknown } | undefined)?.track;
      return typeof track === 'string' && track.trim() ? track.trim() : undefined;
    },
    log: line => log('R', `weekend ${line}`),
  }),
  // Family D (O37): the NLS and the 24 Hours draw their pages from the curated file, so a run from stored data shows
  // it; a file the reader refuses leaves the stored results on the pages, and the log says why. The 24 Hours' page links
  // its Qualifiers, the NLS races its rounds.json names so (D3).
  D: nordschleifeKit({
    races: (slug, season) => {
      try {
        return curatedRaces(slug, season);
      } catch (err) {
        log('R', `weekend ${slug} race-results.json ${errorText(err)}: the pages keep the stored results`);
        return [];
      }
    },
    qualifiers: season =>
      roundsFile('nls').rounds.flatMap(r =>
        typeof r.round === 'number' && typeof r.name === 'string' && /24h Qualifiers/i.test(r.name) && typeof r.startDate === 'string' && typeof r.endDate === 'string' && r.startDate.startsWith(`${season}-`)
          ? [{ round: r.round, startDate: r.startDate, endDate: r.endDate }]
          : [],
      ),
    log: line => log('R', `weekend ${line}`),
  }),
};

// ── Main ─────────────────────────────────────────────────────────────────────

/** The commit time at a ref: the moment a re-rendered status page was checked. */
function refTime(ref: string): Date | null {
  try {
    const t = Date.parse(execFileSync('git', ['log', '-1', '--format=%cI', ref], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim());
    return Number.isFinite(t) ? new Date(t) : null;
  } catch {
    return null;
  }
}

/** content/series/<slug>/rounds.json through the content bundle: its rounds and its cancelled rounds, unchecked. */
function roundsFile(slug: string): { rounds: Partial<SeriesRoundEntry>[]; cancelled: Partial<CancelledRoundEntry>[] } {
  let raw: unknown;
  try {
    raw = JSON.parse(contentFs.readFileSync(join(process.cwd(), 'content', 'series', slug, 'rounds.json')));
  } catch {
    return { rounds: [], cancelled: [] };
  }
  const file = Array.isArray(raw) ? null : (raw as { rounds?: unknown; cancelledRounds?: unknown } | null);
  const list: unknown = Array.isArray(raw) ? raw : file?.rounds;
  return {
    rounds: Array.isArray(list) ? (list as Partial<SeriesRoundEntry>[]) : [],
    cancelled: Array.isArray(file?.cancelledRounds) ? (file.cancelledRounds as Partial<CancelledRoundEntry>[]) : [],
  };
}

/** A country's English name from its ISO 3166-1 code ("MY" → "Malaysia"). */
const COUNTRY = new Intl.DisplayNames(['en'], { type: 'region' });

/** The circuits whose outline the theme carries (wp-theme/paddock/assets/circuits/<circuits.json key>.svg). */
function themeOutlines(): Set<string> {
  try {
    return new Set(readdirSync(join(process.cwd(), 'wp-theme', 'paddock', 'assets', 'circuits')).filter(f => f.endsWith('.svg')).map(f => f.slice(0, -4)));
  } catch {
    return new Set();
  }
}

/** A series' rounds from its content (no fetch; the content bundle, where the sessions come from too), each with
 *  its host: the curated venue as written (the matcher reads aliases inside names, so "Las Vegas Motor Speedway"
 *  would come back as the Strip Circuit), else the circuit the feed's location or the round's name matches
 *  (lib/circuits.ts), and the host's outline when the theme carries it. A curated venue takes an outline only
 *  from a circuit of that very name. A rally has no circuit; a cancelled round has no band or card. */
async function calendarRounds(list: Partial<SeriesRoundEntry>[], calendar: CalendarEntry[] | null, rally: boolean, outlines: ReadonlySet<string>): Promise<CalendarRound[]> {
  const out: CalendarRound[] = [];
  for (const r of list) {
    if (typeof r?.round !== 'number' || typeof r.startDate !== 'string' || typeof r.endDate !== 'string' || typeof r.name !== 'string') continue;
    if (r.cancelled) continue;
    let venue: string | null = null;
    let outline: string | null = null;
    let host: { slug: string; tz?: string; countryCode?: string } | null = null;
    if (!rally) {
      const location = calendar?.find(e => e.round === r.round && e.location)?.location;
      const hit = await matchCircuitEntry(...venueCandidates({ venue: r.venue, location, title: r.name }));
      const named = (s: string) => normalise(s) === normalise(r.venue ?? '');
      venue = r.venue ?? hit?.circuit.name ?? null;
      if (hit && outlines.has(hit.slug) && (!r.venue || named(hit.circuit.name) || hit.circuit.aliases.some(named))) outline = hit.slug;
      if (hit) host = { slug: hit.slug, tz: hit.circuit.tz, countryCode: hit.circuit.countryCode };
    }
    // The host country by name (O19's weekend band): rounds.json's own code first, as for a relocated round.
    const code = r.countryCode ?? host?.countryCode;
    let country: string | undefined;
    try {
      country = code ? (COUNTRY.of(code.toUpperCase()) ?? undefined) : undefined;
    } catch {
      country = undefined;
    }
    out.push({
      round: r.round,
      name: r.name,
      startDate: r.startDate,
      endDate: r.endDate,
      venue,
      ...(typeof r.place === 'string' ? { place: r.place } : {}),
      outline,
      circuit: host?.slug ?? null,
      ...(host?.tz ? { tz: host.tz } : {}),
      ...(country ? { country } : {}),
      ...(typeof r.rescheduleNote === 'string'
        ? { moved: { note: r.rescheduleNote, ...(typeof r.previousStartDate === 'string' && typeof r.previousEndDate === 'string' ? { from: r.previousStartDate, to: r.previousEndDate } : {}) } }
        : {}),
      ...(calledOffOf((r as { calledOff?: unknown }).calledOff).length ? { calledOff: calledOffOf((r as { calledOff?: unknown }).calledOff) } : {}),
      ...(calledOffOf((r as { noResults?: unknown }).noResults).length ? { noResults: calledOffOf((r as { noResults?: unknown }).noResults) } : {}),
    });
  }
  return out;
}

/** content/series/<slug>/overview.md without its front matter, or undefined. */
function aboutText(slug: string): string | undefined {
  try {
    return contentFs.readFileSync(join(process.cwd(), 'content', 'series', slug, 'overview.md')).replace(/^---\r?\n[\s\S]*?\r?\n---\s*/, '');
  } catch {
    return undefined;
  }
}

/** Fetch (or read what is stored at --from-ref), decide every feed, keep the data, render the pages. */
async function build(now: Date): Promise<{ pages: Page[]; health: FeedHealth[] }> {
  const slugs = (await listSeriesSlugs()).sort();
  // listSeriesSlugs answers [] on any error, which would empty /series/, /calendar/ and /status/.
  if (slugs.length === 0) throw new Error('no series found under content/series');
  const names = new Map<string, string>();
  const chips = new Map<string, { short?: string; order?: number; rally: boolean; season?: number; category?: string; colour?: string }>();
  // Each series' setting (meta.json site, O33): its family and the pages built. A wrong value throws here, before
  // anything is fetched or published; a family without its kit too.
  const sites: Record<string, SeriesSite> = {};
  for (const slug of slugs) {
    const meta = await loadSeriesMeta(slug);
    names.set(slug, meta.name);
    chips.set(slug, { short: meta.shortName, order: meta.order, rally: meta.category === 'rally', season: meta.season, category: meta.category, colour: meta.color });
    const site = siteOf(slug, (meta as { site?: unknown }).site);
    if (site && !KITS[site.family]) throw new Error(`content/series/${slug}/meta.json: family ${site.family} has no pages yet (KITS in scripts/wp-publish.mts)`);
    if (site) sites[slug] = site;
  }
  const outlines = themeOutlines();

  const fetched: Fetched | null = FROM_REF ? null : await fetchEverything(slugs, now);
  if (FROM_REF) log('F', `no fetch: rendering the data stored at ${FROM_REF}`);
  // Re-rendering stored data, each feed keeps the status its run recorded beside it.
  const recorded = FROM_REF ? readStored<FeedHealth[]>('health.json') : null;
  const recordedFor = (slug: string, kind: FeedKind): FeedHealth | undefined =>
    Array.isArray(recorded) ? recorded.find(h => h?.slug === slug && h?.kind === kind) : undefined;

  const health: FeedHealth[] = [];
  const all: SeriesData[] = [];
  let dataChanged = 0;
  for (const slug of slugs) {
    const d: SeriesData = { slug, name: names.get(slug) ?? slug, standings: null, results: null, calendar: null, sites };
    const chip = chips.get(slug);
    if (chip?.short) d.short = chip.short;
    if (chip?.order !== undefined) d.order = chip.order;
    // The series list (O21) reads every series' type, colour, season and the season's champion as champions.json writes it.
    d.category = chip?.category;
    d.colour = chip?.colour;
    d.season = chip?.season;
    const seasons = await loadCuratedChampions(slug);
    d.champion = seasons?.find(c => c.year === chip?.season)?.driver;
    for (const kind of KINDS) {
      const rel = relOf(slug, kind);
      const previous = readStored<unknown>(rel);
      let fresh = fetched ? fetched[kind].get(slug) : undefined;
      // No such feed for this series (NLS and the ADAC 24h have no standings), or nothing usable stored at the ref.
      if (fetched ? fresh === undefined : previous === null || !usable[kind](previous)) continue;
      // A season answering with fewer races than the stored one is a short answer, not news.
      if (kind === 'results' && fresh && fresh.data !== null && usable.results(previous) && resultsShrank(fresh.data as ResultRound[], previous as ResultRound[])) {
        fresh = { ...fresh, partial: true, error: 'fewer races than stored' };
      }
      const r = recordedFor(slug, kind);
      const decision = fresh
        ? decideFeed<unknown>(fresh, previous, usable[kind])
        : { data: previous, status: r?.status === 'STALE' || r?.status === 'MISSING' ? r.status : ('OK' as const), note: typeof r?.note === 'string' ? r.note : '' };
      const changed = fresh !== undefined && decision.status === 'OK' && decision.data !== null && writeStored(rel, decision.data);
      if (changed) dataChanged++;
      if (kind === 'standings') d.standings = decision.data as Table[] | null;
      else if (kind === 'results') d.results = decision.data as ResultRound[] | null;
      else d.calendar = decision.data as CalendarEntry[] | null;
      let since: string | null = null;
      if (decision.data !== null) since = changed || (fresh && !DATA) ? now.toISOString().slice(0, 10) : committedDay(rel);
      const { status, note } = decision;
      health.push({ slug, name: d.name, kind, status, note, since });
      log('N', `${kind} ${slug} ${status}${note ? ` (${note})` : ''}${changed ? ' changed' : ''}`);
    }
    const file = roundsFile(slug);
    d.rounds = await calendarRounds(file.rounds, d.calendar, chip?.rally === true, outlines);
    const site = sites[slug];
    if (site) {
      d.about = aboutText(slug);
      d.teams = ((await loadCuratedDrivers(slug))?.teams ?? []).map(t => ({
        name: t.name,
        colour: t.color,
        drivers: t.drivers.map(x => ({ name: x.name, code: x.code, ...(typeof x.number === 'number' ? { number: x.number } : {}) })),
      }));
      // Family C (O34): a result names a team as the series writes it, drivers.json by its car; joined by the car.
      if (site.family === 'C') d.teams = withResultTeams(d.teams, d.results);
      // Family A (O33): every name as drivers.json spells it, a team's colour by its name folded or under `also`; a team
      // name that finds none is drawn grey and named here.
      if (site.family === 'A') {
        const roster = ((await loadCuratedDrivers(slug))?.teams ?? []) as unknown as (RosterTeam & { color?: string })[];
        const spelled = spelledAsRoster(d, roster.map(t => ({ ...t, colour: t.color })));
        ({ results: d.results, standings: d.standings, teams: d.teams, codes: d.codes } = spelled);
        for (const name of spelled.grey) log('R', `teams ${slug} ${name}: no roster team, drawn grey`);
      }
      d.cancelled = file.cancelled.flatMap(c =>
        typeof c?.originalRound === 'number' && typeof c.name === 'string'
          ? [
              {
                round: c.originalRound,
                name: c.name,
                ...(typeof c.place === 'string' ? { place: c.place } : {}),
                ...(typeof c.originalStartDate === 'string' && typeof c.originalEndDate === 'string' ? { from: c.originalStartDate, to: c.originalEndDate } : {}),
                ...(typeof c.reason === 'string' ? { reason: c.reason } : {}),
              },
            ]
          : [],
      );
      // The Standings page's small numbers (O16): the rulings of this season that changed points after the races.
      d.standingsNotes = d.season ? ((await loadStandingsNotes(slug))?.[String(d.season)] ?? []) : [];
      // The Champions page (O17): the roll of honour and what it reads beside it.
      if (seasons?.length) {
        d.champions = { seasons, notes: await loadChampionNotes(slug), records: await loadRecordNotes(slug), historic: await loadHistoricTeamColors(slug), names: await loadTeamNames(slug) };
        // The title race of each crowned season that has a file (O29): its page, and the reigning card's button to it.
        d.titleRaces = await loadTitleRaces(slug, seasons.map(s => s.year));
      }
    }
    // The weekend pages' data (O19), as seriesForecasts, f1Weekend and f1Laps keep it: fetched this run, or stored at
    // --from-ref. OpenF1's weather, marks, tyres, maps and Jolpica's laps are Formula 1's alone.
    if (built(d, 'weekends')) {
      const f1 = site?.family === 'F1';
      d.weekend = {
        sessions: f1 ? (readStored<SessionsStore>(F1_SESSIONS) ?? {}) : {},
        maps: f1 ? (readStored<MapsStore>(F1_MAPS) ?? {}) : {},
        forecast: readStored<Record<string, VenueForecast>>(forecastFile(slug)) ?? {},
        laps: f1 ? (readStored<LapsStore>(F1_LAPS) ?? {}) : {},
      };
      // The answer B of 25 Oct: from Austin on, a result that differs from the order at the flag is marked from the two
      // tables alone, and the log names each race that has one.
      for (const n of f1 ? lapChartNotes(d) : []) {
        const parts = [n.differs.length ? `placed differently in the result than at the flag: ${n.differs.join(', ')}` : '', n.unjoined.length ? `not in the classification, drawn without a finish: ${n.unjoined.join(', ')}` : ''];
        log('R', `laps ${slug} R${n.round} ${parts.filter(Boolean).join('; ')}`);
      }
    }
    all.push(d);
  }
  if (fetched) writeStored('health.json', health);
  log('W', DATA && fetched ? `${dataChanged} data files changed in ${DATA}` : 'no data written');

  const checkedAt = FROM_REF ? (refTime(FROM_REF) ?? now) : now;
  const pages: Page[] = [
    seriesList(all, now),
    ...calendarMonthPages(all, now),
    statusPage(health, checkedAt),
    ...all.flatMap(d => {
      const kit = sites[d.slug] ? KITS[sites[d.slug].family] : undefined;
      if (!kit) return seriesPages(d, now);
      // A family's pages read its series' data as its kit gives it (FamilyKit.pageData); the Calendar, the series list
      // and the status page above read it as stored.
      const view = kit.pageData?.(d) ?? d;
      return [...seriesFamily(view, kit), ...(built(view, 'weekends') ? kit.weekendPages(view) : [])];
    }),
  ];
  // Two pages at one address would each rewrite the same WordPress page in turn, every run: a kit drawing an address
  // another page has (a one-event series' season page, O37) stops the run before WordPress is called.
  const paths = new Map<string, Page>();
  for (const p of pages) {
    const first = paths.get(p.path);
    if (first) throw new Error(`two pages at ${p.path}: "${first.title}" and "${p.title}"`);
    paths.set(p.path, p);
  }
  log('R', `${pages.length} pages`);
  return { pages, health };
}

/** Each page as a standalone file under `out`, at its own path, for a look in a browser. */
function writeDryRun(pages: Page[], out: string): void {
  for (const p of pages) {
    const file = join(out, p.path, 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(
      file,
      `<!doctype html><meta charset="utf-8"><title>${escapeHtml(p.title)}</title>` +
        '<style>body{font:16px/1.5 system-ui,sans-serif;max-width:64rem;margin:2rem auto;padding:0 1rem}' +
        'table{border-collapse:collapse;margin:.5rem 0 1.5rem}th,td{border:1px solid #ccc;padding:.25rem .6rem;text-align:left}</style>' +
        `<h1>${escapeHtml(p.title)}</h1>\n${p.body}\n`,
    );
  }
  writeFileSync(
    join(out, 'manifest.json'),
    `${JSON.stringify(pages.map(p => ({ path: p.path, title: p.title, hash: hashOf(p), bytes: Buffer.byteLength(p.body) })), null, 2)}\n`,
  );
  log('P', `dry run: ${pages.length} pages written to ${out}; WordPress not called`);
}

/** Every page to WordPress, parents first; false when a step failed, a page was not ours to
 *  write, or WordPress gave one of ours another address. */
async function publish(pages: Page[]): Promise<boolean> {
  let wp: WordPress | null = null;
  try {
    wp = wordpress();
  } catch (err) {
    log('P', errorText(err));
  }
  if (!wp) {
    log('P', 'WP_SITE_URL, WP_USER and WP_APP_PASSWORD are not all set: nothing published');
    return false;
  }
  const tally = { create: 0, update: 0, same: 0, conflict: 0, moved: 0, failed: 0, left: 0 };
  const moved = (path: string, at: string) => {
    tally.moved++;
    log('P', `MOVED ${path} lives at ${at}: WordPress gave it another slug, as a page or file of the same name holds that one; free the name and the next run keeps writing it where it is`);
  };
  try {
    const existing = await wp.listPages();
    const ids = new Map<string, number>();
    for (const [path, row] of wpPaths(existing)) ids.set(path, row.id);
    const steps = planSync(pages, existing);
    for (const [i, step] of steps.entries()) {
      const { path, title } = step.page;
      if (step.kind === 'conflict') {
        tally.conflict++;
        const under = pages.some(p => p.path !== path && p.path.startsWith(path)) ? '; the pages below it are still written under it' : '';
        log('P', `CONFLICT ${path} is page ${step.id} without the publisher's mark: left alone${under}`);
        continue;
      }
      if (step.kind !== 'create') {
        // Children find a parent of ours by the address it was written for, wherever WordPress put it.
        ids.set(path, step.id);
        if (step.at !== path) moved(path, step.at);
      }
      if (step.kind === 'same') {
        tally.same++;
        continue;
      }
      const started = Date.now();
      try {
        const content = withMarker(step.page.body, step.hash, path);
        const template = step.page.template ? { template: step.page.template } : {};
        if (step.kind === 'create') {
          const segments = path.split('/').filter(Boolean);
          const slug = segments[segments.length - 1];
          const parentPath = segments.length > 1 ? `/${segments.slice(0, -1).join('/')}/` : null;
          const parent = parentPath === null ? 0 : ids.get(parentPath);
          if (parent === undefined) throw new Error(`its parent ${parentPath} does not exist`);
          const made = await wp.createPage({ title, slug, parent, status: 'publish', content, ...template });
          ids.set(path, made.id);
          if (made.slug !== slug) moved(path, `${parentPath ?? '/'}${made.slug}/`);
        } else {
          await wp.updatePage(step.id, { title, content, ...template });
        }
        tally[step.kind]++;
        log('P', `${step.kind} ${path} ${Date.now() - started}ms`);
      } catch (err) {
        tally.failed++;
        log('P', `FAILED ${step.kind} ${path}: ${errorText(err)}`);
        // Past its tries WordPress still asks the run to slow down: the rest waits for the next run, not a 429 each.
        if (err instanceof SlowedDown) {
          tally.left = steps.slice(i + 1).filter(s => s.kind === 'create' || s.kind === 'update').length;
          log('P', `STOPPED: WordPress answered 429 past five tries; ${tally.left} pages to create or update are left for the next run`);
          break;
        }
      }
    }
  } catch (err) {
    tally.failed++;
    log('P', `FAILED listing the pages on ${wp.host}: ${errorText(err)}`);
  }
  log(
    'P',
    `${wp.host}: ${tally.create} created, ${tally.update} updated, ${tally.same} unchanged, ${tally.conflict} conflicts, ${tally.moved} moved, ${tally.failed} failed, ` +
      `${wp.retries()} retries after a 429${tally.left ? `, ${tally.left} left for the next run` : ''}`,
  );
  return tally.failed === 0 && tally.conflict === 0 && tally.moved === 0;
}

async function main(): Promise<number> {
  const now = new Date();
  let made: { pages: Page[]; health: FeedHealth[] };
  try {
    made = await build(now);
  } catch (err) {
    log('=', `FAILED before publishing: ${errorText(err)}`);
    return 1;
  }
  const { health } = made;
  const pages = ONLY ? onlyFamily(made.pages, ONLY) : made.pages;
  if (ONLY) log('R', `--only ${ONLY}: ${pages.length} of ${made.pages.length} pages (${pages.map(p => p.path).join(' ')})`);
  const unmatched = ONLY ? ONLY.split(',').filter(x => !pages.some(p => p.path.startsWith(x))) : [];
  if (unmatched.length) {
    log('=', `FAILED: --only ${unmatched.join(',')} matches no page`);
    return 1;
  }
  const counts = { OK: 0, STALE: 0, MISSING: 0 };
  for (const h of health) counts[h.status]++;
  let ok = !(health.length > 0 && health.every(h => h.status === 'MISSING'));
  if (DRY && OUT) writeDryRun(pages, OUT);
  else ok = (await publish(pages)) && ok;
  log('=', `feeds ${counts.OK} OK, ${counts.STALE} STALE, ${counts.MISSING} MISSING; ${pages.length} pages; exit ${ok ? 0 : 1}`);
  return ok ? 0 : 1;
}

// One exit point and no process.exit(): on Windows it can abort while handles are
// still closing (exit 127, IDEAS.md:127). The health registry's 30 s timers
// (lib/health-core.ts:59-64) have fired by the time the one-at-a-time fetches end.
process.exitCode = TEST ? await runTestPage() : await main();
