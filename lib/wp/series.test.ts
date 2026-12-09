import { describe, it, expect, vi } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { TitleRaceFile } from '../series-content';
import { siteOf, SINGLE_EVENT_SLUGS, type ResultRound, type SeriesData, type SeriesSite } from './render';
import {
  categorySlug,
  championColour,
  clinchedLine,
  firstSentence,
  ordinal,
  pointsLeft,
  prose,
  raceWins,
  recordLists,
  seriesChampions,
  seriesFamily,
  seriesList,
  seriesOverview,
  seriesResults,
  seriesStandings,
  seriesTitleRace,
  standingsBlock,
  stillIn,
  tabs as tabStrip,
  teammates,
  teamTallies,
  titleCounts,
} from './series';
import { seasonPage, weekendPages } from './weekend';

/** Formula 1's setting as content/series/f1/meta.json writes it: every page built (O33), and its Champions page's
 *  footnote and door to Formula 2's champions (O33's PR 3). */
const F1_SITE: SeriesSite = {
  family: 'F1',
  pages: ['results', 'standings', 'champions', 'weekends'],
  champions: {
    footnote: "Points as counted at the time: until 1990 only a driver's best results counted towards the title, and races stopped early paid half points (hence Lauda's 0.5 in 1984).",
    door: { href: '/series/f2/champions/', title: 'Formula 2 champions', line: 'Since 2005, including the GP2 years.' },
  },
};
const SITES = { f1: F1_SITE };

const race = (round: number, name: string, date: string, rows: string[][]): ResultRound => ({
  round,
  name,
  date,
  sessions: [{ label: 'Race', tables: [{ title: 'Race', columns: ['Pos', 'Driver', 'Team', 'Time', 'Pts'], rows }] }],
});

const drivers = [
  ['1', 'Max Verstappen', 'Red Bull Racing', '40'],
  ['2', 'Charles Leclerc', 'Ferrari', '30'],
  ['3', 'Kimi <b>Antonelli</b>', 'Mercedes', '20'],
  ...Array.from({ length: 9 }, (_, i) => [String(i + 4), `Driver ${i + 4}`, 'Haas F1 Team', String(9 - i)]),
];

const f1: SeriesData = {
  slug: 'f1',
  name: 'Formula 1',
  season: 2026,
  sites: SITES,
  standings: [
    { title: 'Drivers', columns: ['Pos', 'Driver', 'Team', 'Pts'], rows: drivers },
    { title: 'Constructors', columns: ['Pos', 'Constructor', 'Pts'], rows: [['1', 'Red Bull Racing', '40'], ['2', 'Ferrari', '30'], ['3', 'Haas F1 Team', '9']] },
  ],
  // The feed names the race differently from rounds.json, as F1's round 16 does.
  results: [race(1, 'Singapore Grand Prix in Asia', '2026-09-27', [['1', 'Max Verstappen', 'Red Bull Racing', '1:42:00.785', '25'], ['2', 'Charles Leclerc', 'Ferrari', '+7.335', '18']])],
  calendar: [
    { start: '2026-10-23T17:30:00Z', end: '2026-10-23T18:30:00Z', dateOnly: false, event: 'United States Grand Prix', session: 'Practice 1', round: 2 },
    { start: '2026-10-25T20:00:00Z', end: '2026-10-25T22:00:00Z', dateOnly: false, event: 'United States Grand Prix', session: 'Race', round: 2 },
    { start: '2026-10-24T00:00:00Z', end: '2026-10-24T00:00:00Z', dateOnly: true, event: 'United States Grand Prix', session: 'Fan forum', round: 2 },
  ],
  rounds: [
    { round: 1, name: 'Singapore Grand Prix', startDate: '2026-09-25', endDate: '2026-09-27', venue: 'Marina Bay Street Circuit', place: 'Singapore', outline: 'marina-bay' },
    { round: 2, name: 'United States Grand Prix', startDate: '2026-10-23', endDate: '2026-10-25', venue: 'Circuit of The Americas', place: 'United States', outline: 'cota' },
    { round: 3, name: 'Mexico City Grand Prix', startDate: '2026-10-30', endDate: '2026-11-01', venue: null, outline: 'x" onmouseover="y' },
  ],
  teams: [
    { name: 'Red Bull Racing', colour: '#1E3A8A', drivers: [{ name: 'Max Verstappen', code: 'VER' }] },
    { name: 'Ferrari', colour: '#DC0000', drivers: [{ name: 'Charles Leclerc', code: 'LEC' }] },
    { name: 'Haas', colour: 'red;background:url(x)', drivers: [] },
  ],
  cancelled: [{ round: 5, name: 'Saudi Arabian Grand Prix', place: 'Saudi Arabia' }],
  about: 'Eleven teams & <two> cars each, in **2026**.\r\n\r\n## Points\r\n\r\nTwenty-five\r\nfor a win.',
};

const page = seriesOverview(f1);
const body = page.body;

describe('seriesOverview', () => {
  it('is the series address on the Wide template', () => {
    expect(page).toMatchObject({ path: '/series/f1/', title: 'Formula 1', template: 'page-wide' });
    expect(seriesFamily(f1).map(p => p.path)).toEqual(['/series/f1/', '/series/f1/results/', '/series/f1/standings/', '/series/f1/champions/']);
    // Formula 1 is drawn in round 2's design with every page built: its meta.json says so (O33).
    const meta = JSON.parse(readFileSync(path.join(process.cwd(), 'content/series/f1/meta.json'), 'utf8')) as { site?: unknown };
    expect(siteOf('f1', meta.site)).toEqual(F1_SITE);
  });

  it('carries the five tabs at their own addresses, the Calendar showing only this series, a page not yet built greyed', () => {
    const tabs = [...body.matchAll(/<a href="([^"]+)"( aria-current="page")?>(Overview|Calendar|Standings|Results|Champions)<\/a>|<span class="is-off">(Standings|Champions)<\/span>/g)].map(m =>
      m[4] ? [m[4], null, false] : [m[3], m[1], Boolean(m[2])],
    );
    expect(tabs).toEqual([
      ['Overview', '/series/f1/', true],
      ['Calendar', '/calendar/#f1', false],
      ['Standings', '/series/f1/standings/', false],
      ['Results', '/series/f1/results/', false],
      ['Champions', '/series/f1/champions/', false],
    ]);
    expect(tabStrip({ ...f1, slug: 'f2', name: 'Formula 2' }, 'overview')).toContain('<span class="is-off">Standings</span><span class="is-off">Results</span><span class="is-off">Champions</span>');
  });

  it('draws the band: the season in a line, a bar of the rounds, the round to come named by the script', () => {
    expect(body).toContain('<h1>Formula 1</h1><p>2026 season · 3 rounds · 1 run · <span class="pd-wk" data-from="2026-10-23" data-to="2026-10-25" data-on="round 2 this weekend">next: round 2</span></p>');
    expect(body).toContain('<span class="pd-sr-bar" aria-hidden="true"><i class="is-done"></i><i class="is-now"></i><i></i></span>');
    expect(body).toContain('<button type="button" class="pd-sr-follow" data-pd-follow="f1" hidden>Follow</button><a class="pd-sr-emails" href="/subscribe/">Session emails</a>');
  });

  it('gives the round to come its timed sessions for the script, and the race in UTC', () => {
    expect(body).toContain('data-pd-ses="Practice%201|2026-10-23T17:30:00Z|2026-10-23T18:30:00Z;Race|2026-10-25T20:00:00Z|2026-10-25T22:00:00Z"');
    // A name holding the list's separators reaches the script whole (other series' feeds have them).
    const odd = seriesOverview({ ...f1, calendar: [{ ...f1.calendar![0], session: 'F3 | Sakhir; Race 1' }] }).body;
    expect(odd).toContain('data-pd-ses="F3%20%7C%20Sakhir%3B%20Race%201|2026-10-23T17:30:00Z|2026-10-23T18:30:00Z"');
    expect(body).toContain('<span class="pd-pill pd-pill-live" hidden>● Live</span><span>Round 2 · <span class="pd-wk" data-from="2026-10-23" data-to="2026-10-25" data-on="this weekend">next</span></span>');
    expect(body).toContain('<h2><a href="/series/f1/2026/round-2/">United States Grand Prix</a></h2><p class="pd-mut">Circuit of The Americas · 23–25 Oct</p>');
    expect(body).toContain('<span class="pd-sr-race">Race <span class="pd-t" data-utc="2026-10-25T20:00:00Z" data-f="wt">Sun 20:00 UTC</span></span>');
  });

  it("names the last race as rounds.json does, opening its weekend page, with its winner's team colour and margin", () => {
    expect(body).toContain('<p class="pd-sr-lab">Last race · Round 1</p><h2><a href="/series/f1/2026/round-1/">Singapore Grand Prix</a></h2><p class="pd-mut">Marina Bay Street Circuit · 27 Sep</p>');
    expect(body).toContain('<span class="pd-sr-win" style="--t:#1E3A8A"><b>Max Verstappen</b></span> <span class="pd-mut">Red Bull Racing · won by 7.335 s</span>');
    expect(body).toContain('<i class="pd-ol pd-ol-marina-bay pd-ol-big" aria-hidden="true"></i>');
  });

  it('tiles the season, each round opening its weekend page; without them, a finished round its Results line and a round to come its month on the Calendar', () => {
    expect(body).toContain('<a class="pd-sr-tile" href="/series/f1/2026/round-1/"><small>R1</small><b>Singapore</b><i class="pd-ol pd-ol-marina-bay" aria-hidden="true"></i><span class="pd-sr-win" style="--t:#1E3A8A"><b>VER</b>27 Sep</span></a>');
    expect(body).toContain('<a class="pd-sr-tile is-now" href="/series/f1/2026/round-2/"><small>R2</small><b>United States</b>');
    expect(body).toContain('data-on="This weekend · 23–25 Oct">Next · 23–25 Oct</span>');
    expect(body).toContain('<a class="pd-sr-tile is-ahead" href="/series/f1/2026/round-3/"><small>R3</small><b>Mexico City Grand Prix</b><span class="pd-sr-when">30 Oct–1 Nov</span></a>');
    expect(body).toContain('<span class="pd-sr-tile is-off"><small>—</small><b><s>Saudi Arabia</s></b><span class="pd-sr-when">Cancelled · was round 5</span></span>');
    // A weekend page needs the season in its address.
    const unseasoned = seriesOverview({ ...f1, season: undefined }).body;
    expect(unseasoned).toContain('<a class="pd-sr-tile" href="/series/f1/results/#r1"><small>R1</small>');
    expect(unseasoned).toContain('<a class="pd-sr-tile is-now" href="/calendar/2026-10/#f1"><small>R2</small>');
    expect(unseasoned).toContain('<a class="pd-sr-tile is-ahead" href="/calendar/2026-10/#f1"><small>R3</small>');
    expect(unseasoned).not.toContain('round-1/');
  });

  it("opens the season's page beside the full calendar, where the weekends have pages (the operator, 17 Nov)", () => {
    expect(body).toContain('<div class="pd-sh"><h2>Season</h2><p class="pd-sh-links"><a href="/series/f1/2026/">The 2026 season →</a><a href="/calendar/#f1">Full calendar →</a></p></div>');
    // The season's page needs the season in its address.
    const unseasoned = seriesOverview({ ...f1, season: undefined }).body;
    expect(unseasoned).toContain('<div class="pd-sh"><h2>Season</h2><p><a href="/calendar/#f1">Full calendar →</a></p></div>');
    expect(unseasoned).not.toContain('season →');
  });

  it('names the season as the series does where its family says so, and by its year otherwise', () => {
    expect(seriesOverview({ ...f1, seasonLabel: 'Season 12 · 2025–26' }).body).toContain('<h1>Formula 1</h1><p>Season 12 · 2025–26 · 3 rounds · 1 run · ');
    expect(seriesOverview({ ...f1, seasonLabel: 'A <b>season</b>' }).body).toContain('<p>A &lt;b&gt;season&lt;/b&gt; · 3 rounds · 1 run · ');
    expect(body).toContain('<h1>Formula 1</h1><p>2026 season · 3 rounds · 1 run · ');
  });

  it('shows the top ten drivers with bars against the leader and race wins, and every constructor', () => {
    // The count opens the Standings page (O16).
    expect(body).toContain('<h2>Drivers</h2><p><a href="/series/f1/standings/">All 12 →</a></p>');
    expect(body.match(/<li><span class="pd-p">/g)).toHaveLength(10 + 3);
    expect(body).toContain('<li><span class="pd-p">2</span><span class="pd-d"><b>Charles Leclerc</b> <small>Ferrari</small><i class="pd-sr-pts"><i style="width:75.0%;--t:#DC0000"></i></i></span><span class="pd-pt">30</span><span class="pd-w">0 wins</span></li>');
    expect(body).toContain('<b>Red Bull Racing</b><i class="pd-sr-pts"><i style="width:100.0%;--t:#1E3A8A"></i></i></span><span class="pd-pt">40</span><span class="pd-w">1</span>');
  });

  it('keeps feed and content text as text, a bad colour out of the style and a bad outline key out of the class', () => {
    expect(body).toContain('<b>Kimi &lt;b&gt;Antonelli&lt;/b&gt;</b>');
    expect(body).not.toContain('<b>Antonelli</b>');
    expect(body).toContain('<b>Haas</b><i class="pd-sr-pts"><i style="width:22.5%;--t:#9aa3b2"></i></i>');
    expect(body).not.toContain('onmouseover');
    expect(body).not.toContain('url(x)');
  });

  it("asks the theme for the series' newest posts and sets About from overview.md", () => {
    expect(body).toContain('<!-- wp:shortcode -->\n[pd_series_posts category="formula-1" title="Formula 1" series="f1"]\n<!-- /wp:shortcode -->');
    expect(body).toContain('<h2>About Formula 1</h2></div><div class="pd-sr-prose"><p>Eleven teams &amp; &lt;two&gt; cars each, in <b>2026</b>.</p><h3>Points</h3><p>Twenty-five for a win.</p></div>');
  });

  it('writes the same page whatever the hour', () => {
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date('2026-10-23T03:00:00Z'));
      const early = seriesOverview(f1).body;
      vi.setSystemTime(new Date('2026-10-25T21:30:00Z'));
      expect(seriesOverview(f1).body).toBe(early);
      expect(early).toBe(body);
    } finally {
      vi.useRealTimers();
    }
  });

  it("never counts a sprint as the round's race: a sprint weekend's Saturday has no winner yet", () => {
    const sprint = { label: 'Sprint', tables: [{ title: 'Sprint', columns: ['Pos', 'Driver', 'Team', 'Time', 'Pts'], rows: [['1', 'Charles Leclerc', 'Ferrari', '30:01.000', '8']] }] };
    const saturday = seriesOverview({ ...f1, results: [...f1.results!, { round: 2, name: 'United States Grand Prix', date: '2026-10-24', sessions: [sprint] }] }).body;
    expect(saturday).toContain('<p>2026 season · 3 rounds · 1 run · ');
    expect(saturday).toContain('<p class="pd-sr-lab">Last race · Round 1</p>');
    expect(saturday).toContain('<a class="pd-sr-tile is-now" href="/series/f1/2026/round-2/"><small>R2</small>');
    expect(saturday).toContain('<small>Ferrari</small><i class="pd-sr-pts"><i style="width:75.0%;--t:#DC0000"></i></i></span><span class="pd-pt">30</span><span class="pd-w">0 wins</span>');
  });

  it('leaves out what the data does not hold', () => {
    const bare: SeriesData = { slug: 'f1', name: 'Formula 1', standings: null, results: null, calendar: null };
    const b = seriesOverview(bare).body;
    expect(b).toContain('<p>0 rounds · 0 run</p>');
    expect(b).not.toContain('pd-sr-cards');
    expect(b).not.toContain('pd-sr-grid');
    expect(b).not.toContain('About Formula 1');
  });
});

describe('seriesResults', () => {
  const rows = (n: number, first: string[][] = []) => [...first, ...Array.from({ length: n - first.length }, (_, i) => [String(first.length + i + 1), `Driver ${first.length + i + 1}`, 'Ferrari', '+1 lap', '0'])];
  const ses = (label: string, columns: string[], body: string[][]) => ({ label, tables: [{ title: label, columns, rows: body }] });
  const at = (round: number, session: string, start: string) => ({ start, end: new Date(Date.parse(start) + 3_600_000).toISOString(), dateOnly: false, event: 'E', session, round });
  const fr: SeriesData = {
    ...f1,
    results: [
      {
        round: 1,
        name: 'Singapore Grand Prix in Asia',
        date: '2026-09-27',
        sessions: [
          ses('Sprint', ['Pos', 'Driver', 'Team', 'Time', 'Pts'], rows(8, [['1', 'Max Verstappen', 'Red Bull Racing', '39:48.162', '8']])),
          ses('Race', ['Pos', 'Driver', 'Team', 'Time', 'Pts'], rows(12, [['1', 'Max Verstappen', 'Red Bull Racing', '1:42:00.785', '25'], ['2', 'Kimi <b>Antonelli</b>', 'Haas F1 Team', '+7.335', '18']])),
        ],
        others: [
          ses('Practice 1', ['Pos', 'Driver', 'Team', 'Time', 'Gap', 'Laps'], [['1', 'Charles Leclerc', 'Ferrari', '1:31.002', '', '24']]),
          ses('Sprint Qualifying', ['Pos', 'Driver', 'Team', 'SQ1', 'SQ2', 'SQ3'], [['1', 'Max Verstappen', 'Red Bull Racing', '1:31.1', '1:30.9', '1:30.5']]),
          ses('Qualifying', ['Pos', 'Driver', 'Team', 'Q1', 'Q2', 'Q3'], [['1', 'Max Verstappen', 'Red Bull Racing', '1:30.4', '1:30.1', '1:29.8']]),
        ],
      },
      { round: 2, name: 'United States Grand Prix', date: '2026-10-25', sessions: [], others: [ses('Practice 1', ['Pos', 'Driver', 'Team', 'Time', 'Gap', 'Laps'], [['1', 'Max Verstappen', 'Red Bull Racing', '1:34.1', '', '22']])] },
    ],
    calendar: [
      at(1, 'Practice 1', '2026-09-25T09:30:00Z'),
      at(1, 'Sprint Qualifying', '2026-09-25T13:30:00Z'),
      at(1, 'Sprint', '2026-09-26T09:00:00Z'),
      at(1, 'Qualifying', '2026-09-26T13:00:00Z'),
      at(1, 'Race', '2026-09-27T12:00:00Z'),
      at(2, 'Practice 1', '2026-10-23T17:30:00Z'),
      at(2, 'Practice 2', '2026-10-23T21:00:00Z'),
      at(2, 'Practice 3', '2026-10-24T17:30:00Z'),
      at(2, 'Qualifying', '2026-10-24T21:00:00Z'),
      at(2, 'Race', '2026-10-25T20:00:00Z'),
    ],
  };
  const page = seriesResults(fr);
  const b = page.body;
  const fold = (n: number, of = b) => {
    const from = of.indexOf(`<details class="pd-rs-row" id="r${n}"`);
    return of.slice(from, of.indexOf('</div></details>', from) + 16);
  };
  const later = seriesResults({ ...fr, results: [...fr.results!, race(3, 'Mexico City Grand Prix', '2026-11-01', [['1', 'Charles Leclerc', 'Ferrari', '1:40:00.000', '25']])] }).body;
  const opened = (of: string) => [...of.matchAll(/<details class="pd-rs-row" id="(r\d+)" style="--t:#[0-9A-Fa-f]{6}"( open)?>/g)].map(m => [m[1], Boolean(m[2])]);

  it('is the Results address on the Wide template, its tab current', () => {
    expect(page).toMatchObject({ path: '/series/f1/results/', title: 'Formula 1 results', template: 'page-wide' });
    expect(b).toContain('<a href="/series/f1/results/" aria-current="page">Results</a>');
    // The season's door beside the line, its weekends having pages ("R1 · In the head", the operator, 17 Nov).
    expect(b).toContain('<div class="pd-sh"><h2>Results</h2><p class="pd-sh-links"><span>2026 · 1 of 3 rounds run · the latest first</span><a href="/series/f1/2026/">The 2026 season →</a></p></div>');
  });

  it('rows a round that has raced in its winner’s colour, the latest first and open, each with its id for a link', () => {
    // Round 2 has run its first practice only: it joins the list with its race.
    expect(opened(b)).toEqual([['r1', true]]);
    expect(opened(later)).toEqual([
      ['r3', true],
      ['r1', false],
    ]);
    expect(later).toContain('<details class="pd-rs-row" id="r3" style="--t:#DC0000" open>');
  });

  it("lines a round up as rounds.json names it, with its place and dates, its format, its winner in the team's colour and its weekend page", () => {
    expect(fold(1)).toContain(
      '<summary><span class="pd-rs-n">1</span><span class="pd-rs-name"><b>Singapore Grand Prix</b><small>Singapore · 25–27 Sep · <em>Sprint</em></small></span>' +
        '<span class="pd-rs-win"><i class="pd-tc" style="--t:#1E3A8A"></i><b>Max Verstappen</b><small>Red Bull Racing · won the sprint too</small></span><a class="pd-rs-go" href="/series/f1/2026/round-1/">See weekend →</a></summary>',
    );
    expect(fold(3, later)).toContain('<span class="pd-rs-name"><b>Mexico City Grand Prix</b><small>30 Oct–1 Nov</small></span><span class="pd-rs-win"><i class="pd-tc" style="--t:#DC0000"></i><b>Charles Leclerc</b><small>Ferrari</small></span>');
    // A sprint won by another driver is named beside the race's winner.
    const lost = seriesResults({ ...fr, results: [{ ...fr.results![0], sessions: [ses('Sprint', ['Pos', 'Driver', 'Team', 'Time', 'Pts'], [['1', 'Charles Leclerc', 'Ferrari', '39:48.162', '8']]), fr.results![0].sessions[1]] }] }).body;
    expect(lost).toContain('<small>Red Bull Racing · sprint: Charles Leclerc</small>');
  });

  it("opens a round on its points, a sprint weekend's sprint, race and total for every scorer, the full order on the weekend page", () => {
    expect(fold(1)).toContain(
      '<table class="pd-wk-tbl pd-wk-pts"><thead><tr><th class="d">Driver</th><th class="tm">Team</th><th class="n" title="Sprint">S</th><th class="n" title="Race">R</th><th class="n tot">Total</th></tr></thead>',
    );
    expect(fold(1)).toContain('<tr><td class="d"><i class="pd-tc" style="--t:#1E3A8A"></i><b>VER</b><span>Max Verstappen</span></td><td class="tm">Red Bull Racing</td><td class="n">8</td><td class="n">25</td><td class="n tot">33</td></tr>');
    expect(fold(1).match(/<tr>/g)).toHaveLength(1 + 2);
    expect(fold(1)).toContain("<p class=\"pd-wk-note\">Every driver who scored this weekend (2), by the weekend's total; equal totals by the race result.</p>");
    expect(fold(1)).toContain('<a class="pd-rs-all" href="/series/f1/2026/round-1/">All 12 and every session on the weekend page →</a>');
    // A standard weekend: the race's scorers by their places.
    expect(fold(3, later)).toContain(
      '<thead><tr><th class="p">Pos</th><th class="d">Driver</th><th class="tm">Team</th><th class="n tot">Pts</th></tr></thead><tbody><tr><td class="p">1</td><td class="d"><i class="pd-tc" style="--t:#DC0000"></i><b>LEC</b><span>Charles Leclerc</span></td><td class="tm">Ferrari</td><td class="n tot">25</td></tr></tbody></table><p class="pd-wk-note">The driver who scored.</p>',
    );
    // Every session's times are the weekend pages' to show.
    expect(b).not.toContain('1:42:00.785');
    expect(b).not.toContain('39:48.162');
    expect(b).not.toContain('1:29.8');
    expect(seriesFamily(fr).map(p => p.path)).toEqual(['/series/f1/', '/series/f1/results/', '/series/f1/standings/', '/series/f1/champions/']);
  });

  it('keeps feed text as text and a bad colour out of the style', () => {
    expect(b).toContain('<span>Kimi &lt;b&gt;Antonelli&lt;/b&gt;</span></td><td class="tm">Haas</td><td class="n">–</td><td class="n">18</td><td class="n tot">18</td>');
    expect(b).not.toContain('<b>Antonelli</b>');
    expect(b).toContain('<i class="pd-tc" style="--t:#9aa3b2"></i><b>&lt;B&gt;</b><span>Kimi');
    expect(b).not.toContain('url(x)');
  });

  it('writes the same page whatever the hour, and a line when the season has no results', () => {
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date('2026-10-23T18:00:00Z'));
      expect(seriesResults(fr).body).toBe(b);
      vi.setSystemTime(new Date('2026-12-07T09:00:00Z'));
      expect(seriesResults(fr).body).toBe(b);
    } finally {
      vi.useRealTimers();
    }
    expect(seriesResults({ ...fr, results: null }).body).toContain('<p class="pd-mut">No results yet this season.</p>');
  });
});

describe('seriesStandings', () => {
  const R = ['Pos', 'Driver', 'Team', 'Time', 'Pts'];
  const ses = (label: string, rows: string[][]) => ({ label, tables: [{ title: label, columns: R, rows }] });
  const at = (round: number, session: string, start: string) => ({ start, end: new Date(Date.parse(start) + 3_600_000).toISOString(), dateOnly: false, event: 'E', session, round });
  // Round 1 a sprint weekend; in round 2 Lawson drives Hadjar's Red Bull and Tsunoda his Racing Bull; round 3, ahead, is
  // Las Vegas, whose race starts on Saturday night at the track and on Sunday in UTC.
  const sd: SeriesData = {
    slug: 'f1',
    name: 'Formula 1',
    season: 2026,
    sites: SITES,
    standings: [
      {
        title: 'Drivers',
        columns: ['Pos', 'Driver', 'Team', 'Pts'],
        rows: [
          ['1', 'Max Verstappen', 'Red Bull Racing', '51'],
          ['2', 'Charles Leclerc', 'Ferrari', '44'],
          ['3', 'Lewis Hamilton', 'Ferrari', '35'],
          ['4', 'Liam Lawson', 'Racing Bulls', '32'],
          ['5', 'Arvid Lindblad', 'Racing Bulls', '19'],
          ['6', 'Isack Hadjar', 'Red Bull Racing', '18'],
          ['7', 'Yuki Tsunoda', 'Racing Bulls', '10'],
          ['8', 'Kimi <b>Antonelli</b>', 'Mercedes', '0'],
        ],
      },
      { title: 'Constructors', columns: ['Pos', 'Constructor', 'Pts'], rows: [['1', 'Red Bull Racing', '87'], ['2', 'Ferrari', '79'], ['3', 'Racing Bulls', '43'], ['4', 'Mercedes', '0']] },
    ],
    results: [
      {
        round: 1,
        name: 'Chinese GP',
        date: '2026-03-15',
        sessions: [
          ses('Sprint', [['1', 'Max Verstappen', 'Red Bull Racing', '30:00.000', '8'], ['2', 'Charles Leclerc', 'Ferrari', '+1.0', '7'], ['3', 'Isack Hadjar', 'Red Bull Racing', '+2.0', '6'], ['4', 'Lewis Hamilton', 'Ferrari', '+3.0', '5'], ['5', 'Liam Lawson', 'Racing Bulls', '+4.0', '4'], ['6', 'Arvid Lindblad', 'Racing Bulls', '+5.0', '3']]),
          ses('Race', [['1', 'Charles Leclerc', 'Ferrari', '1:30:00.000', '25'], ['2', 'Max Verstappen', 'Red Bull Racing', '+1.0', '18'], ['3', 'Lewis Hamilton', 'Ferrari', '+2.0', '15'], ['4', 'Isack Hadjar', 'Red Bull Racing', '+3.0', '12'], ['5', 'Liam Lawson', 'Racing Bulls', '+4.0', '10'], ['6', 'Arvid Lindblad', 'Racing Bulls', '+5.0', '8']]),
        ],
      },
      {
        round: 2,
        name: 'Japanese GP',
        date: '2026-03-29',
        sessions: [ses('Race', [['1', 'Max Verstappen', 'Red Bull Racing', '1:30:00.000', '25'], ['2', 'Liam Lawson', 'Red Bull Racing', '+1.0', '18'], ['3', 'Lewis Hamilton', 'Ferrari', '+2.0', '15'], ['4', 'Charles Leclerc', 'Ferrari', '+3.0', '12'], ['5', 'Yuki Tsunoda', 'Racing Bulls', '+4.0', '10'], ['6', 'Arvid Lindblad', 'Racing Bulls', '+5.0', '8']])],
      },
    ],
    calendar: [at(1, 'Sprint', '2026-03-14T03:00:00Z'), at(1, 'Race', '2026-03-15T07:00:00Z'), at(2, 'Race', '2026-03-29T05:00:00Z'), at(3, 'Race', '2026-11-22T04:00:00Z')],
    rounds: [
      { round: 1, name: 'Chinese Grand Prix', startDate: '2026-03-13', endDate: '2026-03-15', venue: null, tz: 'Asia/Shanghai' },
      { round: 2, name: 'Japanese Grand Prix', startDate: '2026-03-27', endDate: '2026-03-29', venue: null, tz: 'Asia/Tokyo' },
      { round: 3, name: 'Las Vegas Grand Prix', startDate: '2026-11-19', endDate: '2026-11-21', venue: null, tz: 'America/Los_Angeles' },
    ],
    teams: [
      { name: 'Red Bull Racing', colour: '#1E3A8A', drivers: [{ name: 'Max Verstappen' }, { name: 'Isack Hadjar' }] },
      { name: 'Ferrari', colour: '#DC0000', drivers: [{ name: 'Charles Leclerc' }, { name: 'Lewis Hamilton' }] },
      // The stand-in is listed after the team's two seats, as drivers.json lists Tsunoda for his car number.
      { name: 'Racing Bulls', colour: '#6692FF', drivers: [{ name: 'Liam Lawson' }, { name: 'Arvid Lindblad' }, { name: 'Yuki Tsunoda' }] },
      { name: 'Mercedes', colour: 'red;background:url(x)', drivers: [] },
    ],
    standingsNotes: [
      {
        round: 1,
        decided: '2026-04-02',
        note: 'the stewards <i>reviewed</i> the start',
        drivers: { 'Arvid Lindblad': 2, 'Charles Leclerc': -2 },
        sources: ['https://www.fia.com/x?a=1&b=2', 'javascript:alert(1)', 'http://insecure.example/'],
      },
    ],
  };
  const page = seriesStandings(sd);
  const b = page.body;
  const between = (from: string, to: string, of = b) => of.slice(of.indexOf(from), of.indexOf(to, of.indexOf(from)) + to.length);

  it('is the Standings address on the Wide template, its tab current', () => {
    expect(page).toMatchObject({ path: '/series/f1/standings/', title: 'Formula 1 standings', template: 'page-wide' });
    expect(b).toContain('<a href="/series/f1/standings/" aria-current="page">Standings</a>');
  });

  it('counts the points left on the 2026 scales: a Grand Prix to run, a sprint ahead, a sprint already run', () => {
    expect(pointsLeft(sd)).toEqual({ races: 1, sprints: 0, sprintsRun: 1, driver: 25, team: 43 });
    const sprintAhead: SeriesData = { ...sd, calendar: [...sd.calendar!, at(3, 'Sprint', '2026-11-21T22:00:00Z')] };
    expect(pointsLeft(sprintAhead)).toEqual({ races: 1, sprints: 1, sprintsRun: 1, driver: 33, team: 58 });
    const saturday: SeriesData = { ...sprintAhead, results: [...sd.results!, { round: 3, name: 'Las Vegas GP', date: null, sessions: [ses('Sprint', [['1', 'Charles Leclerc', 'Ferrari', '30:00.000', '8']])] }] };
    expect(pointsLeft(saturday)).toEqual({ races: 1, sprints: 0, sprintsRun: 2, driver: 25, team: 43 });
    expect(pointsLeft({ ...sd, rounds: sd.rounds!.slice(0, 2) })).toEqual({ races: 0, sprints: 0, sprintsRun: 1, driver: 0, team: 0 });
    // A round whose race is stored has run its sprint, though the sprint's result never arrived.
    const noSprint: SeriesData = { ...sd, results: [{ ...sd.results![0], sessions: [sd.results![0].sessions[1]] }, sd.results![1]] };
    expect(pointsLeft(noSprint)).toEqual({ races: 1, sprints: 0, sprintsRun: 1, driver: 25, team: 43 });
  });

  it('writes the page as of what the table counts when the standings lag the results by a session', () => {
    const table = (rows: string[][]): SeriesData => ({ ...sd, standings: [{ title: 'Drivers', columns: ['Pos', 'Driver', 'Team', 'Pts'], rows }, sd.standings![1]] });
    // The table after round 1 (121 points awarded), the results already holding round 2.
    const afterRound1 = seriesStandings(
      table([['1', 'Charles Leclerc', 'Ferrari', '32'], ['2', 'Max Verstappen', 'Red Bull Racing', '26'], ['3', 'Lewis Hamilton', 'Ferrari', '20'], ['4', 'Isack Hadjar', 'Red Bull Racing', '18'], ['5', 'Liam Lawson', 'Racing Bulls', '14'], ['6', 'Arvid Lindblad', 'Racing Bulls', '11']]),
    ).body;
    expect(afterRound1).toContain('<h2 class="pd-st-h">Standings after round 1</h2><p>Chinese Grand Prix, 15 March<span class="pd-st-next"> · next update after Sunday\'s Japanese Grand Prix</span></p>');
    expect(afterRound1).toContain('<p>50 points left: two Grands Prix at 25, the sprints all run.');
    // The band counts every stored result, as on the series' other pages.
    expect(afterRound1).toContain('<p>2026 season · 3 rounds · 2 run · ');
    // The table after round 1's sprint alone (33 points).
    const afterSprint = seriesStandings(
      table([['1', 'Max Verstappen', 'Red Bull Racing', '8'], ['2', 'Charles Leclerc', 'Ferrari', '7'], ['3', 'Isack Hadjar', 'Red Bull Racing', '6'], ['4', 'Lewis Hamilton', 'Ferrari', '5'], ['5', 'Liam Lawson', 'Racing Bulls', '4'], ['6', 'Arvid Lindblad', 'Racing Bulls', '3']]),
    ).body;
    expect(afterSprint).toContain('<h2 class="pd-st-h">Standings after the round 1 sprint</h2><p>Chinese Grand Prix sprint, 14 March<span class="pd-st-next"> · next update after Sunday\'s Chinese Grand Prix</span></p>');
    expect(afterSprint).toContain('<p>75 points left: three Grands Prix at 25, the sprints all run.');
    // A table matching no point in the running order (a deduction outside any race) is read as of every result.
    expect(seriesStandings(table([['1', 'Max Verstappen', 'Red Bull Racing', '40']])).body).toContain('<h2 class="pd-st-h">Standings after round 2</h2>');
  });

  it('keeps in it everyone who can still draw level with the leader on points', () => {
    const rows = [{ pts: 51 }, { pts: 44 }, { pts: 26 }, { pts: 25 }];
    expect(stillIn(rows, 25)).toBe(3);
    expect(stillIn(rows, 26)).toBe(4);
    expect(stillIn(rows, 0)).toBe(1);
    expect(stillIn([], 25)).toBe(0);
    // Level at the cut: both are in.
    expect(stillIn([{ pts: 50 }, { pts: 25 }, { pts: 25 }, { pts: 24 }], 25)).toBe(3);
  });

  it("heads the page with the round, its race and day, and the next points in the track's own weekday", () => {
    expect(b).toContain(
      '<div class="pd-st-head"><div><h2 class="pd-st-h">Standings after round 2</h2><p>Japanese Grand Prix, 29 March<span class="pd-st-next"> · next update after Saturday\'s Las Vegas Grand Prix</span></p></div>',
    );
    const sprintAhead = seriesStandings({ ...sd, calendar: [...sd.calendar!, at(3, 'Sprint', '2026-11-21T22:00:00Z')] }).body;
    expect(sprintAhead).toContain('<span class="pd-st-next"> · next update after Saturday\'s Las Vegas Grand Prix sprint</span>');
    // Saturday: the sprint's 8 points in the results and in the table.
    const counted = { ...sd.standings![0], rows: [['1', 'Charles Leclerc', 'Ferrari', '52'], ['2', 'Max Verstappen', 'Red Bull Racing', '51'], ...sd.standings![0].rows.slice(2)] };
    const saturday = seriesStandings({
      ...sd,
      standings: [counted, sd.standings![1]],
      calendar: [...sd.calendar!, at(3, 'Sprint', '2026-11-21T22:00:00Z')],
      results: [...sd.results!, { round: 3, name: 'Las Vegas GP', date: null, sessions: [ses('Sprint', [['1', 'Charles Leclerc', 'Ferrari', '30:00.000', '8']])] }],
    }).body;
    expect(saturday).toContain('<h2 class="pd-st-h">Standings after the round 3 sprint</h2><p>Las Vegas Grand Prix sprint, 21 November<span class="pd-st-next"> · next update after Saturday\'s Las Vegas Grand Prix</span></p>');
    // The season over: no next update.
    expect(seriesStandings({ ...sd, rounds: sd.rounds!.slice(0, 2) }).body).toContain('<p>Japanese Grand Prix, 29 March</p>');
    // A zone that is not one reads the weekday in UTC (Las Vegas's Saturday night is Sunday there), and an untimed race none.
    expect(seriesStandings({ ...sd, rounds: [...sd.rounds!.slice(0, 2), { ...sd.rounds![2], tz: 'Not/AZone' }] }).body).toContain("next update after Sunday's Las Vegas Grand Prix");
    expect(seriesStandings({ ...sd, calendar: sd.calendar!.slice(0, 3) }).body).toContain('<p>Japanese Grand Prix, 29 March</p>');
  });

  it('names no one in or out without the season’s rounds, and no second team for a table without teams', () => {
    const noRounds = seriesStandings({ ...sd, rounds: [] }).body;
    expect(noRounds).not.toContain('pd-st-who');
    expect(noRounds).not.toContain('class="cut"');
    expect(noRounds).not.toContain('The dashed line');
    const teamless = seriesStandings({ ...sd, standings: [{ title: 'Drivers', columns: ['Pos', 'Driver', 'Pts'], rows: sd.standings![0].rows.map(r => [r[0], r[1], r[3]]) }, sd.standings![1]] }).body;
    expect(teamless).not.toContain(' include ');
  });

  it('carries the switch, hidden until the script shows it, and none without a constructors table', () => {
    expect(b).toContain(
      '<div class="pd-st-seg" role="group" aria-label="Show" hidden><button type="button" data-pd-st="drivers">Drivers</button><button type="button" data-pd-st="constructors">Constructors</button><button type="button" class="both" data-pd-st="both">Both</button></div>',
    );
    expect(b).toContain('<section class="pd-sr-sec pd-stp"><div class="pd-st-head">');
    expect(seriesStandings({ ...sd, standings: [sd.standings![0]] }).body).not.toContain('pd-st-seg');
  });

  it('lists every driver with the team colour, both names, a bar against the leader, the gap and race wins, the leader tinted and the cut under the last one in', () => {
    const rows = [...b.matchAll(/<li( class="[a-z ]+")? style="--t:[^"]+"><span class="p">/g)].map(m => m[1] ?? '');
    expect(rows).toEqual([' class="lead"', '', '', ' class="cut"', '', '', '', '', ' class="lead"', '', '', '']);
    expect(b).toContain(
      '<li class="lead" style="--t:#1E3A8A"><span class="p">1</span><i class="tb"></i><span class="d"><b><span class="fn">Max Verstappen</span><span class="sn">M. Verstappen</span></b><small>Red Bull Racing</small></span><i class="bar"><i style="width:100.0%"></i></i><span class="pt">51</span><span class="g">—</span><span class="w">1</span></li>',
    );
    expect(b).toContain(
      '<li style="--t:#DC0000"><span class="p">2</span><i class="tb"></i><span class="d"><b><span class="fn">Charles Leclerc</span><span class="sn">C. Leclerc</span><sup>−2</sup></b><small>Ferrari</small></span><i class="bar"><i style="width:86.3%"></i></i><span class="pt">44</span><span class="g">−7</span><span class="w">1</span></li>',
    );
    expect(b).toContain('<span class="fn">Arvid Lindblad</span><span class="sn">A. Lindblad</span><sup>+2</sup></b>');
    // A driver with no race win shows none, and feed text stays text, a bad colour out of the style.
    expect(b).toContain('<span class="pt">0</span><span class="g">−51</span><span class="w"></span></li>');
    expect(b).toContain('<span class="fn">Kimi &lt;b&gt;Antonelli&lt;/b&gt;</span><span class="sn">K. &lt;b&gt;Antonelli&lt;/b&gt;</span>');
    expect(b).toContain('<li style="--t:#9aa3b2"><span class="p">8</span>');
    expect(b).not.toContain('url(x)');
  });

  it('writes under the drivers the ruling with its https sources, the dashed line, and a total scored for two teams', () => {
    expect(b).toContain(
      '<p class="pd-st-foot">Small numbers next to a name: points changed when the stewards &lt;i&gt;reviewed&lt;/i&gt; the start on 2 April (<a href="https://www.fia.com/x?a=1&amp;b=2">fia.com</a>). ' +
        "The dashed line marks the last driver who can still mathematically win. Lawson's 32 include 18 for Red Bull Racing, in round 2.</p>",
    );
    expect(b).not.toContain('javascript:');
    expect(b).not.toContain('insecure.example');
    // Without rulings, a cut or a driver of two teams, no line at all.
    const plainSeason = seriesStandings({ ...sd, standingsNotes: [], rounds: [...sd.rounds!, { round: 4, name: 'Qatar Grand Prix', startDate: '2026-11-27', endDate: '2026-11-29', venue: null }], results: [sd.results![0]] }).body;
    expect(plainSeason).not.toContain('pd-st-foot');
  });

  it('names who can still win it: the leader, those in with the share of the points left they need, and the first one out', () => {
    expect(between('<section class="pd-st-who">', '</section>')).toBe(
      '<section class="pd-st-who"><h3>Who can still win it</h3><p>25 points left: one Grand Prix at 25, the sprints all run. A bar is how much of that a driver needs just to draw level.</p><ol>' +
        '<li class="ld" style="--t:#1E3A8A"><b>Verstappen</b><span class="lab">Leader</span><span class="v">51</span></li>' +
        '<li style="--t:#DC0000"><b>Leclerc</b><i class="wb"><i style="width:28.0%"></i></i><span class="v">−7</span></li>' +
        '<li style="--t:#DC0000"><b>Hamilton</b><i class="wb"><i style="width:64.0%"></i></i><span class="v">−16</span></li>' +
        '<li style="--t:#6692FF"><b>Lawson</b><i class="wb"><i style="width:76.0%"></i></i><span class="v">−19</span></li>' +
        '<li class="out" style="--t:#6692FF"><b>Lindblad</b><i class="wb"><i style="width:100.0%"></i></i><span class="v">−32</span></li></ol>' +
        '<p class="pd-st-sum">Four drivers are still in it on paper. Lindblad is out by 7 points. Constructors: 43 left, so Ferrari is still alive.</p></section>',
    );
    const over = seriesStandings({ ...sd, rounds: sd.rounds!.slice(0, 2) }).body;
    expect(over).toContain('<p>No points left: the season is over.</p>');
    expect(over).toContain('<p class="pd-st-sum">Only Verstappen can still win it. Leclerc is out by 7 points. Constructors: 0 left, so only Red Bull Racing can still win it.</p>');
    const sprintAhead = seriesStandings({ ...sd, calendar: [...sd.calendar!, at(3, 'Sprint', '2026-11-21T22:00:00Z')] }).body;
    expect(sprintAhead).toContain('<p>33 points left: one Grand Prix at 25, one sprint at 8.');
  });

  it('tables the constructors with their gaps and race wins', () => {
    expect(b).toContain(
      '<div class="pd-st-cons"><h3 class="pd-st-ch">Constructors</h3><div class="pd-st-th c"><span>Pos</span><span></span><span>Constructor</span><span>Pts</span><span>Gap</span><span>Wins</span></div><ol class="pd-st-tbl c">' +
        '<li class="lead" style="--t:#1E3A8A"><span class="p">1</span><i class="tb"></i><span class="d"><b>Red Bull Racing</b></span><span class="pt">87</span><span class="g">—</span><span class="w">1</span></li>' +
        '<li style="--t:#DC0000"><span class="p">2</span><i class="tb"></i><span class="d"><b>Ferrari</b></span><span class="pt">79</span><span class="g">−8</span><span class="w">1</span></li>',
    );
  });

  it("splits each team's points by who scored them, the seats from drivers.json, a stand-in named with his rounds, each sum the constructors' total", () => {
    const splits = teammates(sd);
    expect(splits.map(s => [s.team, s.pair.map(m => `${m.name} ${m.points}`), s.also.map(m => `${m.name} ${m.points} ${m.rounds.join(',')}`)])).toEqual([
      ['Red Bull Racing', ['Max Verstappen 51', 'Isack Hadjar 18'], ['Liam Lawson 18 2']],
      ['Ferrari', ['Charles Leclerc 44', 'Lewis Hamilton 35'], []],
      ['Racing Bulls', ['Arvid Lindblad 19', 'Liam Lawson 14'], ['Yuki Tsunoda 10 2']],
    ]);
    const official = new Map(sd.standings![1].rows.map(r => [r[1], Number(r[2])]));
    for (const s of splits) expect(s.total, s.team).toBe(official.get(s.team));
    expect(b).toContain('<section class="pd-sr-sec pd-st-mates"><div class="pd-sh"><h2>Teammates</h2><p>Points split inside each team</p></div><div class="pd-st-grid">');
    expect(b).toContain(
      '<article class="pd-st-mate" style="--t:#1E3A8A"><h3>Red Bull Racing</h3><p class="a"><b>Verstappen</b><span>51</span></p><i class="split"><i style="width:58.6%"></i></i><p class="b"><b>Hadjar</b><span>18</span></p><p class="c">Also Lawson: 18 points in round 2</p></article>',
    );
    expect(b).toContain('<p class="b"><b>Lawson</b><span>14</span></p><p class="c">Also Tsunoda: 10 points in round 2</p></article>');
  });

  it('writes the same page whatever the hour, and lines for a season with nothing yet', () => {
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date('2026-11-21T23:00:00Z'));
      expect(seriesStandings(sd).body).toBe(b);
    } finally {
      vi.useRealTimers();
    }
    const empty = seriesStandings({ ...sd, standings: null, results: null }).body;
    expect(empty).toContain('<h2 class="pd-st-h">Standings</h2><p>No race has run yet this season.</p>');
    expect(empty).toContain('<p class="pd-mut">No standings yet this season.</p>');
    expect(empty).not.toContain('pd-st-who');
    expect(empty).not.toContain('pd-st-mates');
  });
});

describe('standings-notes.json', () => {
  const read = (slug: string, file: string) => JSON.parse(readFileSync(path.join(process.cwd(), 'content', 'series', slug, file), 'utf8'));
  const notes = read('f1', 'standings-notes.json') as Record<string, Array<{ round: number; decided: string; note: string; drivers: Record<string, number>; sources: string[] }>>;
  const roster = new Set((read('f1', 'drivers.json').teams as Array<{ drivers: Array<{ name: string }> }>).flatMap(t => t.drivers.map(x => x.name)));

  it('holds rulings by season, each dated, with drivers on the roster, whole points and an https source', () => {
    expect(Object.keys(notes).length).toBeGreaterThan(0);
    for (const [season, list] of Object.entries(notes)) {
      expect(season).toMatch(/^\d{4}$/);
      for (const n of list) {
        expect(Number.isInteger(n.round) && n.round > 0, `${season} round`).toBe(true);
        expect(n.decided, `${season} decided`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(new Date(`${n.decided}T00:00:00Z`).toISOString().slice(0, 10), `${season} decided`).toBe(n.decided);
        expect(n.decided.startsWith(season), `${season} decided in its season`).toBe(true);
        // The note completes "points changed when …", so it opens in lower case and ends without a stop.
        expect(n.note, `${season} note`).toMatch(/^[a-z].*[^.]$/);
        expect(Object.keys(n.drivers).length, `${season} drivers`).toBeGreaterThan(0);
        for (const [name, delta] of Object.entries(n.drivers)) {
          expect(roster.has(name), `${name} on the roster`).toBe(true);
          expect(Number.isInteger(delta) && delta !== 0, `${name} delta`).toBe(true);
        }
        expect(n.sources.length, `${season} sources`).toBeGreaterThan(0);
        for (const s of n.sources) expect(new URL(s).protocol, s).toBe('https:');
      }
    }
  });
});

describe('seriesChampions', () => {
  const file = (name: string) => JSON.parse(readFileSync(path.join(process.cwd(), 'content/series/f1', name), 'utf8'));
  const roster = file('drivers.json') as { teams: { name: string; color: string; drivers: { name: string; code?: string }[] }[] };
  const cd: SeriesData = {
    slug: 'f1',
    name: 'Formula 1',
    short: 'F1',
    season: 2026,
    sites: SITES,
    standings: [{ title: 'Drivers', columns: ['Pos', 'Driver', 'Team', 'Pts'], rows: [['1', 'Kimi Antonelli', 'Mercedes', '300'], ['2', 'Max Verstappen', 'Red Bull Racing', '198']] }],
    results: null,
    calendar: null,
    rounds: [],
    teams: roster.teams.map(t => ({ name: t.name, colour: t.color, drivers: t.drivers })),
    // The page as of the 2025 champion, so adding 2026's by hand in December keeps these tests green; the colour test
    // below reads the whole file.
    champions: {
      seasons: file('champions.json').filter((s: { year: number }) => s.year <= 2025),
      notes: file('champion-notes.json'),
      records: file('record-notes.json'),
      historic: file('historic-team-colors.json').teams,
      names: file('team-names.json'),
    },
  };
  const page = seriesChampions(cd);
  const b = page.body;
  const row = (year: number) => b.match(new RegExp(`<tr data-find="${year} [^"]*">.*?</tr>`))?.[0] ?? '';

  it('is the roll of honour at /series/f1/champions/, wide, its tab lit, every season counted from the file', () => {
    expect(page.path).toBe('/series/f1/champions/');
    expect(page.template).toBe('page-wide');
    expect(b).toContain('<a href="/series/f1/champions/" aria-current="page">Champions</a>');
    expect(b).toContain("Every drivers' champion since 1950 and every constructors' champion since 1958, year by year: 76 seasons, 35 different drivers.");
    expect(b).toContain('<span class="pd-ch-count" data-of="76">76 seasons</span>');
    expect(seriesFamily(cd).map(p => p.path)).toContain('/series/f1/champions/');
  });

  it('counts each title: ×n for the driver, the nth for the constructors, none before 1958', () => {
    const marks = titleCounts(cd.champions!.seasons);
    expect(marks.get(2024)).toEqual({ nth: 4, teamNth: 9 });
    expect(marks.get(2020)).toEqual({ nth: 7, teamNth: 7 });
    expect(marks.get(2025)).toEqual({ nth: 1, teamNth: 10 });
    expect(marks.get(1957)?.teamNth).toBeNull();
    expect(row(2024)).toContain('<b>Max Verstappen<sup>×4</sup></b>');
    expect(row(2025)).toContain('<b>Lando Norris</b><small>McLaren</small>');
    expect(row(2025)).toContain('<td class="tc"><b>McLaren</b><small>10th title</small></td>');
  });

  it('derives each margin, half points included, and marks five points or fewer', () => {
    expect(row(1984)).toContain('<td class="mg close">+0.5</td>');
    expect(row(2021)).toContain('<td class="mg">+8</td>');
    expect(row(2025)).toContain('<td class="mg close">+2</td>');
    expect(row(2023)).toContain('<td class="mg">+290</td>');
  });

  it('marks where the teams’ title begins, with a dash before it', () => {
    expect(row(1958)).toContain('<td class="tc"><b>Vanwall</b><small>1st title</small></td>');
    expect(row(1957)).toContain('<td class="tc"><small>—</small></td>');
    const era = b.indexOf('<tr class="era" id="pd-ch-1958">');
    expect(era).toBeGreaterThan(b.indexOf('<tr data-find="1958 '));
    expect(era).toBeLessThan(b.indexOf('<tr data-find="1957 '));
    expect(b).toContain(`<a href="#pd-ch-1958" data-dec="1950s">1958: teams' title</a>`);
    expect(b).toContain('<a href="#pd-ch-2020s" data-dec="2020s" class="on">2020s</a>');
  });

  it('tallies the teams against counts taken by hand from champions.json', () => {
    expect(teamTallies(cd.champions!.seasons, 'drivers').slice(0, 6)).toEqual([
      { name: 'Ferrari', count: 15 },
      { name: 'McLaren', count: 13 },
      { name: 'Mercedes', count: 9 },
      { name: 'Red Bull', count: 8 },
      { name: 'Williams', count: 7 },
      { name: 'Lotus', count: 6 },
    ]);
    expect(teamTallies(cd.champions!.seasons, 'constructors').slice(0, 5)).toEqual([
      { name: 'Ferrari', count: 16 },
      { name: 'McLaren', count: 10 },
      { name: 'Williams', count: 9 },
      { name: 'Mercedes', count: 8 },
      { name: 'Lotus', count: 7 },
    ]);
    expect(b).toContain('<p class="more">+ 11 more teams</p>');
    expect(b).toContain('<p class="more">+ 10 more teams</p>');
  });

  it('orders level teams by who reached the count first', () => {
    const s = (year: number, team: string) => ({ year, driver: `D${year}`, constructor: team, constructorChampion: team });
    expect(teamTallies([s(2001, 'B'), s(2000, 'A'), s(2003, 'A'), s(2002, 'B')], 'drivers')).toEqual([
      { name: 'B', count: 2 },
      { name: 'A', count: 2 },
    ]);
  });

  it('lists the records: everyone level at the cut, the closest and biggest margins newest first when level', () => {
    const r = recordLists(cd.champions!.seasons);
    expect(r.most.map(x => `${x.name} ${x.titles.length}`)).toEqual(['Michael Schumacher 7', 'Lewis Hamilton 7', 'Juan Manuel Fangio 5', 'Alain Prost 4', 'Sebastian Vettel 4', 'Max Verstappen 4']);
    expect(r.closest.map(s => s.year)).toEqual([1984, 2008, 2007, 1994, 1981]);
    expect(r.biggest.map(s => s.year)).toEqual([2023, 2013, 2022, 2020, 2011]);
    expect(b).toContain('<li><span class="yr">1984</span><span class="who"><b>Lauda</b> <small>over Prost</small></span><span class="n">0.5</span></li>');
    expect(b).toContain('<b>Hamilton drew level with Schumacher&#39;s seven in the wet at Istanbul in 2020, sixteen years after Schumacher had set it.</b> One square per title');
  });

  it('colours every champion’s team from the roster, the alias or the heritage file, never grey', () => {
    const whole: NonNullable<SeriesData['champions']> = { ...cd.champions!, seasons: file('champions.json') };
    const teams = new Set(whole.seasons.flatMap(s => [typeof s.constructor === 'string' ? s.constructor : '', s.constructorChampion ?? ''].filter(Boolean)));
    for (const t of teams) expect(championColour(cd, t), t).not.toBe('#9aa3b2');
    expect(championColour(cd, 'Red Bull')).toBe('#1E3A8A');
    expect(championColour(cd, 'Lotus')).toBe('#C8A24B');
    expect(championColour(cd, 'Wolf')).toBe('#9aa3b2');
  });

  it('crowns the newest season: the tiles, the first title, the teams’ streak, the note’s first sentence, the title race', () => {
    expect(b).toContain('<section class="pd-ch-reign" style="--t:#FF8000">');
    expect(b).toContain('<span><b>423</b>Points</span><span><b>7</b>Wins</span><span><b>+2</b>Over Verstappen</span>');
    expect(b).toContain('<p class="pd-ch-sub"><b>McLaren</b><b>First title</b></p>');
    expect(b).toContain(
      "Teams' champion: <b>McLaren</b>, a second title in a row. Norris clinched his first championship at the Abu Dhabi finale on 7 December 2025, where third place behind race winner Max Verstappen and teammate Oscar Piastri was exactly enough.</p>",
    );
    expect(b).toContain('<a href="/series/f1/standings/">2026 title race →</a>');
    const decided = seriesChampions({
      ...cd,
      champions: { ...cd.champions!, seasons: [{ year: 2026, driver: 'Kimi Antonelli', constructor: 'Mercedes', constructorChampion: 'Mercedes', points: 400, wins: 9, runnerUp: 'Max Verstappen', runnerUpTeam: 'Red Bull', runnerUpPoints: 300 }, ...cd.champions!.seasons] },
    }).body;
    expect(decided).toContain('<a href="/series/f1/standings/">2026 final standings →</a>');
    expect(decided).toContain("Teams' champion: <b>Mercedes</b>, its 9th title.");
    expect(decided).toContain('77 seasons, 36 different drivers.');
    const navy = seriesChampions({ ...cd, champions: { ...cd.champions!, seasons: cd.champions!.seasons.filter(s => s.year <= 2024) } }).body;
    expect(navy).toContain('<section class="pd-ch-reign is-dark" style="--t:#1E3A8A">');
  });

  it('reads a note’s first sentence past an initial, and writes ordinals', () => {
    expect(firstSentence('J. M. Fangio won. Then more.')).toBe('J. M. Fangio won.');
    expect(firstSentence('One sentence only')).toBe('One sentence only');
    expect([1, 2, 3, 4, 11, 12, 13, 21, 22, 23, 101, 111].map(ordinal)).toEqual(['1st', '2nd', '3rd', '4th', '11th', '12th', '13th', '21st', '22nd', '23rd', '101st', '111th']);
  });

  it('opens the doorways: More Formula 1 from the data, the three pages the site lacks greyed with no link', () => {
    expect(b).toContain('<a class="pd-ch-door" href="/series/f1/standings/"><small>/series/f1/standings/</small><b>Formula 1 standings</b><span>Antonelli leads by 102.</span><em>Open →</em></a>');
    expect(b).toContain('<a class="pd-ch-door" href="/category/formula-1/"><small>From the blog</small><b>Formula 1 posts</b>');
    expect(b).toContain('<span class="pd-ch-door is-off"><small>/series/f2/champions/</small><b>Formula 2 champions</b><span>Since 2005, including the GP2 years.</span><em>Coming</em></span>');
    for (const href of ['/series/f2/champions/', '/learn/', '/news/']) expect(b).not.toContain(`href="${href}"`);
    for (const href of ['/calendar/', '/series/', '/about/']) expect(b).toContain(`<a class="pd-ch-door" href="${href}">`);
    expect(b).toContain('<a href="/calendar/#f1">Open calendar</a>');
  });

  it('escapes every name from the files', () => {
    const evil = seriesChampions({
      ...cd,
      champions: { ...cd.champions!, seasons: [{ year: 2025, driver: '<img onerror=x>', constructor: 'A&B', constructorChampion: 'A&B', points: 1, wins: 1, runnerUp: '"Q"', runnerUpPoints: 0 }] },
    }).body;
    expect(evil).not.toContain('<img onerror');
    expect(evil).toContain('&lt;img onerror=x&gt;');
    expect(evil).toContain('A&amp;B');
    expect(evil).toContain('&quot;Q&quot;');
  });

  it('folds accents for the search, keeps the draft’s cards before 1958, and reads the edge cases', () => {
    expect(b).toContain('<tr data-find="2007 kimi raikkonen ferrari lewis hamilton ferrari">');
    const card1957 = b.match(new RegExp('<li data-find="1957 [^"]*">.*?</li>'))?.[0] ?? '';
    expect(card1957).toContain('Runner-up');
    expect(card1957).not.toContain('Teams');
    expect(b).not.toContain('<li class="era">');
    expect(row(2016)).toContain('<td class="mg close">+5</td>');
    expect(b).toContain('<li><b>Michael Schumacher</b><span class="sq"><i style="--t:#00A050"></i><i style="--t:#00A050"></i><i style="--t:#DC0000"></i>');
    const ahead = seriesChampions({ ...cd, rounds: [{ round: 18, name: 'United States Grand Prix', startDate: '2026-10-23', endDate: '2026-10-25', venue: null }] }).body;
    expect(ahead).toContain('<span>Antonelli leads by 102 with 25 points left.</span>');
    // A season with no team: parsed, as the file is, so `constructor` is Object's own and the page must not print it.
    const lone = seriesChampions({ ...cd, champions: { ...cd.champions!, seasons: [JSON.parse('{"year": 1999, "driver": "Nobody"}')] } }).body;
    expect(lone).toContain('<h3>Nobody</h3>');
    expect(lone).not.toContain('pd-ch-tiles');
    expect(lone).toContain('1 season, 1 different driver.');
    expect(firstSentence('He won! Then more.')).toBe('He won!');
  });

  it('says so when no champion is recorded', () => {
    expect(seriesChampions({ ...cd, champions: undefined }).body).toContain('No champions recorded yet.');
  });
});

describe('seriesTitleRace', () => {
  const file = (name: string) => JSON.parse(readFileSync(path.join(process.cwd(), 'content/series/f1', name), 'utf8'));
  const roster = file('drivers.json') as { teams: { name: string; color: string; drivers: { name: string; code?: string }[] }[] };
  const race = file('title-race-2025.json') as TitleRaceFile;
  const td: SeriesData = {
    slug: 'f1',
    name: 'Formula 1',
    short: 'F1',
    season: 2026,
    sites: SITES,
    standings: [{ title: 'Drivers', columns: ['Pos', 'Driver', 'Team', 'Pts'], rows: [['1', 'Kimi Antonelli', 'Mercedes', '300'], ['2', 'Max Verstappen', 'Red Bull Racing', '198']] }],
    results: null,
    calendar: null,
    rounds: [],
    teams: roster.teams.map(t => ({ name: t.name, colour: t.color, drivers: t.drivers })),
    champions: {
      seasons: file('champions.json').filter((s: { year: number }) => s.year <= 2025),
      notes: file('champion-notes.json'),
      records: file('record-notes.json'),
      historic: file('historic-team-colors.json').teams,
      names: file('team-names.json'),
    },
    titleRaces: [race],
  };
  const page = seriesTitleRace(td, race);
  const b = page.body;

  it('is the 2025 season’s own page at /series/f1/2025/, wide, the series’ tabs with none lit', () => {
    expect(page.path).toBe('/series/f1/2025/');
    expect(page.title).toBe('Formula 1 2025 title race');
    expect(page.template).toBe('page-wide');
    expect(b).toContain('<nav class="pd-sr-tabs" aria-label="Formula 1 pages">');
    expect(b).not.toContain('aria-current="page"');
    expect(seriesFamily(td).map(p => p.path)).toContain('/series/f1/2025/');
  });

  it('names the page in the band, the champion first and the margin under him, nothing about 2026', () => {
    expect(b).toContain('<section class="pd-tr-band" style="--t:#FF8000">');
    expect(b).toContain('<p class="pd-tr-kick">Formula 1 · 2025 season</p><h1>The 2025 title race</h1>');
    expect(b).toContain(
      '<div class="pd-tr-champ"><p class="lab">2025 champion</p><p class="name">Lando Norris</p><p class="team">McLaren · his first title</p>' +
        '<p class="by">by <b>2 points</b></p><p class="who">423 to Max Verstappen&#39;s 421</p></div>',
    );
    expect(b).toContain('<p class="pd-tr-intro">Three drivers went to the last race with a chance.');
    const bandHtml = b.slice(0, b.indexOf('<nav class="pd-sr-tabs"'));
    expect(bandHtml).toContain('The 2025 title race');
    expect(bandHtml).not.toContain('2026');
    expect(b).not.toContain('pd-sr-bar');
  });

  it('ranks the final three with the gap, the wins and the rounds each led, counted from the file', () => {
    expect(b).toContain(
      '<li class="lead" style="--t:#FF8000"><span class="p">1</span><span class="nm"><b>Lando Norris</b><small>McLaren</small></span>' +
        '<span class="pts"><b>423</b><small>points</small></span><span class="ex"><b>7 wins</b> · led after 9 rounds</span></li>',
    );
    expect(b).toContain('<span class="pts"><b>421</b><small class="gap">2 points behind</small></span><span class="ex"><b>8 wins</b> · never led</span>');
    expect(b).toContain('<span class="pts"><b>410</b><small class="gap">13 points behind</small></span><span class="ex"><b>7 wins</b> · led after 15 rounds</span>');
  });

  it('writes the chart’s numbers for the theme’s script, and the same numbers as a table open without it', () => {
    expect(b).toContain('<h2 class="pd-tr-ct">Points behind the leader</h2><p>After each of the 24 rounds, sprints included</p>');
    expect(b).toContain('<div class="pd-tr-seg" role="group" aria-label="Show" hidden>');
    expect(b).toContain('data-pd-race="24|5 15 17 20 22 24|NOR~Norris~#FF8000~0~25,44,62,77,89,115,133,158,176,176,201,226,250,275,275,293,299,314,332,357,390,390,408,423;VER~Verstappen~#1E3A8A~0~18,36,');
    expect(b).toContain(';PIA~Piastri~#FF8000~1~2,34,49,74,99,');
    expect(b).toContain('|Australian GP~16 Mar~Norris~0~25;Chinese GP~23 Mar~Piastri~0~44;');
    expect(b).toContain(';Saudi Arabian GP~20 Apr~Piastri~2~99;');
    expect(b).toContain(';Las Vegas GP~22 Nov~Verstappen~0~390;');
    expect(b).toContain('<details class="pd-tr-table" open><summary>Round by round, as a table</summary>');
    expect(b.match(/<tr><td class="n">/g)).toHaveLength(24);
    expect(b).toContain(
      '<tr><td class="n">22</td><td class="gp">Las Vegas Grand Prix</td><td class="dt">22 Nov</td><td class="wn"><i class="pd-tc" style="--t:#1E3A8A"></i>Verstappen</td>' +
        '<td class="on">390</td><td>366</td><td>366</td><td class="ld">Norris</td></tr>',
    );
    expect(b).toContain('<td class="wn"><i class="pd-tc" style="--t:#27F4D2"></i>Russell</td>');
  });

  it('tells the six turning points, numbered as on the chart, each with the three after it, level ones by wins', () => {
    expect(b).toContain('<div class="pd-sh"><h2>Six turning points</h2><p>Numbered as on the chart</p></div>');
    expect(b.match(/<li class="pd-tr-turn">/g)).toHaveLength(6);
    expect(b).toContain(
      '<li class="pd-tr-turn"><header><span class="n">1</span><div><b>Saudi Arabian Grand Prix</b><small>Round 5 · 20 Apr</small></div></header>' +
        '<p>Piastri wins and takes the lead from Norris by 10 points. Norris crashed in qualifying, started tenth and finished fourth.</p>' +
        '<p class="pd-tr-after"><span class="lab">After it</span><span><i class="pd-tc" style="--t:#FF8000"></i>Piastri <b>99</b></span>' +
        '<span><i class="pd-tc" style="--t:#FF8000"></i>Norris <b>89</b></span><span><i class="pd-tc" style="--t:#1E3A8A"></i>Verstappen <b>87</b></span></p></li>',
    );
    expect(b).toContain('<p>Norris&#39;s car fails a few laps from the end');
    // Las Vegas: Piastri and Verstappen level on 366, Piastri ahead on wins (seven to six).
    expect(b).toContain('Norris <b>390</b></span><span><i class="pd-tc" style="--t:#FF8000"></i>Piastri <b>366</b></span><span><i class="pd-tc" style="--t:#1E3A8A"></i>Verstappen <b>366</b>');
  });

  it('sets out the decider: the three going in, what each needed, the race’s order and the totals', () => {
    expect(b).toContain('<div class="pd-sh"><h2>The decider</h2><p>Abu Dhabi Grand Prix · 7 December</p></div>');
    expect(b).toContain('<b>Norris</b><span class="v">408</span>');
    expect(b).toContain('<b>Verstappen</b><span class="v">396 <small>12 behind</small></span>');
    expect(b).toContain('<b>Piastri</b><span class="v">392 <small>16 behind</small></span>');
    expect(b).toContain('<div style="--t:#1E3A8A"><dt>Verstappen</dt><dd>To win, with Norris fourth or lower.</dd></div>');
    expect(b).toContain('<p class="pd-tr-src">As formula1.com set out the permutations before the race.</p>');
    const happened = b.slice(b.indexOf('<h3>What happened</h3>'));
    expect(happened.indexOf('<b>Verstappen</b>')).toBeLessThan(happened.indexOf('<b>Piastri</b>'));
    expect(happened.indexOf('<b>Piastri</b>')).toBeLessThan(happened.indexOf('<b>Norris</b>'));
    expect(happened).toContain('<li class="champ" style="--t:#FF8000"><span class="k">3</span><i></i><b>Norris</b><span class="v">423 <small>champion</small></span></li>');
    expect(happened).toContain('<b>Verstappen</b><span class="v">421 <small>in all</small></span>');
  });

  it('opens More Formula 1: Champions, this season’s standings and this season’s page', () => {
    expect(b).toContain('<a class="pd-ch-door" href="/series/f1/champions/"><small>/series/f1/champions/</small><b>Formula 1 champions</b>');
    expect(b).toContain('<a class="pd-ch-door" href="/series/f1/standings/"><small>/series/f1/standings/</small><b>Formula 1 standings</b><span>The 2026 title race, as it stands.</span>');
    expect(b).toContain('<a class="pd-ch-door" href="/series/f1/2026/"><small>/series/f1/2026/</small><b>The 2026 season</b>');
  });

  it('turns the reigning card’s button to the title race, and gives the current season’s address to its own once its file exists (O30)', () => {
    expect(seriesChampions(td).body).toContain('<div class="pd-ch-acts"><a href="/series/f1/2025/">2025 title race →</a></div>');
    const now = { ...race, season: 2026 };
    expect(seriesFamily({ ...td, titleRaces: [race, now] }).filter(p => p.path === '/series/f1/2026/').map(p => p.title)).toEqual(['Formula 1 2026 title race']);
  });

  it('escapes every word from the file, and keeps names out of the chart’s separators', () => {
    const evil = seriesTitleRace(td, {
      ...race,
      intro: '<img onerror=x>',
      turns: [{ round: 5, text: 'A & "B"' }],
      decider: { going: '<b>g</b>', needed: [{ driver: 'Lando Norris', text: '"n"' }], neededNote: '<i>', after: 'a&b' },
      drivers: race.drivers.map((x, k) => (k === 1 ? { ...x, name: 'Max Ver"|st;app~en', code: 'V|R' } : x)),
    }).body;
    expect(evil).not.toContain('<img onerror');
    expect(evil).toContain('&lt;img onerror=x&gt;');
    expect(evil).toContain('<p>A &amp; &quot;B&quot;</p>');
    expect(evil).toContain('<p>&lt;b&gt;g&lt;/b&gt;</p>');
    expect(evil).toContain('<dd>&quot;n&quot;</dd>');
    expect(evil).toContain('<p class="pd-tr-src">&lt;i&gt;</p>');
    expect(evil).toContain(' a&amp;b</p>');
    // The attribute as the browser hands it to the script: entities decoded, so &quot;'s ";" is no separator.
    const raw = evil.match(/data-pd-race="([^"]*)"/)?.[1] ?? '';
    expect(raw).toContain(';V R~Ver&quot; st app en~#1E3A8A~0~');
    const data = raw.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    expect(data.split('|')).toHaveLength(4);
    expect(data.split('|')[2].split(';')).toHaveLength(3);
  });

  it('orders the three going in by their points then, and leaves the decider out of a file without one', () => {
    const swapped = {
      ...race,
      drivers: race.drivers.map(x => (x.code === 'VER' ? { ...x, points: x.points.map((p, i) => (i === 22 ? 392 : p)) } : x.code === 'PIA' ? { ...x, points: x.points.map((p, i) => (i === 22 ? 396 : p)) } : x)),
    };
    const going = seriesTitleRace(td, swapped).body.match(/<h3>Going in<\/h3><ol>(.*?)<\/ol>/)?.[1] ?? '';
    expect(going.indexOf('<b>Piastri</b>')).toBeLessThan(going.indexOf('<b>Verstappen</b>'));
    expect(going).toContain('<b>Piastri</b><span class="v">396 <small>12 behind</small></span>');
    expect(seriesTitleRace(td, { ...race, decider: undefined }).body).not.toContain('The decider');
  });

  it('turns the panel’s label white on a dark team colour', () => {
    const navy = { ...td, champions: { ...td.champions!, seasons: td.champions!.seasons.map(s => (s.year === 2025 ? { ...s, driver: 'Max Verstappen', constructor: 'Red Bull' } : s)) } };
    expect(seriesTitleRace(navy, race).body).toContain('<section class="pd-tr-band is-dark" style="--t:#1E3A8A">');
  });
});

describe('title-race-2025.json', () => {
  const race = JSON.parse(readFileSync(path.join(process.cwd(), 'content/series/f1/title-race-2025.json'), 'utf8')) as TitleRaceFile;
  const https = (s: string) => /^https:\/\/(www\.)?(formula1\.com|fia\.com)\//.test(s);

  it('holds every round, the three with a total each round, and each turning point on a round with its sources', () => {
    expect(race.rounds).toHaveLength(24);
    expect(race.rounds.map(r => r.round)).toEqual(Array.from({ length: 24 }, (_, i) => i + 1));
    for (const r of race.rounds) expect(r.date).toMatch(/^2025-\d{2}-\d{2}$/);
    expect(race.drivers.map(d => `${d.code} ${d.points[23]}`)).toEqual(['NOR 423', 'VER 421', 'PIA 410']);
    for (const t of race.turns ?? []) {
      expect(race.rounds.some(r => r.round === t.round)).toBe(true);
      expect(t.sources?.length).toBeGreaterThan(0);
      for (const s of t.sources ?? []) expect(https(s), s).toBe(true);
    }
    for (const s of [...(race.sources ?? []), ...(race.decider?.sources ?? [])]) expect(https(s), s).toBe(true);
    expect(race.decider?.needed?.map(n => n.driver)).toEqual(race.drivers.map(d => d.name));
  });

  it('names each round’s leader with his points, and ends on champions.json’s two totals', () => {
    race.rounds.forEach((r, i) => {
      const d = race.drivers.find(x => x.name === r.leader);
      expect(d?.points[i], `round ${r.round}`).toBe(r.lead);
      expect(r.lead, `round ${r.round}`).toBe(Math.max(...race.drivers.map(x => x.points[i])));
    });
    const champs = JSON.parse(readFileSync(path.join(process.cwd(), 'content/series/f1/champions.json'), 'utf8')) as { year: number; points: number; runnerUpPoints: number }[];
    const c = champs.find(s => s.year === 2025);
    expect([race.drivers[0].points[23], race.drivers[1].points[23]]).toEqual([c?.points, c?.runnerUpPoints]);
  });
});

describe('seriesTitleRace, a title settled before the last round (O30)', () => {
  const file = (name: string) => JSON.parse(readFileSync(path.join(process.cwd(), 'content/series/f1', name), 'utf8'));
  const roster = file('drivers.json') as { teams: { name: string; color: string; drivers: { name: string; code?: string }[] }[] };
  const before = file('title-race-2025.json') as TitleRaceFile;
  const race = file('title-race-2026.json') as TitleRaceFile;
  const rounds = (file('rounds.json').rounds as { round: number; name: string; startDate: string; endDate: string }[]).map(r => ({ round: r.round, name: r.name, startDate: r.startDate, endDate: r.endDate, venue: null }));
  const td: SeriesData = {
    slug: 'f1',
    name: 'Formula 1',
    short: 'F1',
    season: 2026,
    sites: SITES,
    standings: [{ title: 'Drivers', columns: ['Pos', 'Driver', 'Team', 'Pts'], rows: [['1', 'Kimi Antonelli', 'Mercedes', '442'], ['2', 'Max Verstappen', 'Red Bull Racing', '341']] }],
    results: null,
    calendar: null,
    rounds,
    teams: roster.teams.map(t => ({ name: t.name, colour: t.color, drivers: t.drivers })),
    champions: {
      seasons: file('champions.json'),
      notes: file('champion-notes.json'),
      records: file('record-notes.json'),
      historic: file('historic-team-colors.json').teams,
      names: file('team-names.json'),
    },
    titleRaces: [before, race],
  };
  const page = seriesTitleRace(td, race);
  const b = page.body;

  it('takes the current season’s address, the only page there', () => {
    expect(page).toMatchObject({ path: '/series/f1/2026/', title: 'Formula 1 2026 title race', template: 'page-wide' });
    // The family's pages and the weekends' pages, as the publisher puts them together.
    const paths = [...seriesFamily(td), ...weekendPages(td)].map(p => p.path);
    expect(paths.filter(p => p === '/series/f1/2026/')).toHaveLength(1);
    expect(paths).toContain('/series/f1/2025/');
    expect(paths).toContain('/series/f1/2026/round-17/');
  });

  it('names the champion in the band, by the site’s name, with the margin and the band’s line', () => {
    expect(b).toContain('<section class="pd-tr-band" style="--t:#27F4D2">');
    expect(b).toContain(
      '<p class="pd-tr-kick">Formula 1 · 2026 season</p><h1>The 2026 title race</h1><p class="pd-tr-intro">Settled with four rounds to spare, by the youngest champion in Formula 1&#39;s history.',
    );
    expect(b).toContain('<p class="name">Kimi Antonelli</p><p class="team">Mercedes · his first title</p><p class="by">by <b>101 points</b></p><p class="who">442 to Max Verstappen&#39;s 341</p>');
    expect(b).not.toContain('Andrea');
  });

  it('ranks the final three with the gap, the wins and the rounds each led', () => {
    expect(b).toContain(
      '<li class="lead" style="--t:#27F4D2"><span class="p">1</span><span class="nm"><b>Kimi Antonelli</b><small>Mercedes</small></span>' +
        '<span class="pts"><b>442</b><small>points</small></span><span class="ex"><b>10 wins</b> · led after 21 rounds</span></li>',
    );
    expect(b).toContain('<span class="pts"><b>341</b><small class="gap">101 points behind</small></span><span class="ex"><b>5 wins</b> · never led</span>');
    expect(b).toContain('<span class="pts"><b>294</b><small class="gap">148 points behind</small></span><span class="ex"><b>3 wins</b> · led after 2 rounds</span>');
  });

  it('draws the chart from the file, the races by the site’s names, and opens each weekend from the table', () => {
    expect(b).toContain('<p>After each of the 23 rounds, sprints included</p>');
    expect(b).toContain('data-pd-race="23|3 5 9 13 16 19|ANT~Antonelli~#27F4D2~0~18,47,72,');
    expect(b).toContain(';RUS~Russell~#27F4D2~1~25,51,63,');
    expect(b).toContain('|Australian GP~8 Mar~Russell~2~25;Chinese GP~15 Mar~Antonelli~2~51;Japanese GP~29 Mar~Antonelli~0~72;');
    expect(b).toContain(';Barcelona-Catalunya GP~14 Jun~Hamilton~0~156;');
    expect(b).toContain(';Bahrain GP~4 Oct~Verstappen~0~320;');
    expect(b).toContain(';São Paulo GP~8 Nov~Norris~0~390;');
    expect(b.match(/<td class="gp"><a href="\/series\/f1\/2026\/round-\d+\/">/g)).toHaveLength(23);
    expect(b).toContain(
      '<tr><td class="n">7</td><td class="gp"><a href="/series/f1/2026/round-7/">Barcelona-Catalunya Grand Prix</a></td><td class="dt">14 Jun</td>' +
        '<td class="wn"><i class="pd-tc" style="--t:#DC0000"></i>Hamilton</td><td class="on">156</td><td>55</td><td>106</td><td class="ld">Antonelli</td></tr>',
    );
    // 2025's races have no weekend pages here.
    expect(seriesTitleRace(td, before).body).not.toContain('<td class="gp"><a');
  });

  it('tells the six turning points, each with the three after it', () => {
    expect(b).toContain('<div class="pd-sh"><h2>Six turning points</h2><p>Numbered as on the chart</p></div>');
    expect(b.match(/<li class="pd-tr-turn">/g)).toHaveLength(6);
    expect(b).toContain(
      '<li class="pd-tr-turn"><header><span class="n">1</span><div><b>Japanese Grand Prix</b><small>Round 3 · 29 Mar</small></div></header>' +
        '<p>Antonelli wins again and takes the lead from Russell by 9 points, the youngest driver ever to lead the standings. He leads after every round from here.</p>' +
        '<p class="pd-tr-after"><span class="lab">After it</span><span><i class="pd-tc" style="--t:#27F4D2"></i>Antonelli <b>72</b></span>' +
        '<span><i class="pd-tc" style="--t:#27F4D2"></i>Russell <b>63</b></span><span><i class="pd-tc" style="--t:#1E3A8A"></i>Verstappen <b>12</b></span></p></li>',
    );
    expect(b).toContain('<span class="n">5</span><div><b>Bahrain Grand Prix</b><small>Round 16 · 4 Oct</small></div>');
    expect(b).toContain('<span class="n">6</span><div><b>Mexico City Grand Prix</b><small>Round 19 · 1 Nov</small></div>');
  });

  it('sets out the decider at its own round: Hamilton beside the two Mercedes, in Ferrari’s red, and the points after it', () => {
    expect(b).toContain('<div class="pd-sh"><h2>The decider</h2><p>Mexico City Grand Prix · 1 November</p></div>');
    expect(b.match(/<h3>Going in<\/h3><ol>(.*?)<\/ol>/)?.[1]).toBe(
      '<li style="--t:#27F4D2"><span class="k">1</span><i></i><b>Antonelli</b><span class="v">365</span></li>' +
        '<li style="--t:#27F4D2"><span class="k">2</span><i></i><b>Russell</b><span class="v">242 <small>123 behind</small></span></li>' +
        '<li style="--t:#DC0000"><span class="k">3</span><i></i><b>Hamilton</b><span class="v">241 <small>124 behind</small></span></li>',
    );
    expect(b).toContain('<div style="--t:#DC0000"><dt>Hamilton</dt><dd>To win, with Antonelli out of the points.</dd></div>');
    const happened = b.match(/<h3>What happened<\/h3><ol>(.*?)<\/ol><p>(.*?)<\/p>/);
    expect(happened?.[1]).toBe(
      '<li style="--t:#DC0000"><span class="k">2</span><i></i><b>Hamilton</b><span class="v">259 <small>after it</small></span></li>' +
        '<li class="champ" style="--t:#27F4D2"><span class="k">3</span><i></i><b>Antonelli</b><span class="v">380 <small>champion</small></span></li>' +
        '<li style="--t:#27F4D2"><span class="k">6</span><i></i><b>Russell</b><span class="v">250 <small>after it</small></span></li>',
    );
    expect(happened?.[2]).toBe(
      'The three in the race&#39;s order, with each one&#39;s points after it. Verstappen won from fifth on the grid, and Mercedes took the teams&#39; title a week later in São Paulo.',
    );
  });

  it('opens the final standings and 2025’s race, and 2025’s page opens 2026’s', () => {
    expect(b).toContain('<a class="pd-ch-door" href="/series/f1/standings/"><small>/series/f1/standings/</small><b>Formula 1 standings</b><span>Both 2026 tables, as they finished.</span><em>Open →</em></a>');
    expect(b).toContain('<a class="pd-ch-door" href="/series/f1/2025/"><small>/series/f1/2025/</small><b>The 2025 title race</b><span>Lando Norris by 2 points.</span><em>Open →</em></a>');
    expect(b).not.toContain('The 2026 season');
    const older = seriesTitleRace(td, before).body;
    expect(older).toContain('<a class="pd-ch-door" href="/series/f1/2026/"><small>/series/f1/2026/</small><b>The 2026 title race</b><span>Kimi Antonelli by 101 points.</span><em>Open →</em></a>');
    expect(older).toContain('<span>Both 2026 tables, as they finished.</span>');
    expect(older).not.toContain('The 2026 season');
  });

  it('moves the reigning card’s button to 2026’s race with 2025’s under it, and names the Overview’s and Results’ link for it', () => {
    expect(seriesChampions(td).body).toContain('<div class="pd-ch-acts"><a href="/series/f1/2026/">2026 title race →</a><a class="sm" href="/series/f1/2025/">2025 title race →</a></div>');
    expect(seriesOverview(td).body).toContain('<a href="/series/f1/2026/">The 2026 title race →</a>');
    expect(seriesResults(td).body).toContain('<a href="/series/f1/2026/">The 2026 title race →</a>');
  });

  it('escapes the decider’s names, and draws a team it does not know in grey', () => {
    const odd = seriesTitleRace(td, {
      ...race,
      decider: { ...race.decider!, needed: [], drivers: race.decider!.drivers!.map((x, k) => (k === 2 ? { ...x, name: 'Lewis <i>Hamilton</i>', team: 'No "Such" Team' } : x)) },
    }).body;
    expect(odd).toContain('<li style="--t:#9aa3b2"><span class="k">3</span><i></i><b>&lt;i&gt;Hamilton&lt;/i&gt;</b>');
    expect(odd).not.toContain('<i>Hamilton</i>');
    expect(odd).not.toContain('What each needed');
  });
});

describe('title-race-2026.json', () => {
  const read = (name: string) => JSON.parse(readFileSync(path.join(process.cwd(), 'content/series/f1', name), 'utf8'));
  const race = read('title-race-2026.json') as TitleRaceFile;
  const https = (s: string) => /^https:\/\/(www\.)?(formula1\.com|fia\.com)\//.test(s);

  it('holds every round by rounds.json’s name, the three with a total each round, and each turning point on a round with its sources', () => {
    expect(race.rounds).toHaveLength(23);
    expect(race.rounds.map(r => r.round)).toEqual(Array.from({ length: 23 }, (_, i) => i + 1));
    for (const r of race.rounds) expect(r.date).toMatch(/^2026-\d{2}-\d{2}$/);
    const site = read('rounds.json').rounds as { round: number; name: string }[];
    expect(race.rounds.map(r => `${r.round} ${r.name}`)).toEqual(site.map(r => `${r.round} ${r.name.replace(/\s*\([^)]*\)\s*$/, '')}`));
    expect(race.drivers.map(d => `${d.name} ${d.code} ${d.points[22]}`)).toEqual(['Kimi Antonelli ANT 442', 'Max Verstappen VER 341', 'George Russell RUS 294']);
    expect(race.turns?.map(t => t.round)).toEqual([3, 5, 9, 13, 16, 19]);
    for (const t of race.turns ?? []) {
      expect(t.sources?.length).toBeGreaterThan(0);
      for (const s of t.sources ?? []) expect(https(s), s).toBe(true);
    }
    for (const s of [...(race.sources ?? []), ...(race.decider?.sources ?? [])]) expect(https(s), s).toBe(true);
  });

  it('names the decider’s round and its three, with numbers that agree with the three’s own rows', () => {
    expect(race.decider?.round).toBe(19);
    expect(race.decider?.drivers?.map(x => `${x.name} ${x.team} ${x.before} P${x.position} ${x.after}`)).toEqual([
      'Kimi Antonelli Mercedes 365 P3 380',
      'George Russell Mercedes 242 P6 250',
      'Lewis Hamilton Ferrari 241 P2 259',
    ]);
    for (const x of race.decider?.drivers ?? []) {
      const own = race.drivers.find(d => d.name === x.name);
      if (own) expect([x.before, x.after], x.name).toEqual([own.points[17], own.points[18]]);
    }
    expect(race.decider?.needed?.map(n => n.driver)).toEqual(race.decider?.drivers?.map(x => x.name));
  });

  it('names each round’s leader with his points, and ends on champions.json’s two totals', () => {
    race.rounds.forEach((r, i) => {
      const d = race.drivers.find(x => x.name === r.leader);
      expect(d?.points[i], `round ${r.round}`).toBe(r.lead);
      expect(r.lead, `round ${r.round}`).toBe(Math.max(...race.drivers.map(x => x.points[i])));
    });
    const c = (read('champions.json') as { year: number; driver: string; points: number; runnerUpPoints: number }[]).find(s => s.year === 2026);
    expect([race.drivers[0].name, race.drivers[0].points[22], race.drivers[1].points[22]]).toEqual([c?.driver, c?.points, c?.runnerUpPoints]);
  });
});

describe('seriesList', () => {
  const rounds = (n: number, month = '05') =>
    Array.from({ length: n }, (_, i) => ({ round: i + 1, name: `Round ${i + 1} Grand Prix`, startDate: `2026-${month}-${String(i * 7 + 1).padStart(2, '0')}`, endDate: `2026-${month}-${String(i * 7 + 3).padStart(2, '0')}`, venue: null }));
  const raced = (...ns: number[]) => ns.map(n => race(n, `Round ${n}`, `2026-05-0${n}`, [['1', 'Winner', 'Team', '1:00:00.000', '25']]));
  // Every series carries every series' setting, as the publisher passes it; only Formula 1 has one.
  const base = { standings: null, calendar: null, season: 2026, sites: SITES } as const;
  const all: SeriesData[] = [
    { ...base, slug: 'wrc', name: 'WRC', category: 'rally', colour: '#eab308', order: 9, rounds: rounds(2), results: [] },
    // Seasons over by 5 May: a result never closes a round before its dates have come.
    { ...base, slug: 'nls', name: 'NLS <b>Nürburgring</b>', category: 'endurance', colour: 'red;x', order: 10, rounds: rounds(2, '04'), results: raced(1, 2) },
    { ...base, slug: 'f3', name: 'Formula 3', category: 'formula', colour: '#818cf8', order: 14, rounds: rounds(2, '04'), results: raced(1, 2), champion: 'Ugo Ugochukwu' },
    { ...base, slug: 'f1', name: 'Formula 1', category: 'formula', colour: '#ff4136', order: 1, rounds: rounds(3), results: raced(1) },
    { ...base, slug: 'imsa', name: 'IMSA', category: 'endurance', colour: '#2dd4bf', order: 4, rounds: rounds(2, '04'), results: raced(1) },
    {
      ...base,
      slug: 'adac-ravenol-24h',
      name: 'ADAC Ravenol 24h Nürburgring',
      category: 'endurance',
      colour: '#fbbf24',
      order: 15,
      rounds: [],
      results: null,
      champion: 'Maro Engel, Maxime Martin',
      calendar: [{ start: '2026-05-16T14:00:00Z', end: '2026-05-17T14:00:00Z', dateOnly: false, event: '24h', session: 'Race', round: null }],
    },
  ];
  // 5 May: WRC's first round has ended without a result in its feed, and IMSA's whole April season has, with one.
  const now = new Date('2026-05-05T12:00:00Z');
  const page = seriesList(all, now);
  const b = page.body;
  const card = (slug: string) => b.slice(b.indexOf(`data-s="${slug}"`), b.indexOf('</article>', b.indexOf(`data-s="${slug}"`)));

  it('is /series/ on the Wide template, counting its championships in words', () => {
    expect(page).toMatchObject({ path: '/series/', title: 'Series', template: 'page-wide' });
    expect(b).toContain('<h1 class="pd-sx-h1">Six championships</h1>');
  });

  it('splits by status, then by type in the chips’ order, each group as wide as its cards', () => {
    const shape = [...b.matchAll(/<h2>([^<]+)<\/h2>|<div class="pd-sx-type pd-sx-span-(\d)" data-type="([a-z]+)">|data-s="([a-z0-9-]+)" style/g)].map(m => m[1] ?? (m[3] ? `${m[3]}×${m[2]}` : m[4]));
    expect(shape).toEqual(['Racing this weekend', 'Still racing', 'formula×1', 'f1', 'rally×1', 'wrc', 'Completed', 'formula×1', 'f3', 'endurance×3', 'adac-ravenol-24h', 'imsa', 'nls']);
    expect(b).toContain('<div class="pd-sx-type pd-sx-span-3" data-type="endurance"><h3>Endurance <small>3</small></h3><div class="pd-sx-grid pd-sx-cols-3">');
  });

  it('carries the next round as a label the script turns into This weekend, and the bar of rounds', () => {
    expect(card('f1')).toContain('<em class="pd-sx-pill"><span class="pd-wk" data-from="2026-05-08" data-to="2026-05-10" data-on="This weekend">Next</span></em>');
    // The countdown's slot, which the script fills with the days until the round's first day.
    expect(card('f1')).toContain('</em><span class="pd-sx-in" data-pd-days="2026-05-08" hidden></span></p>');
    for (const done of ['f3', 'nls', 'imsa', 'adac-ravenol-24h']) expect(card(done), done).not.toContain('data-pd-days');
    expect(card('f1')).toContain('<span class="pd-sx-bar" aria-hidden="true"><i class="is-done"></i><i class="is-next"></i><i></i></span>');
    expect(card('f1')).toContain('<span>1 of 3 rounds run</span>');
  });

  it('marks a finished championship with its champion as champions.json writes it, else its rounds run', () => {
    expect(b).toContain('<article class="pd-sx-card is-over" data-type="formula" data-s="f3"');
    expect(card('f3')).toContain('<em class="pd-sx-tag">Season complete</em></p><p class="pd-sx-ev"><b>2026 champion: Ugo Ugochukwu</b></p>');
    expect(card('nls')).toContain('<b>All 2 rounds run</b>');
    // A feed that stops early (IMSA's) never leaves a past round as Next: its dates count it run.
    expect(card('imsa')).toContain('<span>2 of 2 rounds run</span>');
    expect(card('imsa')).toContain('<b>All 2 rounds run</b>');
    expect(card('wrc')).toContain('<span>1 of 2 rounds run</span>');
    expect(card('adac-ravenol-24h')).toContain('<em class="pd-sx-tag">One race a year · May</em></p><p class="pd-sx-ev"><b>2026 winners: Maro Engel, Maxime Martin</b>');
    expect(b).toContain('<article class="pd-sx-card" data-type="rally" data-s="wrc"');
  });

  it('reads a series run as one event a year as one race, its round or not, as meta.json flags it (O37)', () => {
    const content = path.join(process.cwd(), 'content', 'series');
    const flagged = readdirSync(content).filter(slug => (JSON.parse(readFileSync(path.join(content, slug, 'meta.json'), 'utf8')) as { singleEvent?: boolean }).singleEvent === true);
    expect([...SINGLE_EVENT_SLUGS].sort()).toEqual(flagged.sort());
    // The 24 Hours with its round from rounds.json, nine days before it starts: no bar, no Next, no weekend card.
    const h24 = all.find(d => d.slug === 'adac-ravenol-24h') as SeriesData;
    const one = seriesList([{ ...h24, rounds: [{ round: 1, name: '54th ADAC RAVENOL 24h Nürburgring', startDate: '2026-05-14', endDate: '2026-05-17', venue: null }] }], now).body;
    expect(one).toContain('<em class="pd-sx-tag">One race a year · May</em></p><p class="pd-sx-ev"><b>2026 winners: Maro Engel, Maxime Martin</b>');
    expect(one).not.toMatch(/pd-sx-bar|rounds run|pd-sx-pill|pd-sx-wk/);
    // Its roll by the name its tabs give it, greyed until it is built.
    expect(one).toContain('<span class="is-off">Standings</span><span class="is-off">Results</span><span class="is-off">Past winners</span></nav>');
    const built = seriesList([{ ...h24, sites: { 'adac-ravenol-24h': { family: 'D', pages: ['champions', 'weekends'] } } }], now).body;
    expect(built).toContain('<a href="/series/adac-ravenol-24h/champions/">Past winners</a></nav>');
    expect(card('nls')).toContain('<span class="is-off">Champions</span></nav>');
  });

  it('links what exists: Formula 1 its Overview, Standings and Results, every card the Calendar showing only that series', () => {
    expect(card('f1')).toContain('<b><a href="/series/f1/">Formula 1</a></b>');
    expect(card('f1')).toContain('<a href="/calendar/#f1">Calendar</a><a href="/series/f1/standings/">Standings</a><a href="/series/f1/results/">Results</a><a href="/series/f1/champions/">Champions</a>');
    expect(card('wrc')).toContain('<b>WRC</b>');
    expect(card('wrc')).toContain('<a href="/calendar/#wrc">Calendar</a><span class="is-off">Standings</span><span class="is-off">Results</span>');
  });

  it('holds every next round as a hidden weekend card, the section hidden until the script finds this weekend', () => {
    expect(b).toContain('<section class="pd-sx-sec pd-sx-weekend" hidden>');
    expect([...b.matchAll(/<article class="pd-sx-wk" data-from="([\d-]+)" data-to="([\d-]+)"[^>]*hidden><header><b>([^<]+)<\/b>/g)].map(m => `${m[3]} ${m[1]}`)).toEqual(['Formula 1 2026-05-08', 'WRC 2026-05-08']);
    expect(b).toContain('<div class="pd-sx-ctl" hidden>');
  });

  it("opens a weekend card's weekend page where its series has them, else the Calendar showing that series, named for its round", () => {
    expect(b).toContain('<header><b>Formula 1</b><small>Round 2</small></header><div><a href="/series/f1/2026/round-2/" aria-label="Formula 1, round 2: Round 2 GP, its weekend page"><b>Round 2 GP</b></a>');
    expect(b).toMatch(/<header><b>WRC<\/b><small>Round (\d+)<\/small><\/header><div><a href="\/calendar\/#wrc" aria-label="WRC, round \1: [^"]+, on the Calendar"><b>/);
  });

  it('closes a round raced twice only once its last race is over, and one without a result from the next UTC day', () => {
    const dtm: SeriesData = {
      ...base,
      slug: 'dtm',
      name: 'DTM',
      category: 'gt',
      colour: '#0ea5e9',
      order: 7,
      rounds: [{ round: 1, name: 'Hockenheim', startDate: '2026-05-09', endDate: '2026-05-10', venue: null }],
      calendar: [
        { start: '2026-05-09T12:00:00Z', end: '2026-05-09T13:00:00Z', dateOnly: false, event: 'Hockenheim', session: 'Race 1', round: 1 },
        { start: '2026-05-10T12:00:00Z', end: '2026-05-10T13:00:00Z', dateOnly: false, event: 'Hockenheim', session: 'Race 2', round: 1 },
      ],
      results: [{ round: 1, name: 'Hockenheim', date: '2026-05-09', sessions: [{ label: 'Race 1', tables: [{ title: 'Race 1', columns: ['Pos', 'Driver', 'Team', 'Time', 'Pts'], rows: [['1', 'Winner', 'Team', '1:00:00.000', '25']] }] }] }],
    };
    const run = (d: SeriesData, at: string) => seriesList([d], new Date(at)).body.match(/<span>(\d+) of 1 rounds run<\/span>/)?.[1];
    // Saturday night: Race 1 is in, Race 2 still to come, so the round stays Next and in Racing this weekend.
    expect(run(dtm, '2026-05-09T20:00:00Z')).toBe('0');
    expect(run(dtm, '2026-05-10T14:00:00Z')).toBe('1');
    // A feed with nothing yet, and an American evening race ending after midnight UTC (the round's local date is the
    // 10th): it reads run from the UTC day after the race ended, never while the race is still on.
    const lagging: SeriesData = { ...dtm, results: [], calendar: [dtm.calendar![0], { ...dtm.calendar![1], start: '2026-05-10T23:40:00Z', end: '2026-05-11T02:10:00Z' }] };
    expect(run(lagging, '2026-05-11T00:30:00Z')).toBe('0');
    expect(run(lagging, '2026-05-11T23:00:00Z')).toBe('0');
    expect(run(lagging, '2026-05-12T00:30:00Z')).toBe('1');
  });

  it('reads a Saturday round This weekend from the Friday too, and caps a group at four columns', () => {
    const sat = seriesList([{ ...base, slug: 'nls', name: 'NLS', category: 'endurance', colour: '#f59e0b', order: 10, rounds: [{ round: 1, name: 'NLS 1', startDate: '2026-05-09', endDate: '2026-05-09', venue: null }], results: [] }], now).body;
    expect(sat).toContain('<span class="pd-wk" data-from="2026-05-08" data-to="2026-05-09" data-on="This weekend">Next</span>');
    const five = seriesList(Array.from({ length: 5 }, (_, i) => ({ ...base, slug: `s${i}`, name: `S${i}`, category: 'stock', colour: '#123456', order: i, rounds: rounds(1, '06'), results: [] })), now).body;
    expect(five).toContain('<div class="pd-sx-type pd-sx-span-4" data-type="stock"><h3>Stock cars <small>5</small></h3><div class="pd-sx-grid pd-sx-cols-4">');
  });

  it('dates a one-day round once, and reads it This weekend from that weekend’s Friday', () => {
    const day = seriesList([{ ...base, slug: 'nascar-cup', name: 'NASCAR Cup', category: 'stock', colour: '#facc15', order: 8, rounds: [{ round: 1, name: 'YellaWood 500', startDate: '2026-05-10', endDate: '2026-05-10', venue: null }], results: [] }], now).body;
    expect(day.match(/<span>10 May<\/span>/g)).toHaveLength(2);
    expect(day).not.toContain('10–10 May');
    // A Sunday race: the card's label from Friday 8 May, the weekend card on its own date.
    expect(day).toContain('<span class="pd-wk" data-from="2026-05-08" data-to="2026-05-10" data-on="This weekend">Next</span>');
    // The countdown counts to the race's own day, the Sunday.
    expect(day).toContain('<span class="pd-sx-in" data-pd-days="2026-05-10" hidden></span>');
    expect(day).toContain('<article class="pd-sx-wk" data-from="2026-05-10" data-to="2026-05-10"');
  });

  it('keeps feed and content text as text and a bad colour out of the style, and writes the same page all day', () => {
    expect(b).toContain('NLS &lt;b&gt;Nürburgring&lt;/b&gt;');
    expect(card('nls')).toContain('style="--t:#9aa3b2"');
    const odd = seriesList(
      [
        { ...base, slug: 'x1', name: 'X', category: 'rally', colour: '#123456', order: 1, rounds: [{ round: 1, name: 'Rally <i>One</i>', startDate: '2026-05-08', endDate: '2026-05-10', venue: null }], results: [] },
        { ...base, slug: 'x2', name: 'Y', category: 'rally', colour: '#123456', order: 2, rounds: [], results: null, champion: 'Ann <b>Bee</b>', calendar: [{ start: '2026-05-16T14:00:00Z', end: '2026-05-17T14:00:00Z', dateOnly: false, event: 'Y', session: 'Race', round: null }] },
      ],
      now,
    ).body;
    expect(odd).toContain('Rally &lt;i&gt;One&lt;/i&gt;');
    expect(odd).toContain('Ann &lt;b&gt;Bee&lt;/b&gt;');
    expect(odd).not.toMatch(/<i>One<\/i>|<b>Bee<\/b>/);
    vi.useFakeTimers();
    try {
      // The wall clock after F1's round 2 has ended: a page reading it instead of `now` would count that round run.
      vi.setSystemTime(new Date('2026-05-12T12:00:00Z'));
      expect(seriesList(all, new Date('2026-05-05T23:59:00Z')).body).toBe(b);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('prose', () => {
  it('reads paragraphs, "## " heads and bold, and nothing else', () => {
    expect(prose('A [link](https://x) and _em_.\n\n## Head\n\nB')).toBe('<p>A [link](https://x) and _em_.</p><h3>Head</h3><p>B</p>');
  });
});

describe('categorySlug', () => {
  it('writes the slug WordPress gives a category of that name', () => {
    expect(categorySlug('Formula 1')).toBe('formula-1');
    expect(categorySlug('MotoGP')).toBe('motogp');
    expect(categorySlug('ADAC Ravenol 24h Nürburgring')).toBe('adac-ravenol-24h-nurburgring');
  });
});

describe("a series' setting: only the pages it lists (O33)", () => {
  // Formula 1's data under another slug, with its Standings built and nothing else.
  const f2: SeriesData = { ...f1, slug: 'f2', name: 'Formula 2', sites: { ...SITES, f2: { family: 'A', pages: ['standings'] } } };

  it('builds only the pages listed', () => {
    expect(seriesFamily(f2).map(p => p.path)).toEqual(['/series/f2/', '/series/f2/standings/']);
  });

  it('greys the tabs it does not build and never links to them', () => {
    const b = seriesOverview(f2).body;
    expect(b).toContain('<a href="/series/f2/standings/">Standings</a><span class="is-off">Results</span><span class="is-off">Champions</span>');
    expect(b).toContain('<a href="/series/f2/standings/">All 12 →</a>');
    expect(b).not.toContain('/series/f2/results/');
    expect(b).not.toContain('/series/f2/2026/');
    // No weekend pages, no season's page: the heads as before.
    expect(b).toContain('<div class="pd-sh"><h2>Season</h2><p><a href="/calendar/#f2">Full calendar →</a></p></div>');
    expect(seriesResults({ ...f2, sites: { f2: { family: 'A', pages: ['results'] } } }).body).toContain('<div class="pd-sh"><h2>Results</h2><p>2026 · 1 of 3 rounds run · the latest first</p></div>');
    // A finished round without a weekend page or a Results page opens its month on the Calendar.
    expect(b).toContain('<a class="pd-sr-tile" href="/calendar/2026-09/#f2"><small>R1</small><b>Singapore</b>');
    const list = seriesList([{ ...f2, category: 'formula', colour: '#38bdf8' }], new Date('2026-10-20T00:00:00Z')).body;
    expect(list).toContain('<b><a href="/series/f2/">Formula 2</a></b>');
    expect(list).toContain('<a href="/series/f2/standings/">Standings</a><span class="is-off">Results</span><span class="is-off">Champions</span>');
  });

  it("folds each round as its family counts the weekend's points, Formula 1's by default", () => {
    const listed: SeriesData = { ...f2, sites: { f2: { family: 'A', pages: ['results'] } } };
    const kit = { weekendPages: () => [], resultsFold: (d: SeriesData, r: ResultRound) => `<p class="fold">${d.slug} round ${r.round}</p>` };
    const folded = seriesFamily(listed, kit).find(p => p.path === '/series/f2/results/')?.body ?? '';
    expect(folded).toContain('<div class="pd-rs-fold"><p class="fold">f2 round 1</p></div>');
    expect(folded).not.toContain('pd-wk-pts');
    expect(seriesResults(listed).body).toContain('<div class="pd-rs-fold"><table class="pd-wk-tbl pd-wk-pts">');
  });

  it("draws the Overview's standings block as its family does, Formula 1's by default", () => {
    const kit = { weekendPages: () => [], overviewStandings: (d: SeriesData) => `<section class="by-class">${d.slug}</section>` };
    const own = seriesFamily(f2, kit)[0].body;
    expect(own).toContain('<section class="by-class">f2</section>');
    expect(own).not.toContain('pd-sr-two');
    expect(seriesFamily(f2, { ...kit, overviewStandings: () => '' })[0].body).not.toContain('pd-sr-two');
    expect(seriesFamily(f2)[0].body).toContain('<section class="pd-sr-sec pd-sr-two">');
  });

  it('draws the Standings and Champions pages as its family does where its kit has them, Formula 1’s otherwise (O34)', () => {
    const listed: SeriesData = { ...f2, sites: { f2: { family: 'A', pages: ['standings', 'champions'] } } };
    const own = (what: string) => (d: SeriesData) => ({ path: `/series/${d.slug}/${what}/`, title: what, body: `<p class="by-class">${what}</p>` });
    const kit = { weekendPages: () => [], standingsPage: own('standings'), championsPage: own('champions') };
    const pages = new Map(seriesFamily(listed, kit).map(p => [p.path, p.body]));
    expect(pages.get('/series/f2/standings/')).toBe('<p class="by-class">standings</p>');
    expect(pages.get('/series/f2/champions/')).toBe('<p class="by-class">champions</p>');
    // Without them, the pages are Formula 1's, as they were before the hook.
    const plain = new Map(seriesFamily(listed, { weekendPages: () => [] }).map(p => [p.path, p.body]));
    expect(plain.get('/series/f2/standings/')).toBe(seriesStandings(listed).body);
    expect(plain.get('/series/f2/champions/')).toBe(seriesChampions(listed).body);
    // A page the setting does not list is not built, whatever the kit draws.
    expect(seriesFamily({ ...f2, sites: { f2: { family: 'A', pages: [] } } }, kit).map(p => p.path)).toEqual(['/series/f2/']);
  });
});

// ── A race that classifies cars (family C, O34) ──────────────────────────────

describe('a race that classifies cars, a crew to a car (O34)', () => {
  // WEC's Fuji race as #1194's fetch step stores it (a local fill of paddock-data, 12 Nov, from fiawec.com), cut to its
  // first rows: a table a class, the top class first, C2's columns.
  const crewRace: ResultRound = {
    round: 1,
    name: '6 Hours of Fuji',
    date: '2026-09-27',
    sessions: [
      {
        label: 'Race',
        tables: [
          {
            title: 'Hypercar',
            columns: ['Pos', 'No.', 'Crew', 'Team', 'Laps', 'Time', 'Gap'],
            rows: [
              ['1', '8', 'Brendon Hartley, Ryo Hirakawa, Sébastien Buemi', 'TOYOTA RACING', '203', '6:01:01.299', ''],
              ['2', '36', 'Jules Gounon, Victor Martins', 'Alpine Endurance Team', '203', '6:01:01.890', '0.591'],
            ],
          },
          { title: 'LMGT3', columns: ['Pos', 'No.', 'Crew', 'Team', 'Laps', 'Time', 'Gap'], rows: [['1', '32', 'Darren Leung, Sean Gelael, Augusto Farfus', 'Team WRT', '187', '6:01:38.504', '']] },
        ],
      },
    ],
  };
  /** The same race with its winning row replaced. */
  const won = (row: string[]): ResultRound => ({ ...crewRace, sessions: [{ label: 'Race', tables: [{ ...crewRace.sessions[0].tables[0], rows: [row] }] }] });
  const wec: SeriesData = { ...f1, slug: 'wec', name: 'FIA WEC', results: [crewRace], sites: { wec: { family: 'C', pages: ['results', 'weekends'] } } };

  it('names the crew, the team and the car of the top class, a driver race no car', () => {
    expect(raceWins(wec).get(1)).toEqual({ round: 1, title: '6 Hours of Fuji', date: '2026-09-27', winner: 'Brendon Hartley, Ryo Hirakawa, Sébastien Buemi', team: 'TOYOTA RACING', margin: '', car: '8' });
    expect(raceWins(f1).get(1)).not.toHaveProperty('car');
  });

  it('counts the round as run and names the car, not the crew, wherever a winner is shown', () => {
    const o = seriesOverview(wec).body;
    expect(o).toContain('<p>2026 season · 3 rounds · 1 run · ');
    // The car beside its team on the Last race card and a Results row; the car with its team on a tile, as the plan for
    // family C's pages (12 Nov) has it.
    expect(o).toContain('<span class="pd-sr-win" style="--t:#9aa3b2"><b>#8</b></span> <span class="pd-mut">TOYOTA RACING</span>');
    expect(o).toContain('<span class="pd-sr-win" style="--t:#9aa3b2"><b>#8 TOYOTA RACING</b>27 Sep</span>');
    const results = seriesResults(wec).body;
    expect(results).toContain('<span class="pd-rs-win"><i class="pd-tc" style="--t:#9aa3b2"></i><b>#8</b><small>TOYOTA RACING</small></span>');
    // Every class's cars, not the top class's alone.
    expect(results).toContain('<a class="pd-rs-all" href="/series/wec/2026/round-1/">All 3 and every session on the weekend page →</a>');
  });

  it('counts a race whose crew was not read by its car: a WEC crew is whole or empty', () => {
    const unread = { ...wec, results: [won(['1', '8', '', 'TOYOTA RACING', '203', '6:01:01.299', ''])] };
    expect(raceWins(unread).get(1)).toMatchObject({ winner: '', team: 'TOYOTA RACING', car: '8' });
    const o = seriesOverview(unread).body;
    expect(o).toContain('<p>2026 season · 3 rounds · 1 run · ');
    expect(o).toContain('<b>#8 TOYOTA RACING</b>27 Sep</span>');
  });

  it('keeps no car for a race that classifies drivers, whatever its other columns', () => {
    const numbered: ResultRound = { ...crewRace, sessions: [{ label: 'Race', tables: [{ title: 'Race', columns: ['Pos', 'No.', 'Driver', 'Team', 'Time'], rows: [['1', '1', 'Max Verstappen', 'Red Bull Racing', '1:42:00.785']] }] }] };
    expect(raceWins({ ...f1, results: [numbered] }).get(1)).toEqual({ round: 1, title: '6 Hours of Fuji', date: '2026-09-27', winner: 'Max Verstappen', team: 'Red Bull Racing', margin: '' });
  });

  it("keeps a feed's car, crew and team as text", () => {
    const odd = { ...wec, results: [won(['1', '<8>', '<i>X</i> & Y', 'T&C "q"', '1', '1:00.000', ''])] };
    const o = seriesOverview(odd).body;
    const results = seriesResults(odd).body;
    expect(o).toContain('<b>#&lt;8&gt;</b></span> <span class="pd-mut">T&amp;C &quot;q&quot;</span>');
    expect(o).toContain('<b>#&lt;8&gt; T&amp;C &quot;q&quot;</b>27 Sep</span>');
    expect(results).toContain('<b>#&lt;8&gt;</b><small>T&amp;C &quot;q&quot;</small>');
    expect(o + results).not.toContain('<i>X</i>');
  });
});

// ── Family A's words and races on the shared pages (O33's PR 3) ──────────────

describe("a family's words and races on the shared pages (family A, O33), Formula 1's by default", () => {
  const rider = (pos: string, name: string, team: string, time: string, pts: string): string[] => [pos, name, team, time, pts];
  const race = (label: string, rows: string[][]) => ({ label, tables: [{ title: label, columns: ['Pos', 'Rider', 'Team', 'Time', 'Pts'], rows }] });
  const OFF = { session: 'Race', note: 'The Grand Prix was called off: poor visibility for the medical helicopter.', source: 'https://www.motogp.com/en/news' };
  const moto: SeriesData = {
    slug: 'motogp',
    name: 'MotoGP',
    season: 2026,
    sites: {
      motogp: {
        family: 'A',
        pages: ['results', 'standings', 'champions', 'weekends'],
        champions: { footnote: 'The top class raced 500cc two-strokes & <more> until 2001.', door: { href: '/series/wsbk/champions/', title: 'WorldSBK champions', line: "Since 1988, the world's production bikes." } },
      },
      wsbk: { family: 'A', pages: ['champions'] },
    },
    standings: [
      { title: 'Riders', columns: ['Pos', 'Rider', 'Team', 'Pts'], rows: [['1', 'Marc Márquez', 'Ducati Lenovo Team', '49'], ['2', 'Jorge Martín', 'Aprilia Racing', '29'], ['3', 'Ai Ogura', 'Trackhouse', '9']] },
      { title: 'Manufacturers', columns: ['Pos', 'Manufacturer', 'Pts'], rows: [['1', 'Ducati', '49'], ['2', 'Aprilia', '29']] },
    ],
    results: [
      {
        round: 1,
        name: 'Thailand',
        date: '2026-03-01',
        sessions: [
          race('Sprint', [rider('1', 'Jorge Martín', 'Aprilia Racing', '19:00.000', '12'), rider('2', 'Marc Márquez', 'Ducati Lenovo Team', '+0.5', '9')]),
          race('Grand Prix', [rider('1', 'Marc Márquez', 'Ducati Lenovo Team', '40:00.000', '25'), rider('2', 'Jorge Martín', 'Aprilia Racing', '+1.2', '20')]),
        ],
      },
      { round: 2, name: 'Australia', date: '2026-10-25', sessions: [race('Sprint', [rider('1', 'Marc Márquez', 'Ducati Lenovo Team', '19:09.411', '12'), rider('2', 'Ai Ogura', 'Trackhouse', '+0.509', '9')])] },
    ],
    calendar: [
      { start: '2026-11-28T14:00:00Z', end: '2026-11-28T14:30:00Z', dateOnly: false, event: 'Valencian Grand Prix', session: 'Sprint', round: 3 },
      { start: '2026-11-29T13:00:00Z', end: '2026-11-29T14:00:00Z', dateOnly: false, event: 'Valencian Grand Prix', session: 'Race', round: 3 },
    ],
    rounds: [
      { round: 1, name: 'Thai Grand Prix', startDate: '2026-02-27', endDate: '2026-03-01', venue: 'Chang International Circuit' },
      { round: 2, name: 'Australian Grand Prix', startDate: '2026-10-23', endDate: '2026-10-25', venue: 'Phillip Island', calledOff: [OFF] },
      { round: 3, name: 'Valencian Grand Prix', startDate: '2026-11-27', endDate: '2026-11-29', venue: 'Circuit Ricardo Tormo' },
    ],
    teams: [
      { name: 'Ducati Lenovo Team', colour: '#CC0000', drivers: [{ name: 'Marc Márquez' }] },
      { name: 'Aprilia Racing', colour: '#9C1B26', drivers: [{ name: 'Jorge Martín' }] },
    ],
  };
  const raceName = (_d: SeriesData, label: string, short?: boolean): string => (label === 'Grand Prix' || label === 'Race' ? (short ? 'GP' : 'Grand Prix') : label);
  const titleOf = (body: string): string => /<section class="pd-fa-title"[\s\S]*?<\/section>/.exec(body)?.[0] ?? '';

  it('raceWins: a round whose race rounds.json calls off rests on its Sprint, run but no win', () => {
    const wins = raceWins(moto);
    expect(wins.get(2)).toEqual({ round: 2, title: 'Australia', date: '2026-10-25', winner: 'Marc Márquez', team: 'Ducati Lenovo Team', margin: '0.509', only: 'Sprint' });
    expect(wins.get(1)?.only).toBeUndefined();
    // A Sprint alone without a called-off race is a Saturday, not a round run.
    expect(raceWins({ ...moto, rounds: moto.rounds?.map(r => ({ ...r, calledOff: [] })) }).has(2)).toBe(false);
    // A session called off that is no race (WEC's qualifying at Fuji) leaves the round as it was.
    expect(raceWins({ ...moto, rounds: moto.rounds?.map(r => ({ ...r, calledOff: [{ ...OFF, session: 'Qualifying' }] })) }).has(2)).toBe(false);
    // The band counts it run; the Standings count its winner's one Grand Prix, not the Sprint.
    expect(seriesOverview(moto).body).toContain('<p>2026 season · 3 rounds · 2 run · ');
    expect(seriesStandings(moto, { person: 'Rider', tables: true }).body).toContain('<span class="pt">49</span><span class="g">—</span><span class="w">1</span>');
  });

  it("the Overview's tile names the race the round rests on where its date stands, with the family's names", () => {
    expect(seriesOverview(moto, undefined, raceName).body).toContain('<span class="pd-sr-win" style="--t:#CC0000"><b>MAR</b>Sprint</span>');
    expect(seriesOverview(moto).body).toContain('<span class="pd-sr-win" style="--t:#CC0000"><b>MAR</b>25 Oct</span>');
  });

  it("the Results rows: each earlier race's winner after the team, the called-off round by its Sprint, no Sprint tag", () => {
    const body = seriesResults(moto, undefined, raceName).body;
    expect(body).toContain('<b>Sprint: Marc Márquez</b><small>Ducati Lenovo Team · GP called off</small>');
    expect(body).toContain('<b>Marc Márquez</b><small>Ducati Lenovo Team · Sprint: Martín</small>');
    expect(body).not.toContain('<em>Sprint</em>');
    expect(body).toContain('2 of 3 rounds run');
    // Formula 1's words without the names: the round 2 row stands on its Sprint, the Sprint tag stays.
    const plain = seriesResults(moto).body;
    expect(plain).toContain('<b>Marc Márquez</b><small>Ducati Lenovo Team</small>');
    expect(plain).toContain(' · <em>Sprint</em>');
  });

  it("the Overview's standings block: the rider's word, and a table of manufacturers without wins", () => {
    const block = standingsBlock(moto, { person: 'Rider' });
    expect(block).toContain('<div class="pd-sr-th"><span></span><span>Rider</span><span>Pts</span><span>Wins</span></div>');
    expect(block).toContain('<div class="pd-sr-th"><span></span><span>Manufacturer</span><span>Pts</span><span></span></div>');
    expect(block).toContain('<span class="pd-pt">49</span><span class="pd-w"></span></li>');
    expect(block).toContain('<span class="pd-pt">49</span><span class="pd-w">1 win</span></li>');
    const counted = standingsBlock(moto, { wins: () => ({ driver: name => (name === 'Jorge Martín' ? 2 : 0), team: () => 0 }) });
    expect(counted).toContain('<span class="pd-pt">29</span><span class="pd-w">2 wins</span></li>');
  });

  it("Standings: the rider's word, the family's points left, each table after the first under its own name, no teammates", () => {
    const body = seriesStandings(moto, { person: 'Rider', tables: true, left: () => ({ points: 37, scales: ['one Grand Prix at 25', 'one Sprint at 12'] }) }).body;
    expect(body).toContain('<p>37 points left: one Grand Prix at 25, one Sprint at 12. A bar is how much of that a rider needs just to draw level.</p>');
    expect(body).toContain('<p class="pd-st-sum">Two riders are still in it on paper. Ogura is out by 3 points.</p>');
    expect(body).toContain('<button type="button" data-pd-st="drivers">Riders</button><button type="button" data-pd-st="constructors">Manufacturers</button>');
    expect(body).toContain('<span>Pos</span><span></span><span>Rider</span><span></span><span>Pts</span>');
    expect(body).toContain('<h3 class="pd-st-ch">Manufacturers</h3><div class="pd-st-th c"><span>Pos</span><span></span><span>Manufacturer</span><span>Pts</span><span>Gap</span><span></span></div>');
    expect(body).toContain('The dashed line marks the last rider who can still mathematically win.');
    expect(body).not.toContain('Teammates');
    expect(body).not.toContain('Constructors:');
  });

  it('Standings: once no points are left, the title box names the champion champions.json names', () => {
    const notes = { '2026': { clinched: 'Race 2, Hockenheimring, 11 October 2026, the last race of the season', note: 'n' } };
    const crowned: SeriesData = { ...moto, champions: { seasons: [{ year: 2026, driver: 'Marc Márquez', constructor: 'Ducati', constructorChampion: 'Ducati' }], notes, records: null, historic: {}, names: null } };
    const over = (d: SeriesData) => seriesStandings(d, { person: 'Rider', tables: true, left: () => ({ points: 0, scales: [] }), title: { teams: "Constructors'" } }).body;
    expect(titleOf(over(crowned))).toBe(
      '<section class="pd-fa-title" style="--t:#CC0000"><h3>The 2026 title</h3><p class="pd-fa-champ"><b>Marc Márquez</b> is the 2026 champion, 20 points clear of Jorge Martín. Clinched in Race 2 at the Hockenheimring on 11 October, the last race of the season.</p>' +
        '<p>Constructors&#39; champion: Ducati.</p><a class="pd-fa-how" href="/series/motogp/champions/">How it was won →</a></section>',
    );
    expect(over(crowned)).not.toContain('Who can still win it');
    // Before champions.json has the row, or where it names another, the top two without the word.
    expect(titleOf(over(moto))).toBe(
      '<section class="pd-fa-title" style="--t:#CC0000"><h3>The 2026 title</h3><p>No points left: the season is over.</p><p class="pd-fa-champ"><b>Marc Márquez</b> finished on top, 20 points clear of Jorge Martín.</p></section>',
    );
    expect(titleOf(over({ ...crowned, champions: { ...crowned.champions!, seasons: [{ year: 2026, driver: 'Jorge Martín', constructor: 'Aprilia' }] } }))).toContain('finished on top');
    // Formula 1's page keeps its box: no title option.
    expect(seriesStandings({ ...crowned, standings: [moto.standings![0]] }, { left: () => ({ points: 0, scales: [] }) }).body).toContain('<p>No points left: the season is over.</p><ol>');
  });

  it('clinchedLine: where the title was clinched, as the operator worded it on 24 Nov', () => {
    expect(clinchedLine('Feature Race 2, Madrid, 13 September 2026, the last race of the season')).toBe('Clinched in Feature Race 2 at Madrid on 13 September, the last race of the season.');
    expect(clinchedLine('Race 2, Cremona, 27 September 2026, with six races to spare')).toBe('Clinched in Race 2 at Cremona on 27 September with six races to spare.');
    expect(clinchedLine('Race 2, Hockenheimring, 11 October 2026, the last race of the season')).toBe('Clinched in Race 2 at the Hockenheimring on 11 October, the last race of the season.');
    expect(clinchedLine('Race 1, Assen, 19 April 2026')).toBe('Clinched in Race 1 at Assen on 19 April.');
    expect(clinchedLine('at the final round')).toBe('Clinched: at the final round.');
  });

  it("Champions: the family's words, its footnote and its door from its content, the rider's marks", () => {
    const seasons = [
      { year: 2025, driver: 'Marc Márquez', constructor: 'Ducati', constructorChampion: 'Ducati', points: 545, runnerUp: 'Álex Márquez', runnerUpPoints: 467 },
      { year: 1949, driver: 'Leslie Graham', constructor: 'AJS', constructorChampion: 'AJS', points: 30, runnerUp: 'Nello Pagani', runnerUpPoints: 29 },
    ];
    const d: SeriesData = { ...moto, champions: { seasons, notes: null, records: null, historic: {}, names: null } };
    const body = seriesChampions(d, { person: 'rider', title: 'constructors', team: 'manufacturer', left: () => 62 }).body;
    expect(body).toContain("Every riders' champion since 1949 and every constructors' champion since 1949, year by year: 2 seasons, 2 different riders.");
    expect(body).toContain('<a href="#pd-ch-1949" data-dec="1940s">1949: constructors\' title</a>');
    expect(body).toContain("The constructors' championship begins: from here the last column names the constructors' champion.");
    expect(body).toContain("<th>Constructors' champion</th>");
    expect(body).toContain('<h2>Most successful manufacturers</h2><p class="pd-mut">Riders\' titles since 1949, counted by the champion\'s manufacturer; constructors\' titles since 1949.</p>');
    expect(body).toContain("<h3>Most riders' titles</h3>");
    expect(body).toContain("Constructors' champion: <b>Ducati</b>");
    expect(body).toContain('<p class="pd-ch-foot">The top class raced 500cc two-strokes &amp; &lt;more&gt; until 2001. ×2, ×3: the rider\'s second, third title. Orange margin: five points or fewer.</p>');
    expect(body).toContain('leads by 20 with 62 points left.');
    expect(body).toContain('<a class="pd-ch-door" href="/series/wsbk/champions/"><small>/series/wsbk/champions/</small><b>WorldSBK champions</b><span>Since 1988, the world&#39;s production bikes.</span><em>Open →</em></a>');
    expect(body).not.toContain('Formula 2 champions');
    // Without the series' own words: no history line, and the door to Formula 2's.
    const bare = seriesChampions({ ...d, sites: { motogp: { family: 'A', pages: ['champions'] } } }).body;
    expect(bare).toContain('<p class="pd-ch-foot">×2, ×3: the driver\'s second, third title.');
    expect(bare).toContain('<span class="pd-ch-door is-off"><small>/series/f2/champions/</small><b>Formula 2 champions</b>');
  });

  it("Standings: a session kept beside the races that pays (DTM's qualifying) counts where it ran", () => {
    const q = (label: string, rows: string[][]) => ({ label, tables: [{ title: label, columns: ['Pos', 'Driver', 'Team', 'Time', 'Pts'], rows }] });
    const dtm: SeriesData = {
      ...moto,
      slug: 'dtm',
      name: 'DTM',
      sites: { dtm: { family: 'A', pages: ['standings'] } },
      // The table counts Qualifying 1 and Race 1, not yet Qualifying 2 and Race 2.
      standings: [{ title: 'Drivers', columns: ['Pos', 'Driver', 'Team', 'Pts'], rows: [['1', 'Maro Engel', 'Winward', '28'], ['2', 'Lucas Auer', 'Landgraf', '20']] }],
      results: [
        {
          round: 1,
          name: 'Red Bull Ring',
          date: '2026-04-26',
          sessions: [q('Race 1', [['1', 'Maro Engel', 'Winward', '50:00.000', '25'], ['2', 'Lucas Auer', 'Landgraf', '+1.0', '20']]), q('Race 2', [['1', 'Lucas Auer', 'Landgraf', '50:00.000', '25'], ['2', 'Maro Engel', 'Winward', '+2.0', '20']])],
          others: [
            q('Qualifying 2', [['1', 'Lucas Auer', 'Landgraf', '1:24.000', '3']]),
            q('Qualifying 1', [['1', 'Maro Engel', 'Winward', '1:24.500', '3']]),
            { label: 'Free Practice 1', tables: [{ title: 'Free Practice 1', columns: ['Pos', 'Driver', 'Team', 'Time'], rows: [['1', 'Lucas Auer', 'Landgraf', '1:25.000']] }] },
          ],
        },
      ],
      calendar: [
        { start: '2026-04-25T07:40:00Z', end: '2026-04-25T08:00:00Z', dateOnly: false, event: 'Red Bull Ring', session: 'Qualifying 1', round: 1 },
        { start: '2026-04-25T11:30:00Z', end: '2026-04-25T12:30:00Z', dateOnly: false, event: 'Red Bull Ring', session: 'Race 1', round: 1 },
        { start: '2026-04-26T07:30:00Z', end: '2026-04-26T07:50:00Z', dateOnly: false, event: 'Red Bull Ring', session: 'Qualifying 2', round: 1 },
        { start: '2026-04-26T11:30:00Z', end: '2026-04-26T12:30:00Z', dateOnly: false, event: 'Red Bull Ring', session: 'Race 2', round: 1 },
      ],
      rounds: [{ round: 1, name: 'Red Bull Ring Round', startDate: '2026-04-24', endDate: '2026-04-26', venue: 'Red Bull Ring' }],
    };
    // As of the table the round has run Qualifying 1 and Race 1: Race 1's winner holds the round's win, not Race 2's.
    const body = seriesStandings(dtm, { tables: true }).body;
    expect(body).toContain('<span class="pt">28</span><span class="g">—</span><span class="w">1</span></li>');
    expect(body).toContain('<span class="pt">20</span><span class="g">−8</span><span class="w"></span></li>');
  });
});

describe('a race called off, or ended with no result (O37)', () => {
  // The NLS's 2026 as rounds.json and the race results hold it, cut down: its first race called off in the snow, its
  // second won, a later one stopped and not resumed, the last still to run.
  const source = 'https://www.nuerburgring-langstrecken-serie.de/language/en/2026/03/14/opening-race-cancelled-for-safety-reasons/';
  const nls: SeriesData = {
    slug: 'nls',
    name: 'NLS Nürburgring',
    season: 2026,
    sites: { nls: { family: 'D', pages: ['results', 'weekends'] } },
    standings: null,
    calendar: [],
    rounds: [
      {
        round: 1,
        name: '71st ADAC Westfalenfahrt',
        startDate: '2026-03-14',
        endDate: '2026-03-14',
        venue: null,
        calledOff: [
          { session: 'Qualifying (NLS1 71st ADAC Westfalenfahrt)', note: 'Low temperatures and snowfall delayed the start of qualifying, and the day was then called off.', source },
          { session: 'Race 4h (NLS1 71st ADAC Westfalenfahrt)', note: 'The race was called off: the tyre manufacturers advised against holding it in the low temperatures.', source },
        ],
      },
      { round: 2, name: '58th ADAC Barbarossapreis', startDate: '2026-03-21', endDate: '2026-03-21', venue: null },
      {
        round: 3,
        name: 'ADAC 24h Qualifiers — Saturday',
        startDate: '2026-04-18',
        endDate: '2026-04-18',
        venue: null,
        noResults: [{ session: 'Race 4h (NLS4 ADAC 24h Qualifiers — Saturday evening)', note: 'Race control halted the race after a serious accident, and it did not resume', source }],
      },
      { round: 4, name: '2nd NLS Sportwarte-Trophy', startDate: '2026-10-10', endDate: '2026-10-10', venue: null },
    ],
    results: [
      {
        round: 2,
        name: '58th ADAC Barbarossapreis',
        date: '2026-03-21',
        sessions: [
          {
            label: 'Race',
            tables: [
              {
                title: 'Race',
                columns: ['Pos', 'No.', 'Crew', 'Team', 'Class', 'Laps', 'Time'],
                rows: [
                  ['1', '99', 'Dan Harper, Jordan Pepper', 'ROWE RACING', 'SP9 Pro', '29', '4:05:52.852'],
                  ['2', '44', 'Tim Heinemann, Sven Müller', 'Falken Motorsports', 'SP9 Pro', '29', '+1.168'],
                ],
              },
            ],
          },
        ],
      },
    ],
  };

  it('is never the round to come: the next is the first still to run', () => {
    const body = seriesOverview(nls).body;
    expect(body).toContain('>next: round 4</span>');
    expect(body).not.toContain('next: round 1');
    expect(body).toContain('<span>Round 4 · <span class="pd-wk"');
    expect(seriesResults(nls).body).toContain('>next: round 4</span>');
    for (const page of [seriesStandings(nls), seriesChampions(nls)]) {
      expect(page.body, page.path).toContain('>next: round 4</span>');
      expect(page.body, page.path).not.toContain('next: round 1');
    }
    // A margin in seconds says so.
    expect(body).toContain('<span class="pd-mut">ROWE RACING · won by 1.168 s</span>');
  });

  it('says on its tiles which, called off hatched', () => {
    const body = seriesOverview(nls).body;
    expect(body).toContain('<a class="pd-sr-tile is-off" href="/series/nls/2026/round-1/"><small>R1</small><b>71st ADAC Westfalenfahrt</b><span class="pd-sr-when">Called off · 14 Mar</span></a>');
    expect(body).toContain('<a class="pd-sr-tile" href="/series/nls/2026/round-3/"><small>R3</small><b>ADAC 24h Qualifiers — Saturday</b><span class="pd-sr-when">No result · 18 Apr</span></a>');
    const season = seasonPage(nls, 2026).body;
    expect(season).toContain('<a class="pd-sn-t is-off" href="/series/nls/2026/round-1/"><small>Round 1 · 14 Mar</small><b>71st ADAC Westfalenfahrt</b><span>Called off</span></a>');
    expect(season).toContain('<a class="pd-sn-t" href="/series/nls/2026/round-3/"><small>Round 3 · 18 Apr</small><b>ADAC 24h Qualifiers — Saturday</b><span>No result</span></a>');
    expect(season).toContain('<a class="pd-sn-t is-now" href="/series/nls/2026/round-4/">');
  });

  it('has its row on the Results page, its race note in the fold, each in round order', () => {
    const body = seriesResults(nls).body;
    const rows = [...body.matchAll(/<details class="pd-rs-row" id="r(\d+)"/g)].map(m => Number(m[1]));
    expect(rows).toEqual([3, 2, 1]);
    expect(body).toContain('<span class="pd-rs-win"><b>No result</b></span><a class="pd-rs-go" href="/series/nls/2026/round-3/">See weekend →</a>');
    expect(body).toContain('<p class="pd-wk-note">Race control halted the race after a serious accident, and it did not resume.</p>');
    expect(body).toContain('<span class="pd-rs-win"><b>Called off</b></span>');
    expect(body).toContain('<p class="pd-wk-note">The race was called off: the tyre manufacturers advised against holding it in the low temperatures.</p>');
    expect(body).not.toContain('snowfall');
    // The latest row opens, whichever it is.
    expect(body).toContain('<details class="pd-rs-row" id="r3" style="--t:#9aa3b2" open>');
  });

  it("ends a round's fold as its family's kit says, else with every session on the weekend page", () => {
    expect(seriesResults(nls).body).toContain('<a class="pd-rs-all" href="/series/nls/2026/round-2/">All 2 and every session on the weekend page →</a>');
    const own = seriesResults(nls, undefined, undefined, (_d, r, page) => `<a class="pd-rs-all" href="${page}">Round ${r.round}'s race day →</a>`).body;
    expect(own).toContain('<a class="pd-rs-all" href="/series/nls/2026/round-2/">Round 2\'s race day →</a>');
    expect(own).not.toContain('every session on the weekend page');
    expect(seriesResults(nls, undefined, undefined, () => '').body).not.toContain('pd-rs-all');
  });

  it("leaves a round that rests on another race as any round won (MotoGP's round 18)", () => {
    const rested: SeriesData = {
      ...nls,
      results: [...(nls.results ?? []), { round: 1, name: '71st ADAC Westfalenfahrt', date: '2026-03-14', sessions: [{ label: 'Sprint', tables: [{ title: 'Sprint', columns: ['Pos', 'Driver', 'Team', 'Time'], rows: [['1', 'Marc Márquez', 'Ducati Lenovo Team', '20:00.000']] }] }] }],
    };
    const body = seriesOverview(rested).body;
    expect(body).not.toContain('Called off · 14 Mar');
    expect(body).toContain('<a class="pd-sr-tile" href="/series/nls/2026/round-1/"><small>R1</small>');
    const results = seriesResults(rested).body;
    expect(results.match(/id="r1"/g)).toHaveLength(1);
    expect(results).not.toContain('<b>Called off</b>');
    expect(seasonPage(rested, 2026).body).not.toContain('pd-sn-t is-off');
  });

  it("takes a sprint called off for no more than that: the round's race is still to come", () => {
    const sprintOff: SeriesData = { ...nls, rounds: (nls.rounds ?? []).map(r => (r.round === 4 ? { ...r, calledOff: [{ session: 'Sprint', note: 'The Sprint was called off for rain.', source }] } : r)) };
    const body = seriesOverview(sprintOff).body;
    expect(body).toContain('>next: round 4</span>');
    expect(body).not.toContain('Called off · 10 Oct');
    expect(seriesResults(sprintOff).body).not.toContain('The Sprint was called off');
  });

  it('leaves a round with only a practice session without a result as the round to come', () => {
    const practice: SeriesData = { ...nls, rounds: (nls.rounds ?? []).map(r => (r.round === 4 ? { ...r, noResults: [{ session: 'Practice 1', note: 'The session was stopped for fog', source }] } : r)) };
    const body = seriesOverview(practice).body;
    expect(body).toContain('>next: round 4</span>');
    expect(body).not.toContain('No result · 10 Oct');
  });

  it('keeps one row a round when a race stored empty was called off, its note the row', () => {
    const empty: SeriesData = {
      ...nls,
      results: [...(nls.results ?? []), { round: 1, name: '71st ADAC Westfalenfahrt', date: '2026-03-14', sessions: [{ label: 'Race', tables: [{ title: 'Race', columns: ['Pos', 'Driver', 'Team', 'Time'], rows: [] }] }] }],
    };
    const body = seriesResults(empty).body;
    expect([...body.matchAll(/<details class="pd-rs-row" id="r(\d+)"/g)].map(m => Number(m[1]))).toEqual([3, 2, 1]);
    expect(body).toContain('<span class="pd-rs-win"><b>Called off</b></span>');
  });

  it("escapes a round's name and its note in its row", () => {
    const odd: SeriesData = { ...nls, rounds: (nls.rounds ?? []).map(r => (r.round === 3 ? { ...r, name: 'Qualifiers <Sat> & Sun', noResults: [{ session: 'Race 4h', note: 'Stopped: 1 < 2 & no restart', source }] } : r)) };
    const body = seriesResults(odd).body;
    expect(body).toContain('<b>Qualifiers &lt;Sat&gt; &amp; Sun</b>');
    expect(body).toContain('<p class="pd-wk-note">Stopped: 1 &lt; 2 &amp; no restart.</p>');
    expect(body).not.toContain('<Sat>');
  });
});

describe('a series run as one event a year (O37)', () => {
  const once: SeriesData = {
    slug: 'adac-ravenol-24h',
    name: 'ADAC Ravenol 24h Nürburgring',
    season: 2026,
    sites: { 'adac-ravenol-24h': { family: 'D', pages: ['champions', 'weekends'] } },
    standings: null,
    calendar: [],
    rounds: [{ round: 1, name: '54th ADAC RAVENOL 24h Nürburgring', startDate: '2026-05-14', endDate: '2026-05-17', venue: 'Nürburgring Nordschleife', place: 'Nürburgring' }],
    results: [
      {
        round: 1,
        name: '54th ADAC RAVENOL 24h Nürburgring',
        date: '2026-05-17',
        sessions: [
          {
            label: 'Race',
            tables: [
              {
                title: 'Race',
                columns: ['Pos', 'No.', 'Crew', 'Team', 'Class', 'Laps', 'Time'],
                rows: [
                  ['1', '80', 'Maro Engel, Luca Stolz, Fabian Schiller, Maxime Martin', 'Mercedes-AMG Team RAVENOL', 'SP 9', '156', '24:05:27.664'],
                  ['2', '34', 'Christian Krognes, Mattia Drudi, Nicki Thiim', 'natural elements by Walkenhorst Motorsport', 'SP 9', '156', '+2:28.750'],
                ],
              },
            ],
          },
        ],
      },
    ],
  };

  it('names its year and one race a year in its band, with no bar of one round and no round on its cards', () => {
    const body = seriesOverview(once).body;
    expect(body).toContain('<h1>ADAC Ravenol 24h Nürburgring</h1><p>2026 · one race a year</p></div>');
    expect(body).not.toContain('pd-sr-bar');
    expect(body).toContain('<p class="pd-sr-lab">Last race</p><h2><a href="/series/adac-ravenol-24h/2026/">54th ADAC RAVENOL 24h Nürburgring</a></h2>');
    expect(body).not.toContain('Round 1');
    // A margin of minutes and seconds carries no unit.
    expect(body).toContain('<span class="pd-mut">Mercedes-AMG Team RAVENOL · won by 2:28.750</span>');
    // Its one race is its season: no season of one tile.
    expect(body).not.toContain('<h2>Season</h2>');
  });

  it('names its next race by its dates, before it runs', () => {
    const ahead: SeriesData = { ...once, season: 2027, results: [], rounds: [{ ...once.rounds![0], startDate: '2027-05-13', endDate: '2027-05-16' }] };
    const body = seriesOverview(ahead).body;
    expect(body).toContain('<p>2027 · one race a year · <span class="pd-wk" data-from="2027-05-13" data-to="2027-05-16" data-on="this weekend">next: 13–16 May</span></p>');
    expect(body).toContain('<span><span class="pd-wk" data-from="2027-05-13" data-to="2027-05-16" data-on="This weekend">Next</span></span></p>');
    expect(body).not.toContain('pd-sr-num');
    expect(body).not.toContain('Round 1');
  });

  it('calls its roll Past winners, its pages before those it has none of', () => {
    expect(tabStrip(once, 'champions')).toBe(
      '<nav class="pd-sr-tabs" aria-label="ADAC Ravenol 24h Nürburgring pages"><div class="pd-sr-tabs-in"><a href="/series/adac-ravenol-24h/">Overview</a><a href="/calendar/#adac-ravenol-24h">Calendar</a>' +
        '<a href="/series/adac-ravenol-24h/champions/" aria-current="page">Past winners</a><span class="is-off">Standings</span><span class="is-off">Results</span></div></nav>',
    );
    // Every other series keeps its order and its Champions.
    expect(tabStrip({ ...once, slug: 'nls', sites: { nls: { family: 'D', pages: ['champions'] } } }, null)).toContain(
      '<span class="is-off">Standings</span><span class="is-off">Results</span><a href="/series/nls/champions/">Champions</a>',
    );
  });
});
