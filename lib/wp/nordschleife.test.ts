import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { SeriesRoundEntry } from '@/lib/types';
import { fullName, nordschleifeRounds, raceResultsOf, teamOf, type NordRace } from './nordschleife';
import { calledOffOf, type SeriesData } from './render';
import { raceWins } from './series';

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
