export type SeriesCategory =
  | 'formula'
  | 'endurance'
  | 'gt'
  | 'motorcycle'
  | 'rally'
  | 'stock';

export interface SeriesMeta {
  slug: string;
  name: string;
  color: string;
  icsUrl: string;
  season: number;
  category: SeriesCategory;
  /** The WordPress calendar's chip label ("F1", "GTWC"); the name when absent. */
  shortName?: string;
  /** The series' place among the calendar's chips (round 2's order). */
  order?: number;
  // ⚠ Passing FULL SeriesMeta across a client-component boundary RSC-serializes
  // every field (icsUrl included) into the page's flight payload — the
  // machine-readable half of the leak the 0.256.0 /about cleanup removed.
  // Server → client series lists must cross as NavSeriesMeta (below).
  wikipediaPage?: string;
  championsPage?: string;
  seasonPage?: string;
  officialStandingsUrl?: string;
  officialSite?: string;
  /** Official governing-body regulations page (e.g. the FIA's Formula 1
   *  regulations hub). Rendered as a "Regulations" chip in the About tab's
   *  "Further reading" card. Optional — absent → no chip. Prefer a stable
   *  landing page over a rotating PDF link. */
  regulationsUrl?: string;
  /** Where to watch the series — the official global streaming product where
   *  one exists (F1 TV, MotoGP VideoPass, WRC+…), else the series' official
   *  "how to watch" page for broadcast-by-region cases. `service` is the
   *  display label ("F1 TV", "Watch on FOX"). Rendered as a "Watch on …" link
   *  on the home UP NEXT card. Optional — absent → no link (graceful). */
  watch?: { service: string; url: string };
  /** True for single-event series (one annual race, not a championship).
   *  Drives a slimmer tab set: Calendar + About + Champions only. */
  singleEvent?: boolean;
}

/** The nav-safe subset of SeriesMeta for CLIENT components (AppShell,
 *  OnboardingWizard, SettingsClient). Everything the chrome needs, none of the
 *  internals — see the warning on SeriesMeta. */
export type NavSeriesMeta = Pick<SeriesMeta, 'slug' | 'name' | 'color' | 'category'>;

export interface DriverStanding {
  position: number;
  driverName: string;
  driverCode?: string;
  team: string;
  points: number;
  wins?: number;
}

export interface ConstructorStanding {
  position: number;
  name: string;
  points: number;
  wins?: number;
}

export interface RaceResultEntry {
  position: number;
  driverName: string;
  driverCode?: string;
  team: string;
  status: string;
  time?: string;
  points: number;
  /** What the series prints instead of a number for a driver without a place: FOM's "NC" and "DQ" for Formula 2 and 3
   *  (lib/results/fom-api.ts). `position` still orders the driver, after the placed ones. */
  place?: string;
}

export interface RaceResult {
  round: number;
  raceName: string;
  date: Date;
  circuit: string;
  results: RaceResultEntry[];
}

export interface Champion {
  year: number;
  driver: string;
  /** The driver's team in their championship-winning season. A legacy " (GP2 Series)" suffix on the older Formula 2
   * rows is stripped by the catalogue's Champions reader (R18), and printed as stored by the Learn answers; the `era`
   * field carries that fact. */
  constructor?: string;
  /** The winning constructor in the same season's Constructors' Championship,
   * when distinct from `constructor`. Useful for F1, where the World
   * Drivers' Championship and World Constructors' Championship can be won
   * by different teams in the same year (e.g. 1981, 2024). */
  constructorChampion?: string;
  /** Optional secondary drivers' championship in the same season. Used by
   * GT World Challenge Europe for the Endurance Cup, which runs in parallel
   * to the Overall championship with different winners most years. */
  secondaryDriver?: string;
  secondaryTeam?: string;
  /** Display label for the secondary championship section (e.g.
   * "Endurance Cup"). Falls back to "Secondary" if not provided. */
  secondaryLabel?: string;
  points?: number;
  /** The champion's race wins this season: Grand Prix wins for Formula 1 (Sprints run from 2021) and MotoGP; for Formula 2
   * and GP2, whose weekends run a sprint race too, every race of a weekend counts, feature and sprint, as the series counts
   * them (R18). */
  wins?: number;
  /** The champion's podiums this season, counted as `wins` is: every race of a weekend for Formula 2 and GP2 (R18). */
  podiums?: number;
  /** Runner-up (P2) in the same drivers' championship, with their team (short
   * form, matching `constructor`) and points. The margin over the runner-up is
   * derived (`points - runnerUpPoints`), never stored, to keep one source of truth. */
  runnerUp?: string;
  runnerUpTeam?: string;
  runnerUpPoints?: number;
  /** The FIA's three-letter nationality code (lib/nationalities.ts names it), read from the season's entry table. */
  nationality?: string;
  /** True when the title came in the champion's first season of the series, sourced like every other field. */
  rookie?: boolean;
  /** The championship's name in that season where the series was renamed ("GP2 Series", "FIA Formula 2 Championship");
   * a file carries it on every row or on none. */
  era?: string;
  /** The pages the row's figures were read from: the official standings (an archive copy where the site is gone) and,
   * for wins, podiums and the rookie note, the season article. */
  sources?: string[];
}

export interface WikipediaSummary {
  title: string;
  extract: string;
  description?: string;
  url: string;
  fetchedAt: Date;
}

export interface NewsItem {
  title: string;
  link: string;
  pubDate: Date;
  description?: string;
}

export type SignificanceTier = 'marquee' | 'finale' | 'weighted' | 'note';

export interface SignificanceFlag {
  tier: SignificanceTier;
  note: string;
  weekend?: string;
}

export type SignificanceMap = Record<string, SignificanceFlag>;

export interface Session {
  uid: string;
  seriesSlug: string;
  title: string;
  start: Date;
  end: Date;
  location?: string;
  significance?: SignificanceFlag;
  // True when the upstream ICS entry was DTSTART;VALUE=DATE — no real hour
  // is known. UI must not display a clock time, notifications must not fire,
  // and live-now must not consider it active.
  dateOnly?: boolean;
}

export interface Series {
  meta: SeriesMeta;
  sessions: Session[];
  overview: string;
  drivers: string;
  significance: string;
  fetchedAt: Date;
  stale: boolean;
  configured: boolean;
  rounds?: SeriesRoundsFile;
}

export interface SeriesRoundEntry {
  round: number;
  startDate: string;
  endDate: string;
  name: string;
  // ISO 3166-1 alpha-2 host country. Set for rally / multi-venue rounds where no
  // single circuit matches, so SportsEvent can still emit location.address
  // (lib/json-ld.ts). Circuit-based rounds derive their country from circuits.json.
  countryCode?: string;
  // Host circuit, when the event's NAME does not identify it. Set for the 2026
  // "Bahrain Grand Prix", which runs at Sepang International Circuit in Malaysia:
  // without this, circuit resolution falls back to the round name and lands on
  // Sakhir, giving the wrong weather, map, coordinates and timezone. Must match a
  // name or alias in content/circuits.json. Consulted via venueCandidates()
  // (lib/circuits.ts), which uses it ALONE rather than as one candidate among
  // several — see the comment there for why.
  venue?: string;
  cancelled?: boolean;
  // Set when a round was rescheduled mid-season (e.g. MotoGP Qatar 2026
  // moved from April to November). Original dates preserved for UI display.
  previousStartDate?: string;
  previousEndDate?: string;
  rescheduleNote?: string;
  // The round's name on its tile in the series page's season grid, as round 2 draws it
  // ("Miami", "Bahrain · Sepang"); without it the tile shows the round's name.
  place?: string;
}

export interface CancelledRoundEntry {
  // Original round number in the pre-cancellation calendar (e.g. F1 Bahrain
  // was R4 of the original 24-round 2026 calendar before the conflict-related
  // cancellation reduced the season to 22 effective rounds).
  originalRound: number;
  name: string;
  originalStartDate: string;
  originalEndDate: string;
  reason?: string;
  // Free-form reschedule status: "under discussion", "rescheduled to 2026-09-15",
  // "no reschedule planned", etc.
  rescheduleStatus?: string;
  // Its struck-through tile's name in the series page's season grid, as SeriesRoundEntry.place.
  place?: string;
}

export interface SeriesRoundsFile {
  season: number;
  rounds: SeriesRoundEntry[];
  // Kept separate from `rounds` so canonical round numbers and URL slugs
  // for the remaining rounds stay stable when a round is cancelled mid-season.
  cancelledRounds?: CancelledRoundEntry[];
}

export interface SessionOverrideEntry {
  title: string;
  start: string;
  end: string;
  location?: string;
  significance?: SignificanceFlag;
  // Set when the DAY is known and the governing body has not published the
  // hour yet — F2's Baku and Yas Marina rounds are literally "TBC" on
  // fiaformula2.com. `start` still has to be a real instant because the whole
  // pipeline sorts and groups on it, so it carries the day at a plausible
  // hour; this flag is what stops that hour being shown as if it were a fact.
  // Renders as TBC, no notification, never counted as live: the same contract
  // `Session.dateOnly` already has for a date-only ICS entry.
  dateOnly?: boolean;
}

export interface SessionOverrideBlock {
  matchDate: string;
  matchTitle?: string;
  round?: number;
  sessions: SessionOverrideEntry[];
}

export interface SessionsOverridesFile {
  season: number;
  overrides: SessionOverrideBlock[];
}

export interface CuratedDriverEntry {
  name: string;
  code?: string;
  number?: number;
}

export interface CuratedTeamLineup {
  name: string;
  color?: string;
  drivers: CuratedDriverEntry[];
}

export interface CuratedDriversFile {
  teams: CuratedTeamLineup[];
}

/** One crew's line in a curated WRC classification. Times are display-ready
 *  strings verbatim from the primary sources (eWRC-results.com / wrc.com):
 *  the leader carries `time` (cumulative), everyone else `gap` (to the
 *  leader) and `interval` (to the car ahead). `cls` is the FIA group
 *  (RC1=Rally1, RC2=Rally2, RC3=Rally3, …). */
export interface WrcStageEntry {
  position: number;
  driverName: string;
  coDriverName?: string;
  car?: string;
  team?: string;
  cls?: string;
  time?: string;
  gap?: string;
  interval?: string;
  status?: 'DNF' | 'DNS' | 'DSQ';
}

/** One stage's curated classification. `kind` distinguishes the rally-ending
 *  overall ("final") from a running overall after an intermediate stage
 *  ("overall") or an individual stage's times ("stage"). */
export interface WrcStageClassification {
  label?: string;
  kind?: 'final' | 'overall' | 'stage';
  entries: WrcStageEntry[];
}

/** Curated per-stage WRC classifications: `rounds[round].stages[stageSlug]`,
 *  where stageSlug is "ss1".."ssN" or "shakedown" (matched from the ICS
 *  session title). Sourced offline from eWRC + wrc.com (RULE #1); the rally
 *  results feed only carries winners, so the full per-stage field is curated. */
export interface WrcStageResultsFile {
  season: number;
  rounds: Record<
    string,
    { rally?: string; stages: Record<string, WrcStageClassification> }
  >;
}

export interface DriverStandingOverride {
  driverName: string;
  position?: number;
  /** ABSOLUTE total. Only safe once a season is over — a standings table
   *  accumulates, so a hard number freezes this driver there for every
   *  remaining round. Mid-season, use `pointsDelta`. */
  points?: number;
  /** Adjustment applied to whatever upstream reports, which is what an appeal
   *  actually produces. Stays correct as the season continues, and needs no
   *  editing after each race. Positions are recomputed when any delta lands.
   *  Holds only until upstream publishes the corrected result itself: then the
   *  file goes, or the correction counts twice (B4, October 2026). */
  pointsDelta?: number;
  wins?: number;
}

export interface ConstructorStandingOverride {
  name: string;
  position?: number;
  /** ABSOLUTE total — see the warning on DriverStandingOverride.points. */
  points?: number;
  /** Adjustment applied to whatever upstream reports. See DriverStandingOverride. */
  pointsDelta?: number;
  wins?: number;
}

export interface StandingsOverridesFile {
  drivers?: DriverStandingOverride[];
  constructors?: ConstructorStandingOverride[];
}

export interface RaceResultOverride {
  driverName: string;
  position?: number;
  points?: number;
  status?: string;
  time?: string;
}

export interface ResultsOverridesFile {
  // Keyed by round number as a string.
  [round: string]: RaceResultOverride[];
}

export interface PostFrontmatter {
  title: string;
  summary: string;
  publishedAt: string;
  tags?: string[];
  heroImage?: string;
  seriesSlug?: string;
  draft?: boolean;
}

export interface Post {
  slug: string;
  frontmatter: PostFrontmatter;
  source: string;
}

export interface Weekend {
  key: string;
  label?: string;
  dateRangeLabel: string;
  sessions: Session[];
  significance?: SignificanceFlag;
  isPast: boolean;
  // Canonical championship round number. Sourced from content/series/<slug>/rounds.json
  // when curated. When absent, falls back to array index + 1.
  round: number;
  // Canonical name from rounds.json (e.g. "Canadian Grand Prix"); used when
  // no series-specific significance label is set.
  roundName?: string;
  // Set when this round was rescheduled mid-season (MotoGP Qatar 2026 moved
  // from April to November). UI renders a "Rescheduled from <date>" note.
  previousStartDate?: string;
  previousEndDate?: string;
  rescheduleNote?: string;
}
