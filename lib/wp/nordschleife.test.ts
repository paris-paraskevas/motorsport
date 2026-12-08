import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Champion, SeriesRoundEntry } from '@/lib/types';
import { fullName, nordschleifeKit, nordschleifeRounds, raceResultsOf, teamOf, type NordRace } from './nordschleife';
import { calledOffOf, siteOf, type CalendarEntry, type CalendarRound, type ChampionsData, type Page, type SeriesData } from './render';
import { raceWins, seriesFamily } from './series';

// The curated files themselves (O37): every 2026 NLS race and the 24 Hours, from the organisers' official result PDFs.
const SLUGS = ['nls', 'adac-ravenol-24h'] as const;
const content = (slug: string, file: string): unknown => JSON.parse(readFileSync(path.join(process.cwd(), 'content', 'series', slug, file), 'utf8'));
const roundsOf = (slug: string): SeriesRoundEntry[] => (content(slug, 'rounds.json') as { rounds: SeriesRoundEntry[] }).rounds;
const racesOf = (slug: string): NordRace[] => raceResultsOf(slug, content(slug, 'race-results.json')).get(2026) ?? [];

describe('the curated files', () => {
  it('reads both, every race of 2026 in rounds.json, NLS1 and NLS4 left out', () => {
    expect(racesOf('nls').map(r => r.round)).toEqual([2, 3, 5, 6, 7, 8, 9, 10]);
    expect(racesOf('adac-ravenol-24h').map(r => r.round)).toEqual([1]);
    for (const slug of SLUGS) {
      const rounds = new Set(roundsOf(slug).map(r => r.round));
      for (const r of racesOf(slug)) expect(rounds.has(r.round), `${slug} round ${r.round}`).toBe(true);
    }
  });

  it('holds the overall top ten, the winner timed and every other car a gap', () => {
    for (const slug of SLUGS) {
      for (const r of racesOf(slug)) {
        expect(r.overall.map(o => o.pos), `${slug} round ${r.round}`).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
        expect(r.overall[0].time, `${slug} round ${r.round}`).toMatch(/^\d+:\d{2}:\d{2}\.\d{3}$/);
        expect(r.classified).toBeLessThanOrEqual(r.started);
      }
    }
  });

  it("names each class's winner as the first car of its class in the overall order", () => {
    for (const slug of SLUGS) {
      for (const r of racesOf(slug)) {
        expect(new Set(r.winners.map(w => w.class)).size, `${slug} round ${r.round}: a class twice`).toBe(r.winners.length);
        for (const w of r.winners) {
          const shown = r.overall.find(o => o.pos === w.pos);
          if (shown) expect(shown.car, `${slug} round ${r.round} ${w.class}`).toBe(w.car);
          const ahead = r.overall.filter(o => o.class === w.class && o.pos < w.pos);
          expect(ahead, `${slug} round ${r.round} ${w.class}`).toEqual([]);
        }
        // The top ten's first car of each class is that class's winner.
        for (const o of r.overall) {
          const first = r.overall.find(x => x.class === o.class);
          if (first === o) expect(r.winners.find(w => w.class === o.class)?.car, `${slug} round ${r.round} ${o.class}`).toBe(o.car);
        }
      }
    }
  });

  it('links every source over https, a disqualification with a reason beside its source', () => {
    for (const slug of SLUGS) {
      for (const r of racesOf(slug)) {
        for (const link of [r.sources.result, r.sources.classes, r.sources.qualifying, r.sources.topQualifying]) {
          if (link !== undefined) expect(link).toMatch(/^https:\/\/\S+\.pdf$/);
        }
        for (const x of r.disqualified ?? []) if (x.why !== undefined) expect(x.source).toMatch(/^https:\/\//);
      }
    }
    const nls2 = racesOf('nls').find(r => r.round === 2);
    expect(nls2?.disqualified?.map(x => [x.car, x.across, x.why])).toEqual([['3', 1, 'The team used seven sets of tyres on race day instead of the permitted six.']]);
    const h24 = racesOf('adac-ravenol-24h')[0];
    expect(h24.disqualified?.map(x => [x.car, x.across])).toEqual([['84', 2]]);
    expect(h24.disqualified?.[0].source).toBe('https://www.24h-rennen.de/en/2026/06/12/abt-lambo-disqualified/');
  });

  it("says NLS1's and NLS4's days in the organiser's words, each with its page", () => {
    const rounds = roundsOf('nls') as Array<SeriesRoundEntry & { calledOff?: unknown; noResults?: unknown }>;
    const nls1 = calledOffOf(rounds.find(r => r.round === 1)?.calledOff);
    expect(nls1.map(c => c.session)).toEqual(['Qualifying (NLS1 71st ADAC Westfalenfahrt)', 'Race 4h (NLS1 71st ADAC Westfalenfahrt)']);
    const nls4 = calledOffOf(rounds.find(r => r.round === 4)?.noResults);
    expect(nls4.map(c => c.session)).toEqual(['Race 4h (NLS4 ADAC 24h Qualifiers — Saturday evening)']);
    expect(nls4[0].source).toBe('https://www.nuerburgring-langstrecken-serie.de/language/en/2026/04/18/race-control-bulletin/');
  });
});

describe('raceResultsOf', () => {
  const race = (): Record<string, unknown> => JSON.parse(JSON.stringify((content('nls', 'race-results.json') as Record<string, unknown[]>)['2026'][0]));
  const read = (r: unknown) => () => raceResultsOf('nls', { '2026': [r] });

  it('throws on a hand edit it cannot read, naming the file, the race and the field', () => {
    const typo = race();
    (typo.overall as Record<string, unknown>[])[1].gapp = '1.168';
    expect(read(typo)).toThrow('content/series/nls/race-results.json, 2026 race 1 (round 2), overall 2: holds "gapp"');
    const timed = race();
    (timed.overall as Record<string, unknown>[])[1].time = '4:05:54.020';
    expect(read(timed)).toThrow('#44: a car behind the winner has its gap, not laps and a time');
    const name = race();
    (name.winners as Record<string, unknown>[])[0].crew = ['Dan Harper'];
    expect(read(name)).toThrow('crew must list names as "Surname, First"');
    const why = race();
    delete (why.disqualified as Record<string, unknown>[])[0].source;
    expect(read(why)).toThrow('#3: why and its source go together');
    const order = race();
    (order.overall as Record<string, unknown>[])[2].pos = 4;
    expect(read(order)).toThrow('overall 3 holds place 4');
    expect(() => raceResultsOf('nls', { '2026': [race(), race()] })).toThrow('2026 holds round 2 twice');
  });

  it('stops a race whose class result and overall result disagree', () => {
    const winnerOf = (r: Record<string, unknown>, cls: string) => (r.winners as Record<string, unknown>[]).find(w => w.class === cls) as Record<string, unknown>;
    const counts = race();
    counts.classified = 130;
    expect(read(counts)).toThrow('classified 130 is more than started 129');
    const car = race();
    winnerOf(car, 'SP9 Pro').car = '44';
    expect(read(car)).toThrow("SP9 Pro's winner, #44 in 1, is not the first car of its class overall");
    const place = race();
    winnerOf(place, 'SP9 Pro').pos = 2;
    expect(read(place)).toThrow("SP9 Pro's winner, #99 in 2, is not the first car of its class overall");
    const twice = race();
    (twice.winners as Record<string, unknown>[])[1].class = 'SP9 Pro';
    expect(read(twice)).toThrow('SP9 Pro has two winners');
    const cars = race();
    winnerOf(cars, 'SP9 Pro').cars = 120;
    expect(read(cars)).toThrow('more than the 129 that started');
  });

  it("keeps NLS5's poles from Top Qualifying and its provisional print", () => {
    const races = racesOf('nls');
    expect(races.filter(r => r.sources.provisional).map(r => r.round)).toEqual([5]);
    const poles = races.flatMap(r => (r.poles ?? []).filter(p => p.from === 'topQualifying').map(p => [r.round, p.class, p.car, p.time]));
    expect(poles).toEqual([[5, 'SP 9', '45', '8:10.275'], [5, 'SP-X', '81', '8:16.166']]);
  });

  it("reads the 24 Hours' headline with its https source, and the page of every session's PDF", () => {
    const h24 = racesOf('adac-ravenol-24h')[0];
    expect(h24.headline).toEqual({ words: 'Mercedes-AMG’s first since 2016', source: 'https://www.24h-rennen.de/en/2026/05/17/final-report/' });
    expect(h24.sources.sessions).toBe('https://www.24h-rennen.de/en/results/');
    const race24 = (): Record<string, unknown> => JSON.parse(JSON.stringify((content('adac-ravenol-24h', 'race-results.json') as Record<string, unknown[]>)['2026'][0]));
    const read24 = (r: unknown) => () => raceResultsOf('adac-ravenol-24h', { '2026': [r] });
    const plain = race24();
    (plain.headline as Record<string, unknown>).source = 'http://www.24h-rennen.de/en/2026/05/17/final-report/';
    expect(read24(plain)).toThrow('headline: source "http://www.24h-rennen.de/en/2026/05/17/final-report/" must read like an https address');
    const extra = race24();
    (extra.headline as Record<string, unknown>).by = 'ADAC';
    expect(read24(extra)).toThrow('headline: holds "by", not one of words, source');
    const sessions = race24();
    (sessions.sources as Record<string, unknown>).sessions = 'www.24h-rennen.de/en/results/';
    expect(read24(sessions)).toThrow('sources: sessions "www.24h-rennen.de/en/results/" must read like an https address');
  });
});

describe('nordschleifeRounds', () => {
  it("gives NLS2's race as the shared pages read a race, with its qualifying beside it", () => {
    const [nls2] = nordschleifeRounds('nls', racesOf('nls'), roundsOf('nls'));
    expect(nls2).toMatchObject({ round: 2, name: '58th ADAC Barbarossapreis', date: '2026-03-21' });
    const [table] = nls2.sessions[0].tables;
    expect(table.columns).toEqual(['Pos', 'No.', 'Crew', 'Team', 'Class', 'Laps', 'Time']);
    expect(table.rows[0]).toEqual(['1', '99', 'Dan Harper, Jordan Pepper', 'ROWE RACING', 'SP9 Pro', '29', '4:05:52.852']);
    expect(table.rows[1]).toEqual(['2', '44', 'Tim Heinemann, Sven Müller', 'Falken Motorsports', 'SP9 Pro', '29', '+1.168']);
    expect(nls2.others?.map(o => o.label)).toEqual(['Qualifying']);
    const d: SeriesData = { slug: 'nls', name: 'NLS Nürburgring', standings: null, results: [nls2], calendar: null };
    expect(raceWins(d).get(2)).toMatchObject({ winner: 'Dan Harper, Jordan Pepper', team: 'ROWE RACING', car: '99', margin: '1.168' });
  });

  it("gives the 24 Hours' race after the stewards and its pole shootout", () => {
    const [h24] = nordschleifeRounds('adac-ravenol-24h', racesOf('adac-ravenol-24h'), roundsOf('adac-ravenol-24h'));
    expect(h24).toMatchObject({ round: 1, name: '54th ADAC RAVENOL 24h Nürburgring', date: '2026-05-17' });
    const rows = h24.sessions[0].tables[0].rows;
    expect(rows.slice(0, 3).map(r => [r[1], r[3]])).toEqual([
      ['80', 'Mercedes-AMG Team RAVENOL'],
      ['34', 'natural elements by Walkenhorst Motorsport'],
      ['99', 'ROWE RACING'],
    ]);
    expect(rows[0].slice(5)).toEqual(['156', '24:05:27.664']);
    // #54 is a lap down: its laps are the winner's less one.
    expect(rows.find(r => r[1] === '54')?.slice(5)).toEqual(['155', '+1 lap']);
    const top = h24.others?.find(o => o.label === 'Top Qualifying')?.tables[0];
    expect(top?.rows.length).toBe(12);
    expect(top?.rows[0].slice(0, 2)).toEqual(['1', '84']);
    expect(top?.rows[0].at(-1)).toBe('8:11.123');
  });

  it('throws for a race whose round rounds.json lacks', () => {
    expect(() => nordschleifeRounds('nls', racesOf('nls'), roundsOf('nls').filter(r => r.round !== 2))).toThrow('round 2 is not in rounds.json');
  });

  it('names a driver first name first, and a car by its sponsor, else its entrant', () => {
    expect(fullName('van der Linde, Sheldon')).toBe('Sheldon van der Linde');
    expect(fullName('Smudo')).toBe('Smudo');
    expect(teamOf({ car: '3', class: 'SP9 Pro', model: 'Mercedes-AMG GT3', entrant: 'Winward Racing', sponsor: 'Mercedes-AMG Team Verstappen Racing', crew: ['Verstappen, Max'] })).toBe('Mercedes-AMG Team Verstappen Racing');
    expect(teamOf({ car: '101', class: 'BMW 325i', model: 'BMW 325i', crew: ['Pensler, Paul'] })).toBe('');
  });
});

// ── Family D's pages (O37, PR 3), from the curated files ─────────────────────
//
// Each series as the publisher hands it to the kit: its meta.json setting, rounds.json, the timetable of sessions.json
// (each session named as the publisher stores it, after the series' prefix), the curated results and the roll; then
// the kit's view of it, as wp-publish.mts applies pageData.
const SITES_D = Object.fromEntries(
  SLUGS.flatMap(slug => {
    const site = siteOf(slug, (content(slug, 'meta.json') as { site?: unknown }).site);
    return site ? [[slug, site]] : [];
  }),
);
const kitD = nordschleifeKit({
  races: (slug, season) => raceResultsOf(slug, content(slug, 'race-results.json')).get(season) ?? [],
  qualifiers: season => roundsOf('nls').flatMap(r => (/24h Qualifiers/i.test(r.name) && r.startDate.startsWith(`${season}-`) ? [{ round: r.round, startDate: r.startDate, endDate: r.endDate }] : [])),
});
function pagesD(slug: (typeof SLUGS)[number]): Page[] {
  const meta = content(slug, 'meta.json') as { name: string; shortName?: string };
  const timetable = (content(slug, 'sessions.json') as { overrides: { round?: number; sessions: { title: string; start: string; end: string }[] }[] }).overrides;
  const calendar = timetable.flatMap(o =>
    o.sessions.map((s): CalendarEntry => ({ start: s.start, end: s.end, dateOnly: false, event: meta.name, session: s.title.slice(s.title.indexOf(' - ') + 3), round: o.round ?? 1 })),
  );
  const rounds = roundsOf(slug).map((r): CalendarRound => {
    const x = r as SeriesRoundEntry & { place?: string; calledOff?: unknown; noResults?: unknown };
    const off = calledOffOf(x.calledOff);
    const none = calledOffOf(x.noResults);
    return {
      round: r.round,
      name: r.name,
      startDate: r.startDate,
      endDate: r.endDate,
      venue: 'Nürburgring',
      outline: null,
      circuit: null,
      tz: 'Europe/Berlin',
      country: 'Germany',
      ...(x.place ? { place: x.place } : {}),
      ...(off.length ? { calledOff: off } : {}),
      ...(none.length ? { noResults: none } : {}),
    };
  });
  const champions: ChampionsData = {
    seasons: content(slug, 'champions.json') as Champion[],
    notes: content(slug, 'champion-notes.json') as ChampionsData['notes'],
    records: content(slug, 'record-notes.json') as ChampionsData['records'],
    historic: {},
    names: null,
  };
  const d: SeriesData = { slug, name: meta.name, ...(meta.shortName ? { short: meta.shortName } : {}), season: 2026, sites: SITES_D, standings: null, results: [], calendar, rounds, champions };
  const view = kitD.pageData?.(d) ?? d;
  return [...seriesFamily(view, kitD), ...kitD.weekendPages(view)];
}
const NLS = pagesD('nls');
const H24 = pagesD('adac-ravenol-24h');
const at = (pages: Page[], p: string): string => pages.find(x => x.path === p)?.body ?? '';
const N = (n: number): string => `/series/nls/2026/round-${n}/`;
const EVENT_PAGE = '/series/adac-ravenol-24h/2026/';
/** The cards of each grid of cards on a page (the class winners', then the poles'). */
const grids = (html: string): number[] => html.split('<div class="pd-nd-cw">').slice(1).map(g => g.slice(0, g.indexOf('</section>')).split('<div><small>').length - 1);

describe('family D: turned on and registered (O37)', () => {
  it('has the NLS draw Results, its roll and its race days, the 24 Hours its roll and its event, and the publisher register the kit', () => {
    expect(SITES_D.nls).toEqual({ family: 'D', pages: ['results', 'champions', 'weekends'], champions: { door: { href: '/series/adac-ravenol-24h/champions/', title: '24h Nürburgring past winners', line: 'Since 1970.' } } });
    expect(SITES_D['adac-ravenol-24h']).toEqual({ family: 'D', pages: ['champions', 'weekends'], champions: { door: { href: '/series/nls/champions/', title: 'NLS champions', line: 'Since 2010.' } } });
    expect(readFileSync(path.join(process.cwd(), 'scripts', 'wp-publish.mts'), 'utf8')).toContain('D: nordschleifeKit({');
    expect(kitD.overviewStandings?.({} as SeriesData)).toBe('');
  });

  it('draws every page once: the NLS its season and a page a race day, the 24 Hours its event and its race', () => {
    for (const pages of [NLS, H24]) expect(new Set(pages.map(p => p.path)).size).toBe(pages.length);
    expect(NLS.map(p => p.path).filter(p => p.startsWith('/series/nls/2026/'))).toEqual(['/series/nls/2026/', ...Array.from({ length: 10 }, (_, i) => N(i + 1))]);
    expect(H24.map(p => p.path).filter(p => p.startsWith(EVENT_PAGE))).toEqual([EVENT_PAGE, `${EVENT_PAGE}race/`]);
  });

  it('links a weekend only where the kit draws one, and the 24 Hours never by a round', () => {
    const drawn = new Set([...NLS, ...H24].map(p => p.path));
    let links = 0;
    for (const p of [...NLS, ...H24]) {
      for (const [, href] of p.body.matchAll(/href="(\/series\/(?:nls|adac-ravenol-24h)\/2026\/[^"#]*)"/g)) {
        links++;
        expect(drawn.has(href), `${p.path} links ${href}`).toBe(true);
      }
      expect(p.body, p.path).not.toContain('/series/adac-ravenol-24h/2026/round-');
    }
    expect(links).toBeGreaterThan(20);
  });

  it("reads the 24 Hours' margin in minutes and the NLS's in seconds on their Overviews", () => {
    expect(at(H24, '/series/adac-ravenol-24h/')).toContain('Mercedes-AMG Team RAVENOL · won by 2:28.750</span>');
    expect(at(NLS, '/series/nls/')).toContain('Dunlop Motorsport · won by 37.691 s</span>');
  });
});

describe('family D: an NLS race day (O, D4, D5)', () => {
  const nls2 = racesOf('nls').find(r => r.round === 2) as NordRace;

  it('names the winner, the margin and the car disqualified after crossing the line first, in the strip', () => {
    expect(at(NLS, N(2))).toContain('<span class="pd-wk-sum"><b>#99 ROWE RACING</b> (Dan Harper, Jordan Pepper) won by 1.168 s; the first car home, #3, was disqualified</span>');
  });

  it("gives every class's winner a card with its place overall, then each class's pole", () => {
    const body = at(NLS, N(2));
    expect(nls2.winners.length).toBe(20);
    expect(grids(body)).toEqual([nls2.winners.length, nls2.poles?.length]);
    expect(body).toContain('<div><small>SP9 Pro</small><b>#99 ROWE RACING</b><small>BMW M4 GT3 EVO · 1st overall</small></div>');
  });

  it("puts the disqualified car under the order, with why and the organiser's page", () => {
    expect(at(NLS, N(2))).toContain(
      '<p class="pd-nd-dsq"><b>Disqualified:</b> #3 Mercedes-AMG Team Verstappen Racing, entered by Winward Racing (Max Verstappen, Daniel Juncadella, Jules Gounon), first across the line. The team used seven sets of tyres on race day instead of the permitted six. <a href="https://www.nuerburgring-langstrecken-serie.de/language/en/2026/03/21/mercedes-amg-team-verstappen-racing-disqualified/">Source</a></p>',
    );
  });

  it("says NLS1's and NLS4's days in the organiser's words, with no result and no strip (D4)", () => {
    const one = at(NLS, N(1));
    expect(one).toContain('<h2>Called off</h2></div><p class="pd-wk-empty">Low temperatures and snowfall delayed the start of qualifying, and the day was then called off. <a href=');
    expect(one).not.toContain('pd-wk-strip');
    const four = at(NLS, N(4));
    expect(four).toContain(
      '<h2>No result</h2></div><p class="pd-wk-empty">Race control halted the race after a serious accident involving seven cars in its early stages, in which Juha Miettinen died, and it did not resume. <a href="https://www.nuerburgring-langstrecken-serie.de/language/en/2026/04/18/race-control-bulletin/">Source</a></p>',
    );
    expect(four).not.toContain('pd-ec-tbl');
  });

  it("marks NLS5's two poles set in Top Qualifying", () => {
    const five = at(NLS, N(5));
    expect(five).toContain('<div><small>Pole · SP 9</small><b>#45 Realize Kondo Racing with Rinaldi</b><small>Ferrari 296 GT3 Evo26 · 8:10.275 · from Top Qualifying</small></div>');
    expect(five.match(/from Top Qualifying/g)).toHaveLength(2);
  });

  it('links the 24 Hours from both its Qualifiers, and from no other race day (D3)', () => {
    const box = '<section class="pd-wk-box"><h3>The 24h Qualifiers</h3><a class="pd-wk-more" href="/series/adac-ravenol-24h/2026/">The 24 Hours Nürburgring →</a></section>';
    for (const n of [4, 5]) expect(at(NLS, N(n))).toContain(box);
    for (const n of [1, 2, 3, 6, 7, 8, 9, 10]) expect(at(NLS, N(n))).not.toContain('The 24h Qualifiers');
  });

  it('ends each Results row with the official PDF, never "every session on the weekend page" (D1)', () => {
    const body = at(NLS, '/series/nls/results/');
    expect(body.match(/The official result \(PDF\), every car →/g)).toHaveLength(8);
    expect(body).not.toContain('every session on the weekend page');
  });
});

describe("family D: the 24 Hours' event and its race (E, Defaults 5 and 9)", () => {
  it("draws the event's bar: the race its page, every other session greyed as not stored", () => {
    expect(at(H24, EVENT_PAGE)).toContain(
      '<nav class="pd-wb" aria-label="54th ADAC RAVENOL 24h Nürburgring: its pages"><a href="/series/adac-ravenol-24h/2026/" aria-current="page">Overview<small>the event</small></a>' +
        '<span class="is-off">Qualifying 1<small>Thu · not stored</small></span><span class="is-off">Qualifying 2<small>Thu night · not stored</small></span>' +
        '<span class="is-off">Top Qualifying<small>Fri · three stages · not stored</small></span><span class="is-off">Qualifying 3<small>Fri · not stored</small></span>' +
        '<span class="is-off">Warm-up<small>Sat · not stored</small></span><a href="/series/adac-ravenol-24h/2026/race/">Race<small>Sat–Sun · #80</small></a></nav>',
    );
  });

  it("says the winner and the organiser's headline, and links every session's PDF, the report and the Qualifiers", () => {
    const body = at(H24, EVENT_PAGE);
    expect(body).toContain('<span class="pd-wk-sum"><b>#80 Mercedes-AMG Team RAVENOL</b> won (Engel, Stolz, Schiller, Martin), Mercedes-AMG’s first since 2016</span>');
    expect(body).toContain('<a class="pd-wk-link" href="https://www.24h-rennen.de/en/results/">Every session’s official PDF</a><a class="pd-wk-link" href="https://www.24h-rennen.de/en/2026/05/17/final-report/">The race report</a>');
    expect(body).toContain(
      '<section class="pd-wk-box"><h3>The 24h Qualifiers</h3><dl><dt><a href="/series/nls/2026/round-4/">NLS4</a></dt><dd>18 April</dd><dt><a href="/series/nls/2026/round-5/">NLS5</a></dt><dd>19 April</dd></dl></section>',
    );
  });

  it('gives the race its own page: the top ten and the car disqualified under it', () => {
    const race = at(H24, `${EVENT_PAGE}race/`);
    expect(race).toContain('<h1>Race</h1><p class="pd-ss-sub">Saturday 15:00 to Sunday 15:00 at the track');
    expect(race.match(/<tr>/g)).toHaveLength(11);
    expect(race.match(/class="pd-nd-dsq"/g)).toHaveLength(1);
  });
});

describe('family D: the rolls (Default 6)', () => {
  it("counts the 24 Hours' winners and the NLS's champions, and names the latest", () => {
    const h24 = at(H24, '/series/adac-ravenol-24h/champions/');
    expect(h24).toContain('<h2 class="pd-ch-h">Past winners</h2><p class="pd-ch-intro">Every winning crew since 1970, year by year: 54 races, 121 different drivers.</p>');
    expect(h24).toContain('<b>Second win for Engel, first for Martin, Schiller and Stolz</b>');
    const nls = at(NLS, '/series/nls/champions/');
    expect(nls).toContain('<h2 class="pd-ch-h">NLS Nürburgring champions</h2><p class="pd-ch-intro">Every champion crew since 2010, year by year: 17 seasons, 27 different drivers.</p>');
    expect(nls).toContain('<b>Second title for Fübrich and Markert, first for Bugane</b>');
  });

  it("opens each roll's door on the other's", () => {
    expect(at(NLS, '/series/nls/champions/')).toContain('href="/series/adac-ravenol-24h/champions/"');
    expect(at(H24, '/series/adac-ravenol-24h/champions/')).toContain('href="/series/nls/champions/"');
  });
});
