import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Champion, SeriesRoundEntry } from '@/lib/types';
import { fullName, nordschleifeKit, nordschleifeRounds, qualifiersIn, raceResultsOf, teamOf, type NordCar, type NordRace } from './nordschleife';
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
    expect(() => raceResultsOf('nls', { '26': [race()] })).toThrow('content/series/nls/race-results.json: "26" must be a year holding a list of races');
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

  it('refuses the slips a hand edit makes that a page would show as fact', () => {
    type Rec = Record<string, unknown>;
    const rows = (r: Rec, key: string): Rec[] => r[key] as Rec[];
    const sources = (r: Rec): Rec => r.sources as Rec;
    const nls2 = (): Rec => JSON.parse(JSON.stringify((content('nls', 'race-results.json') as Record<string, Rec[]>)['2026'][0]));
    const h24 = (): Rec => JSON.parse(JSON.stringify((content('adac-ravenol-24h', 'race-results.json') as Record<string, Rec[]>)['2026'][0]));
    const ten = rows(nls2(), 'overall');
    const won = [...rows(nls2(), 'winners')].sort((a, b) => Number(b.pos) - Number(a.pos));
    const [last, before] = [won[0], won[1]];
    const pole = rows(nls2(), 'poles')[0];
    const top = rows(h24(), 'top');
    // Which of two winners the reader names first follows the file's order, so a shared car or place is matched by itself.
    const lastOf = (r: Rec): Rec => rows(r, 'winners').find(w => w.class === last.class) as Rec;
    const cases: [string, 'nls' | 'adac-ravenol-24h', (r: Rec) => void, string | RegExp][] = [
      ['a car placed and disqualified', 'nls', r => void (rows(r, 'disqualified')[0].car = ten[3].car), `#${ten[3].car} is both placed 4 and disqualified`],
      ['a car disqualified twice', 'nls', r => void rows(r, 'disqualified').push(rows(r, 'disqualified')[0]), '#3 is disqualified twice'],
      ['a car across the line beyond the starters', 'nls', r => void (rows(r, 'disqualified')[0].across = 130), '#3 crossed the line 130, beyond the 129 that started'],
      ['two classes won by one car', 'nls', r => void (lastOf(r).car = before.car), new RegExp(`winner, #${before.car} in \\d+, shares its car or its place with another class's`)],
      ['two classes won from one place', 'nls', r => void (lastOf(r).pos = before.pos), new RegExp(`winner, #\\d+ in ${before.pos}, shares its car or its place with another class's`)],
      ['a winner beyond the classified', 'nls', r => void (lastOf(r).pos = 106), `${last.class}'s winner, #${last.car} in 106, is placed beyond the 105 classified`],
      ['a class in the first ten without its winner', 'nls', r => void (r.winners = rows(r, 'winners').filter(w => w.class !== 'SP9 Pro')), 'SP9 Pro has a car in the first ten, #99, and no winner'],
      ['fewer classified than the table', 'nls', r => void (r.classified = 9), 'overall lists 10 cars, not the first 9 of the 9 classified'],
      ['nine cars in the first ten', 'nls', r => void rows(r, 'overall').pop(), 'overall lists 9 cars, not the first 10 of the 105 classified'],
      ['eleven cars in the first ten', 'nls', r => void rows(r, 'overall').push({ ...ten[9], pos: 11, gap: '1:30.000' }), 'overall lists 11 cars, not the first 10 of the 105 classified'],
      ['a gap less than the car ahead', 'nls', r => void (rows(r, 'overall')[2].gap = '1.000'), "overall 3's gap, 1.000, is less than the car ahead's"],
      ['a race time with 99 seconds', 'nls', r => void (rows(r, 'overall')[0].time = '4:05:99.000'), 'time "4:05:99.000" must read like "4:05:52.852"'],
      ['a gap of sixty minutes', 'nls', r => void (rows(r, 'overall')[9].gap = '60:00.000'), 'gap "60:00.000" must read like "1.168", "1:05.210" or "2 laps"'],
      ['a lap with 99 seconds', 'nls', r => void (rows(r, 'poles')[0].time = '9:99.999'), 'time "9:99.999" must read like "8:11.123"'],
      ['two poles in a class', 'nls', r => void (rows(r, 'poles')[1].class = pole.class), `${pole.class} has two poles`],
      ['poles without their PDF', 'nls', r => void delete sources(r).qualifying, `${pole.class}'s pole needs its PDF in sources.qualifying`],
      ["the 24 Hours without its sessions' page", 'adac-ravenol-24h', r => void delete sources(r).sessions, "(round 1), sources: sessions must link the organiser's page of every session's PDF"],
      ['a shootout place twice', 'adac-ravenol-24h', r => void (rows(r, 'top')[1].pos = 1), `top 2, #${top[1].car} in 1 with ${top[1].time}, is out of the shootout's order`],
      ['a shootout lap quicker than the car ahead', 'adac-ravenol-24h', r => void (rows(r, 'top')[2].time = '8:11.000'), `top 3, #${top[2].car} in 3 with 8:11.000, is out of the shootout's order`],
      ['a shootout without its PDF', 'adac-ravenol-24h', r => void delete sources(r).topQualifying, 'top needs its PDF in sources.topQualifying'],
      ['a key the race does not hold', 'nls', r => void (r.note = 'x'), '2026 race 1: holds "note", not one of round, sources'],
      ['a key the sources do not hold', 'nls', r => void (sources(r).url = 'https://x.test/'), '(round 2), sources: holds "url", not one of result'],
      ['a key a disqualification does not hold', 'nls', r => void (rows(r, 'disqualified')[0].reason = 'x'), 'disqualified 1: holds "reason", not one of car'],
      ['a key a pole does not hold', 'nls', r => void (rows(r, 'poles')[0].lap = '8:11.123'), 'poles 1: holds "lap", not one of car'],
      ['a key a class winner does not hold', 'nls', r => void (rows(r, 'winners')[0].time = '4:05:52.852'), 'winners 1: holds "time", not one of pos'],
      ['a key the shootout does not hold', 'adac-ravenol-24h', r => void (rows(r, 'top')[0].lap = '8:11.123'), 'top 1: holds "lap", not one of pos'],
      ['a PDF over http', 'nls', r => void (sources(r).result = String(sources(r).result).replace('https:', 'http:')), /sources: result "http:\/\/\S+" must read like an https address/],
      ["a reason's page over http", 'nls', r => void (rows(r, 'disqualified')[0].source = String(rows(r, 'disqualified')[0].source).replace('https:', 'http:')), /disqualified 1: source "http:\/\/\S+" must read like an https address/],
      ['a headline with a space before it', 'adac-ravenol-24h', r => void ((r.headline as Rec).words = ` ${String((r.headline as Rec).words)}`), 'headline: words must be words'],
      ['provisional set false', 'nls', r => void (sources(r).provisional = false), 'sources: provisional is true or left out'],
      ['the print day in words', 'nls', r => void (sources(r).printed = '21 March 2026'), 'sources: printed "21 March 2026" must read like "2026-03-21"'],
      ['a mark for a driver outside the crew', 'nls', r => void (rows(r, 'overall')[0].marked = { 'Nobody, Anne': 'DNC' }), '#99: marked must map a name in its crew to one of DSQ, DNC, DNS'],
      ['a pole from another session', 'nls', r => void (rows(r, 'poles')[0].from = 'qualifying'), 'poles 1: from must be "topQualifying"'],
      ['one car more in the classes than started', 'nls', r => void (rows(r, 'winners')[0].cars = Number(rows(r, 'winners')[0].cars) + 130 - rows(r, 'winners').reduce((n, w) => n + Number(w.cars), 0)), 'the classes hold 130 cars, more than the 129 that started'],
      ['a winner placed in a first ten its class is not in', 'nls', r => void (lastOf(r).pos = 2), `${last.class}'s winner, #${last.car} in 2, is not the first car of its class overall`],
      ['an empty list of the disqualified', 'nls', r => void (r.disqualified = []), '(round 2): disqualified must be a list with a car in it'],
      ['a gap for the winner', 'nls', r => void (rows(r, 'overall')[0].gap = '0.000'), 'overall 1: the winner has its laps and time, not a gap'],
    ];
    for (const [what, slug, edit, message] of cases) {
      const r = slug === 'nls' ? nls2() : h24();
      expect(() => raceResultsOf(slug, { '2026': [r] }), `${what}: the file as curated`).not.toThrow();
      edit(r);
      expect(() => raceResultsOf(slug, { '2026': [r] }), what).toThrow(message);
    }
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
  qualifiers: season => qualifiersIn(roundsOf('nls'), season),
});
function seriesD(slug: (typeof SLUGS)[number]): SeriesData {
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
  return { slug, name: meta.name, ...(meta.shortName ? { short: meta.shortName } : {}), season: 2026, sites: SITES_D, standings: null, results: [], calendar, rounds, champions };
}
function pagesD(slug: (typeof SLUGS)[number], kit = kitD, d = seriesD(slug)): Page[] {
  const view = kit.pageData?.(d) ?? d;
  return [...seriesFamily(view, kit), ...kit.weekendPages(view)];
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
    const publisher = readFileSync(path.join(process.cwd(), 'scripts', 'wp-publish.mts'), 'utf8').replace(/\r\n/g, '\n');
    // The kit reads the file the reader checks, its refusal passed on, and the Qualifiers this file's tests check.
    expect(publisher).toContain("D: nordschleifeKit({\n    races: curatedRaces,\n    qualifiers: season => qualifiersIn(roundsFile('nls').rounds, season),");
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
    // A car with an entrant alone races under its entrant's name, and is not said to be entered by itself.
    const entrantOnly = (nls2.disqualified ?? []).map(x => {
      const y = { ...x };
      delete y.sponsor;
      return y;
    });
    const page = pagesD('nls', nordschleifeKit({ races: () => [{ ...nls2, disqualified: entrantOnly }] })).find(p => p.path === N(2))?.body ?? '';
    expect(page).toContain('<b>Disqualified:</b> #3 Winward Racing (Max Verstappen, Daniel Juncadella, Jules Gounon), first across the line.');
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

  it('draws a race day without its result as to come, with its timetable, and logs it where a later race is curated', () => {
    const lines: string[] = [];
    const kit = nordschleifeKit({ races: () => racesOf('nls').filter(r => r.round !== 3), log: line => lines.push(line) });
    const three = pagesD('nls', kit).find(p => p.path === N(3))?.body ?? '';
    expect(lines).toEqual(["nls R3: no result curated, though race 10's is; drawn as to come"]);
    const names = [...three.matchAll(/<span class="pd-wk-name">(.*?)<\/span>/g)].map(m => m[1]);
    const timetable = (seriesD('nls').calendar ?? []).filter(e => e.round === 3).map(e => e.session.replace(/\s*\([^)]*\)/g, '').trim());
    expect(timetable.length).toBeGreaterThan(0);
    expect(names).toEqual(timetable);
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
    // Where the timetable gives the race's start alone, its length gives its end.
    const d = seriesD('adac-ravenol-24h');
    const calendar = (d.calendar ?? []).map(e => (e.session === 'Race (Start)' ? { ...e, end: e.start } : e));
    const startOnly = pagesD('adac-ravenol-24h', kitD, { ...d, calendar }).find(p => p.path === `${EVENT_PAGE}race/`)?.body ?? '';
    expect(startOnly).toContain('<h1>Race</h1><p class="pd-ss-sub">Saturday 15:00 to Sunday 15:00 at the track');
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

  it('lists the most wins from two up: the top five and everyone level with the fifth', () => {
    const roll = at(H24, '/series/adac-ravenol-24h/champions/');
    const from = roll.indexOf('<h3>Most wins</h3>');
    const n = [...roll.slice(from, roll.indexOf('</ol>', from)).matchAll(/<span class="n">(\d+)<\/span>/g)].map(m => Number(m[1]));
    expect(from).toBeGreaterThan(0);
    expect(n.length).toBeGreaterThanOrEqual(5);
    expect(Math.min(...n)).toBeGreaterThanOrEqual(2);
    expect(n.slice(5).every(x => x === n[4])).toBe(true);
    expect([...n].sort((a, b) => b - a)).toEqual(n);
    // Where fewer than five drivers won twice, the list holds them alone, never a driver with one win.
    const seasons: Champion[] = [
      { year: 2024, driver: 'Ann Able, Bea Bold', constructor: 'Team A — Car A' },
      { year: 2025, driver: 'Ann Able, Cid Calm', constructor: 'Team A — Car A' },
      { year: 2026, driver: 'Dee Deft, Eve Even', constructor: 'Team B — Car B' },
    ];
    const d = seriesD('adac-ravenol-24h');
    const short = kitD.championsPage?.({ ...d, champions: { ...(d.champions as ChampionsData), seasons } })?.body ?? '';
    expect(short.slice(short.indexOf('<h3>Most wins</h3>'), short.indexOf('</ol>'))).toMatch(/^<h3>Most wins<\/h3><ol><li><b>Ann Able<\/b>.*<span class="n">2<\/span><\/li>$/);
  });

  it('draws the latest crew in its colour, a table a decade, the most wins in the order they were reached, each word escaped once', () => {
    const bad = (tag: string): string => `${tag}&<${tag}>"`;
    const seasons: Champion[] = [
      { year: 2006, driver: 'Ann Able, Bea Bold', constructor: 'Team A — Car A' },
      { year: 2007, driver: 'Ann Able, Cid Calm', constructor: `${bad('tea')} — Car A` },
      { year: 2008, driver: 'Bea Bold, Cid Calm', constructor: 'Team A — Car A' },
      { year: 2009, driver: 'Ann Able, Dee Deft', constructor: 'Team B — Car B' },
      { year: 2011, driver: `Dee Deft, ${bad('nam')}`, constructor: `Team B — ${bad('car')}` },
    ];
    const d = seriesD('adac-ravenol-24h');
    const roll =
      kitD.championsPage?.({
        ...d,
        teams: [{ name: 'Team B', colour: '#123456', drivers: [] }],
        champions: { ...(d.champions as ChampionsData), seasons, records: { drivers: { lead: bad('lea'), note: '' } } },
      })?.body ?? '';
    expect(roll).toContain(
      'style="--t:#123456"><div class="pd-ch-rin"><p class="pd-ch-lab"><span>The latest winners</span> 2011 race</p><h3><span>Dee Deft</span><span>nam&amp;&lt;nam&gt;&quot;</span></h3><p class="pd-ch-sub"><b>Team B · car&amp;&lt;car&gt;&quot;</b>',
    );
    const decades = [...roll.matchAll(/data-dec="(\d+s)">.*?<\/section>/g)].map(m => [m[1], [...m[0].matchAll(/<td class="yr">(\d+)<\/td>/g)].map(y => y[1])]);
    expect(decades).toEqual([
      ['2010s', ['2011']],
      ['2000s', ['2009', '2008', '2007', '2006']],
    ]);
    const list = roll.slice(roll.indexOf('<h3>Most wins</h3>'), roll.indexOf('</ol>'));
    expect([...list.matchAll(/<li><b>(.*?)<\/b>.*?<span class="n">(\d+)<\/span><\/li>/g)].map(m => [m[1], m[2]])).toEqual([
      ['Ann Able', '3'],
      ['Bea Bold', '2'],
      ['Cid Calm', '2'],
      ['Dee Deft', '2'],
    ]);
    expect(roll).toContain('<b>lea&amp;&lt;lea&gt;&quot;.</b> One square per win.');
    for (const tag of ['tea', 'car', 'nam', 'lea']) {
      expect(roll, tag).toContain(`${tag}&amp;&lt;${tag}&gt;&quot;`);
      expect(roll, tag).not.toContain(`<${tag}>`);
    }
    expect(roll).not.toContain('&amp;amp;');
  });
});

// ── What each page says, value by value (the review of 9 Dec) ──────────────────
const unescape = (s: string): string => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
/** The body rows of each of family D's car tables on a page: Pos, No., Crew, Team, Class, the figure. The class is read
 *  from both its tags, the narrow box's under the crew and the wide box's column, and shows both where they differ. */
const tables = (html: string): string[][][] =>
  html
    .split('<table class="pd-wk-tbl pd-ec-tbl pd-nd-tbl">')
    .slice(1)
    .map(t =>
      [
        ...t
          .slice(0, t.indexOf('</table>'))
          .matchAll(
            /<tr><td class="p">(.*?)<\/td><td class="no">(.*?)<\/td><td class="crew">(.*?)<span class="pd-ec-sub"><span class="pd-nd-cl">(.*?)<\/span><\/span><\/td><td class="tm">(.*?)<\/td><td class="cup mv"><span class="pd-nd-cl">(.*?)<\/span><\/td><td class="t">(.*?)<\/td><\/tr>/g,
          ),
      ].map(m => {
        const [p, no, crew, under, team, cls, figure] = m.slice(1).map(unescape);
        return [p, no, crew, team, under === cls ? cls : `${under} | ${cls}`, figure];
      }),
    );
/** "38th", "1st", "112th". */
const ord = (n: number): string => `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')}`;
const crewText = (c: NordCar): string => c.crew.map(n => `${fullName(n)}${c.marked?.[n] ? ` (${c.marked[n]})` : ''}`).join(', ');
/** A race's first ten as the curated file holds them: the winner's laps and time, every other car its gap with a plus. */
const expectedRows = (race: NordRace): string[][] => race.overall.map(o => [String(o.pos), `#${o.car}`, crewText(o), teamOf(o), o.class, o.pos === 1 ? `${o.laps} laps · ${o.time}` : `+${o.gap}`]);
const sectionHints = (html: string): string[][] => [...html.matchAll(/<h2>([^<]*)<\/h2><p class="pd-wk-hint">([^<]*)<\/p>/g)].map(m => [m[1], m[2]]);

describe('family D: what each page says, value by value', () => {
  const nls2 = racesOf('nls').find(r => r.round === 2) as NordRace;
  const nls5 = racesOf('nls').find(r => r.round === 5) as NordRace;
  const h24 = racesOf('adac-ravenol-24h')[0];

  it("draws each race's first ten cell by cell: the winner's laps and time, each gap with its plus, the crew first names first", () => {
    for (const r of racesOf('nls')) expect(tables(at(NLS, N(r.round)))[0], `NLS${r.round}`).toEqual(expectedRows(r));
    expect(tables(at(H24, EVENT_PAGE))[0]).toEqual(expectedRows(h24));
    expect(tables(at(H24, `${EVENT_PAGE}race/`))[0]).toEqual(expectedRows(h24));
    expect(tables(at(NLS, N(2)))[0].slice(0, 2)).toEqual([
      ['1', '#99', 'Dan Harper, Jordan Pepper', 'ROWE RACING', 'SP9 Pro', '29 laps · 4:05:52.852'],
      ['2', '#44', 'Tim Heinemann, Sven Müller', 'Falken Motorsports', 'SP9 Pro', '+1.168'],
    ]);
  });

  it('marks a driver as the official result does: #54’s Loek Hartog not classified', () => {
    expect(tables(at(H24, `${EVENT_PAGE}race/`))[0].find(x => x[1] === '#54')?.[2]).toBe('Bastian Buus, Michael Klitgaard Christensen, Joel Sturm, Loek Hartog (DNC)');
  });

  it("draws the 24 Hours' pole shootout in its order, each car with its lap", () => {
    const rows = tables(at(H24, EVENT_PAGE))[1];
    expect(rows.map(x => [x[0], x[1], x[5]])).toEqual((h24.top ?? []).map(t => [String(t.pos), `#${t.car}`, t.time]));
    expect(rows[0].slice(0, 2)).toEqual(['1', '#84']);
  });

  it("orders the class winners' cards by their place overall, each place as an ordinal", () => {
    for (const [pages, p, race] of [[NLS, N(2), nls2], [NLS, N(5), nls5], [H24, EVENT_PAGE, h24]] as const) {
      const body = at(pages, p);
      const grid = body.slice(body.indexOf('<div class="pd-nd-cw">'));
      const cards = [...grid.slice(0, grid.indexOf('</section>')).matchAll(/<div><small>(.*?)<\/small><b>.*?<\/b><small>(.*?)<\/small><\/div>/g)].map(m => [unescape(m[1]), unescape(m[2])]);
      expect(cards, p).toEqual([...race.winners].sort((a, b) => a.pos - b.pos).map(w => [w.class, `${w.model} · ${w.pos === 1 ? '1st overall' : ord(w.pos)}`]));
    }
  });

  it("gives each section its counts and hours: started and classified, the provisional print, the classes in words, the qualifying's day", () => {
    expect(sectionHints(at(NLS, N(2)))).toEqual([
      ['The race, overall', '129 started, 105 classified'],
      ['Every class’s winner', 'Twenty class winners, each with its place overall'],
      ['Qualifying', 'Saturday morning, 08:30–10:00'],
    ]);
    expect(sectionHints(at(NLS, N(5)))[0]).toEqual(['The race, overall', '108 started, 88 classified · the organiser’s provisional result']);
    expect(sectionHints(at(H24, EVENT_PAGE))).toEqual([
      ['The race, overall', 'Saturday 15:00 to Sunday 15:00 · 159 started, 110 classified'],
      ['Every class’s winner', 'Twenty-two class winners, each with its place overall'],
      ['Top Qualifying', 'The pole shootout, Friday afternoon, 13:35–14:35'],
    ]);
    // The part of the day turns at noon: a qualifying from 11:30 is the morning's, one from 12:00 the afternoon's.
    const later = (minutes: number): string => {
      const d = seriesD('nls');
      const shift = (iso: string): string => new Date(Date.parse(iso) + minutes * 60_000).toISOString();
      const calendar = (d.calendar ?? []).map(e => (e.round === 2 && /^Qualifying\b/.test(e.session) ? { ...e, start: shift(e.start), end: shift(e.end) } : e));
      return sectionHints(pagesD('nls', kitD, { ...d, calendar }).find(p => p.path === N(2))?.body ?? '')[2]?.[1] ?? '';
    };
    expect(later(180)).toBe('Saturday morning, 11:30–13:00');
    expect(later(210)).toBe('Saturday afternoon, 12:00–13:30');
  });

  it("gives a race day's band, side column and season tile the race's own words", () => {
    const two = at(NLS, N(2));
    expect(two).toContain('› Race 2 of 10</p><h1>58th ADAC Barbarossapreis</h1><p class="pd-wk-where">Nürburgring, Germany · <span class="pd-wk-dt">21 March</span> · 4 hours</p>');
    expect(two).toContain('<dt>Race</dt><dd>4 hours</dd>');
    expect(two).toContain('<dt>Classes</dt><dd>Twenty with a winner</dd>');
    const event = at(H24, EVENT_PAGE);
    expect(event).toContain('<dt>Length</dt><dd>24 hours</dd>');
    expect(event).toContain('<dt>Classes</dt><dd>Twenty-two with a winner</dd>');
    const season = at(NLS, '/series/nls/2026/');
    expect(season).toContain('<small>Race 2 · 21 Mar</small><b>58th ADAC Barbarossapreis</b>');
    expect(season).not.toMatch(/>Round \d/);
  });

  it("links each race's official PDFs: the result, by class, the qualifying and Top Qualifying", () => {
    const two = at(NLS, N(2));
    for (const [href, label] of [
      [nls2.sources.result, 'The official result (PDF), every car'],
      [nls2.sources.classes, 'The result by class (PDF)'],
      [nls2.sources.qualifying, 'The qualifying result (PDF)'],
    ]) {
      expect(two).toContain(`<a class="pd-wk-link" href="${href}">${label}</a>`);
    }
    expect(at(NLS, N(5))).toContain(`<a class="pd-wk-link" href="${nls5.sources.topQualifying}">Top Qualifying (PDF)</a>`);
  });

  it('folds each Results row with its first ten and the cars disqualified under them', () => {
    const body = at(NLS, '/series/nls/results/');
    const folds = tables(body);
    expect(folds.map(t => t.length)).toEqual(Array(8).fill(10));
    expect(folds).toContainEqual(expectedRows(nls2));
    expect(body.match(/class="pd-nd-dsq"/g)).toHaveLength(racesOf('nls').reduce((n, r) => n + (r.disqualified?.length ?? 0), 0));
  });

  it("words the strip's margin as the sheet gives it: seconds, minutes, a lap, laps", () => {
    const strip = (gap: string): string => {
      const race = { ...nls2, overall: nls2.overall.map(o => (o.pos === 2 ? { ...o, gap } : o)) };
      const kit = nordschleifeKit({ races: () => [race] });
      const page = pagesD('nls', kit).find(p => p.path === N(2));
      return /<span class="pd-wk-sum">(.*?)<\/span>/.exec(page?.body ?? '')?.[1] ?? '';
    };
    expect(strip('1.168')).toContain('won by 1.168 s;');
    expect(strip('1:05.210')).toContain('won by 1:05.210;');
    expect(strip('1 lap')).toContain('won by a lap;');
    expect(strip('3 laps')).toContain('won by 3 laps;');
  });

  it('passes every curated word and link through the escaper once', () => {
    const bad = (tag: string): string => `${tag}&<${tag}>"`;
    const race: NordRace = {
      ...nls2,
      sources: { ...nls2.sources, result: 'https://x.test/r?a=1&b=<r>', classes: 'https://x.test/k?a=1&b="k"', qualifying: 'https://x.test/t?a=1&b=<t>' },
      overall: nls2.overall.map(o => (o.pos === 1 ? { ...o, car: bad('car'), class: bad('cls'), sponsor: bad('spo'), crew: [`${bad('sur')}, ${bad('fir')}`] } : o)),
      winners: nls2.winners.map(w => (w.pos === 1 ? { ...w, class: bad('cls'), sponsor: bad('spo'), model: bad('mod') } : w)),
      disqualified: (nls2.disqualified ?? []).map(x => ({ ...x, entrant: bad('ent'), why: bad('why'), source: 'https://x.test/w?a=1&b=<w>' })),
      poles: (nls2.poles ?? []).map((p, i) => (i === 0 ? { ...p, class: bad('pcl'), model: bad('pmo'), sponsor: bad('pte') } : p)),
      headline: { words: bad('hea'), source: 'https://x.test/h?a=1&b=<h>' },
    };
    const d = seriesD('nls');
    const rounds = (d.rounds ?? []).map(r => (r.round === 1 ? { ...r, calledOff: (r.calledOff ?? []).map(c => ({ ...c, note: bad('not'), source: 'https://x.test/n?a=1&b=<n>' })) } : r));
    // A session's name on a day to come (NLS3, its result left out here).
    const calendar = (d.calendar ?? []).map(e => (e.round === 3 && /^Qualifying\b/.test(e.session) ? { ...e, session: `Qualifying ${bad('ses')}` } : e));
    const h24 = racesOf('adac-ravenol-24h')[0];
    const event: NordRace = { ...h24, overall: h24.overall.map(o => (o.pos === 1 ? { ...o, car: bad('evc') } : o)) };
    const all = [
      ...pagesD('nls', nordschleifeKit({ races: () => [race] }), { ...d, rounds, calendar }),
      ...pagesD('adac-ravenol-24h', nordschleifeKit({ races: () => [event] })),
    ]
      .map(p => p.body)
      .join('\n');
    for (const tag of ['car', 'cls', 'spo', 'sur', 'fir', 'mod', 'ent', 'why', 'pcl', 'pmo', 'pte', 'hea', 'not', 'ses', 'evc']) {
      expect(all, tag).toContain(`${tag}&amp;&lt;${tag}&gt;&quot;`);
      expect(all, tag).not.toContain(`<${tag}>`);
    }
    for (const link of ['r', 't', 'w', 'n']) expect(all, link).toContain(`?a=1&amp;b=&lt;${link}&gt;`);
    expect(all).toContain('?a=1&amp;b=&quot;k&quot;');
    expect(all).not.toMatch(/<[rtwnh]>/);
    expect(all).not.toContain('&amp;amp;');
  });

  it('stops the run on a file the reader refuses, and keeps the stored results where the file holds no race', () => {
    const refused = nordschleifeKit({
      races: () => {
        throw new Error('content/series/nls/race-results.json, 2026 race 1 (round 2), overall 2: holds "gapp"');
      },
    });
    const d = seriesD('nls');
    expect(() => refused.pageData?.(d)).toThrow('holds "gapp"');
    expect(() => refused.weekendPages(d)).toThrow('holds "gapp"');
    expect(nordschleifeKit({ races: () => [] }).pageData?.(d)).toBe(d);
  });

  it("finds the 24 Hours' Qualifiers in the NLS's rounds.json by their name and their season", () => {
    const rounds = roundsOf('nls');
    const want = rounds.filter(r => r.round === 4 || r.round === 5).map(r => ({ round: r.round, startDate: r.startDate, endDate: r.endDate }));
    expect(qualifiersIn(rounds, 2026)).toEqual(want);
    expect(want.map(q => q.round)).toEqual([4, 5]);
    expect(qualifiersIn(rounds, 2027)).toEqual([]);
    expect(qualifiersIn(rounds.map(r => ({ ...r, name: r.name.replace('24h Qualifiers', 'Qualifiers') })), 2026)).toEqual([]);
  });
});
