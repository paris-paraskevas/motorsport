import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  familyBData,
  familyBFold,
  feRounds,
  feSeason,
  feSessions,
  feSlugFits,
  feTable,
  inShape,
  indycarEvents,
  indycarLabel,
  indycarRound,
  indycarSession,
  joinUnits,
  kit,
  kindOf,
  lacking,
  matchByName,
  marksIn,
  mergeRounds,
  nameKey,
  nameSpeller,
  nascarRaces,
  nascarRoundRaces,
  nascarWeekend,
  pageName,
  respell,
  roundsDue,
  teamSpeller,
  tidyCaps,
} from './family-b';
import { siteOf, type CalendarEntry, type CalendarRound, type Page, type ResultRound, type ResultSession, type SeriesData, type SeriesTeam, type Table } from './render';
import { codeOf, madeCode, seriesFamily } from './series';

// The saved answers of 12 Nov 2026 (tests/fixtures): IndyCar's season list and Nashville's race and qualifying (the race
// run on Monday 20 July), NASCAR's Phoenix weekend (18 Oct), Formula E's Shanghai race (round 12, 3 July).
const fixture = (name: string): string => readFileSync(path.join(process.cwd(), 'tests', 'fixtures', name), 'utf8');

const icSpell = nameSpeller(['Álex Palou', 'Josef Newgarden', 'Kyle Kirkwood', 'Caio Collet', 'Louis Foster', 'Graham Rahal']);
const ncSpell = nameSpeller(['Tyler Reddick', 'Ryan Blaney', 'Joey Logano', 'Shane van Gisbergen', 'Austin Dillon']);
const feSpell = nameSpeller(['Pascal Wehrlein', 'António Félix da Costa', 'Lucas di Grassi', 'Norman Nato']);
const FE_TEAMS = ['Jaguar TCS Racing', 'Porsche Formula E Team', 'Mahindra Racing', 'Nissan Formula E Team', 'Envision Racing', 'Andretti Formula E', 'Citroën Racing', 'Cupra Kiro', 'DS Penske', 'Lola Yamaha ABT'];

const row = (t: { columns: string[]; rows: string[][] } | undefined, name: string): Record<string, string> | undefined => {
  const at = t?.columns.indexOf('Driver') ?? -1;
  const r = t?.rows.find(x => x[at] === name);
  return r && t ? Object.fromEntries(t.columns.map((c, i) => [c, r[i]])) : undefined;
};

describe('names', () => {
  it('compares two spellings by their words, case and accents aside', () => {
    expect(nameKey('Alex Palou')).toBe(nameKey('Álex Palou'));
    expect(nameKey('António Félix Da Costa')).toBe(nameKey('António Félix da Costa'));
    expect(icSpell('Alex Palou')).toBe('Álex Palou');
    expect(icSpell('Scott Dixon')).toBeNull();
  });

  it('spells neither of two names with the same words', () => {
    expect(nameSpeller(['Jo Smith', 'Smith Jo'])('jo smith')).toBeNull();
  });

  it('spells a name drivers.json lists under `also` as the driver’s own', () => {
    const spell = nameSpeller([{ name: 'John Hunter Nemechek', also: ['John H. Nemechek'] }, { name: 'Pepe Martí', also: ['Josep Maria Martí'] }, 'Ty Gibbs']);
    expect(spell('John H. Nemechek')).toBe('John Hunter Nemechek');
    expect(spell('Josep Maria Marti')).toBe('Pepe Martí');
    expect(spell('John Hunter Nemechek')).toBe('John Hunter Nemechek');
    expect(spell('Ty Gibbs')).toBe('Ty Gibbs');
    expect(spell('Joe Gibbs')).toBeNull();
  });

  it("spells Formula E's capitals as drivers.json spells the team, else in ordinary case; mixed case as written", () => {
    const team = teamSpeller(FE_TEAMS);
    expect(team('JAGUAR TCS RACING')).toBe('Jaguar TCS Racing');
    expect(team('DS PENSKE')).toBe('DS Penske');
    expect(team('CITROËN RACING')).toBe('Citroën Racing');
    expect(team('LOLA YAMAHA ABT FORMULA E TEAM')).toBe('Lola Yamaha ABT');
    expect(team('NEW TEAM RACING')).toBe('New Team Racing');
    expect(team('Andretti Global w/ Curb-Agajanian')).toBe('Andretti Global w/ Curb-Agajanian');
    expect(tidyCaps('CUPRA KIRO')).toBe('Cupra Kiro');
  });
});

describe('IndyCar: indycar.com’s results service', () => {
  const events = indycarEvents(fixture('indycar-season-2026.json'), 2026);

  it('lists the season’s eighteen events with their sessions, the latest first', () => {
    expect(events).toHaveLength(18);
    const nashville = events.find(e => e.id === 5531);
    expect(nashville?.name).toBe('Borchetta Bourbon Music City Grand Prix');
    expect(nashville?.sessions.map(s => `${s.id} ${s.name}`)).toEqual(['6748 Race', '6922 Final Practice', '6920 Qualifying', '6919 Practice 1']);
    expect(indycarEvents(fixture('indycar-season-2026.json'), 2025)).toEqual([]);
    expect(indycarEvents('not json', 2026)).toEqual([]);
  });

  it('matches each event to its round by name: the brackets aside, never twice, a sponsor’s new name left unmatched', () => {
    const rounds = [
      { round: 7, name: '110th Indianapolis 500' },
      { round: 12, name: 'Borchetta Bourbon Music City Grand Prix (Nashville Superspeedway)' },
      { round: 15, name: 'Freedom 250 Grand Prix of Washington, D.C.' },
      { round: 16, name: 'Snap-on Makers and Fixers 250 (Milwaukee Mile Race 1)' },
      { round: 17, name: 'Snap-on Milwaukee Mile 250 (Race 2)' },
      { round: 18, name: 'Mission Foods Grand Prix of Monterey' },
      { round: 19, name: 'Acme Grand Prix of Somewhere' },
    ];
    const byRound = matchByName(events, rounds);
    expect(byRound.get(7)?.id).toBe(5526);
    expect(byRound.get(12)?.id).toBe(5531);
    expect(byRound.get(15)?.id).toBe(5549);
    expect(byRound.get(16)?.id).toBe(5522);
    expect(byRound.get(17)?.id).toBe(5521);
    expect(byRound.get(18)?.id).toBe(5519);
    expect(byRound.has(19)).toBe(false);
  });

  it('names the sessions as the pages do: every part of qualifying one session, the grid its first table', () => {
    expect(indycarLabel('Race')).toEqual({ label: 'Race', title: 'Race' });
    expect(indycarLabel('Combined Qualifications')).toEqual({ label: 'Qualifying', title: 'Qualifying' });
    expect(indycarLabel('Qualifying')).toEqual({ label: 'Qualifying', title: 'Qualifying' });
    expect(indycarLabel('Qualifications - Firstone Fast 6')).toEqual({ label: 'Qualifying', title: 'Firestone Fast 6' });
    expect(indycarLabel('Qualifying - Round 1 Group 2')).toEqual({ label: 'Qualifying', title: 'Round 1 Group 2' });
    expect(indycarLabel('Warmup')).toEqual({ label: 'Warm-up', title: 'Warm-up' });
    expect(indycarLabel('Final Practice (Carb Day)')).toEqual({ label: 'Final Practice (Carb Day)', title: 'Final Practice (Carb Day)' });
  });

  it('reads a race: the grid, laps, the winner’s time, each gap, laps down, why a car stopped, the official points', () => {
    const got = indycarSession(fixture('indycar-session-6748.json'), 'Race', icSpell);
    expect(got?.race).toBe(true);
    expect(got?.day).toBe('2026-07-20');
    expect(got?.table.columns).toEqual(['Pos', 'Driver', 'Team', 'Grid', 'Laps', 'Time', 'Pts']);
    expect(got?.table.rows).toHaveLength(25);
    expect(got?.table.rows[0]).toEqual(['1', 'Álex Palou', 'Chip Ganassi Racing', '4', '225', '1:51:38.7603', '53']);
    expect(row(got?.table, 'Josef Newgarden')).toMatchObject({ Pos: '2', Time: '+0.8731', Pts: '40' });
    expect(row(got?.table, 'Louis Foster')).toMatchObject({ Pos: '17', Laps: '223', Time: '+2 laps', Pts: '14' });
    expect(row(got?.table, 'Scott Dixon')).toMatchObject({ Time: '+7 laps' });
    expect(row(got?.table, 'Caio Collet')).toMatchObject({ Pos: '25', Grid: '15', Laps: '17', Time: 'Contact', Pts: '5' });
    expect(got?.table.rows.reduce((n, r) => n + Number(r[6]), 0)).toBe(497);
  });

  // St. Petersburg's race as indycar.com answered it on 14 Nov 2026: a gap past a minute is written as a clock.
  it('reads a gap past a minute as IndyCar writes it, a clock', () => {
    const car = (pos: number, name: string, elapsed: string, difference: string) => ({ PositionFinish: pos, PositionStart: pos, DriverName: name, TeamName: 'T', LapsComplete: 100, LapsDown: 0, Status: 'Running', ElapsedTime: elapsed, Difference: difference, PointsEarned: 10 });
    const raw = JSON.stringify({ SessionDate: '3/1/2026', SessionType: 'R', TrackType: 'S', records: [
      car(1, 'Alex Palou', '01:52:21.6997', '--.----'),
      car(16, 'Alexander Rossi', '01:53:11.3124', '49.6127'),
      car(17, 'Caio Collet', '01:53:23.6771', '01:01.9774'),
    ] });
    expect(indycarSession(raw, 'Race', icSpell)?.table.rows.map(r => r[5])).toEqual(['1:52:21.6997', '+49.6127', '+1:01.9774']);
  });

  it('reads an oval’s qualifying by the run’s total time and its average speed; a car with none “No time”', () => {
    const got = indycarSession(fixture('indycar-session-6920.json'), 'Qualifying', icSpell);
    expect(got?.race).toBe(false);
    expect(got?.day).toBe('2026-07-18');
    expect(got?.table.columns).toEqual(['Pos', 'Driver', 'Team', 'Time', 'Speed']);
    expect(got?.table.rows[0]).toEqual(['1', 'Kyle Kirkwood', 'Andretti Global w/ Curb-Agajanian', '47.5485', '196.852']);
    expect(row(got?.table, 'Graham Rahal')).toMatchObject({ Pos: '25', Time: 'No time', Speed: '' });
  });

  it('reads a road course’s session by the best lap, its gap and the laps run', () => {
    const raw = JSON.stringify({
      SessionName: 'Practice 1',
      SessionDate: '8/7/2026',
      SessionType: 'P',
      TrackType: 'R',
      records: [
        { PositionFinish: 2, DriverName: 'Kyle Kirkwood', TeamName: 'Andretti Global w/ Curb-Agajanian', LapsComplete: 17, BestLapTime: '00:58.6602', Difference: '0.0886' },
        { PositionFinish: 1, DriverName: 'Alex Palou', TeamName: 'Chip Ganassi Racing', LapsComplete: 17, BestLapTime: '00:58.5716', Difference: '--.----' },
        { PositionFinish: 0, DriverName: 'Nobody', IsDeleted: false },
      ],
    });
    const got = indycarSession(raw, 'Practice 1', icSpell);
    expect(got?.table.columns).toEqual(['Pos', 'Driver', 'Team', 'Time', 'Gap', 'Laps']);
    expect(got?.table.rows).toEqual([
      ['1', 'Álex Palou', 'Chip Ganassi Racing', '58.5716', '', '17'],
      ['2', 'Kyle Kirkwood', 'Andretti Global w/ Curb-Agajanian', '58.6602', '+0.0886', '17'],
    ]);
    expect(indycarSession('<html>', 'Practice 1', icSpell)).toBeNull();
    expect(indycarSession(JSON.stringify({ records: [] }), 'Practice 1', icSpell)).toBeNull();
  });

  const nashville = { round: 12, name: 'Borchetta Bourbon Music City Grand Prix (Nashville Superspeedway)', startDate: '2026-07-17', endDate: '2026-07-19' };
  const event = () => events.find(e => e.id === 5531)!;

  it('keeps an event whole as its round: the race dated by its own day, the rest in running order', () => {
    const answers = new Map<number, string | null>([
      [6748, fixture('indycar-session-6748.json')],
      [6920, fixture('indycar-session-6920.json')],
      [6922, JSON.stringify({ SessionType: 'P', records: [] })],
      [6919, JSON.stringify({ SessionType: 'P', records: [] })],
    ]);
    const got = indycarRound(nashville, event(), answers, icSpell);
    expect(got.missed).toEqual([]);
    expect(got.round).toMatchObject({ round: 12, name: nashville.name, date: '2026-07-20' });
    expect(got.round?.sessions.map(s => s.label)).toEqual(['Race']);
    expect(got.round?.others?.map(s => `${s.label}: ${s.tables.map(t => t.title).join(', ')}`)).toEqual(['Qualifying: Qualifying']);
    expect(inShape(got.round ?? undefined)).toBe(true);
  });

  it('keeps nothing from an event with a request unanswered, or a race far from its round’s dates', () => {
    const answers = new Map<number, string | null>([
      [6748, fixture('indycar-session-6748.json')],
      [6920, null],
    ]);
    const got = indycarRound(nashville, event(), answers, icSpell);
    expect(got.round).toBeNull();
    expect(got.missed).toEqual(['Final Practice', 'Qualifying', 'Practice 1']);
    const elsewhere = indycarRound({ ...nashville, startDate: '2026-08-07', endDate: '2026-08-09' }, event(), new Map(event().sessions.map(s => [s.id, s.id === 6748 ? fixture('indycar-session-6748.json') : '{"records":[]}'])), icSpell);
    expect(elsewhere.round).toBeNull();
    expect(elsewhere.missed).toEqual(["the race on 2026-07-20, outside round 12's dates"]);
  });

  it('groups qualifying’s parts in one session, the grid first, then the parts as they ran', () => {
    const part = (title: string, day: string) => JSON.stringify({ SessionDate: day, SessionType: 'Q', TrackType: 'R', records: [{ PositionFinish: 1, DriverName: `${title} leader`, TeamName: 'Team Penske', BestLapTime: '58.4828', LapsComplete: 5 }] });
    const ev = { id: 1, name: 'Test Grand Prix', sessions: [
      { id: 9, name: 'Race' },
      { id: 8, name: 'Warmup' },
      { id: 7, name: 'Combined Qualifying' },
      { id: 6, name: 'Qualifying - Firestone Fast 6' },
      { id: 5, name: 'Qualifying - Round 2' },
      { id: 4, name: 'Qualifying - Round 1 Group 2' },
      { id: 3, name: 'Qualifying - Round 1 Group 1' },
      { id: 2, name: 'Practice 2' },
      { id: 1, name: 'Practice 1' },
    ] };
    const answers = new Map<number, string | null>([
      [9, fixture('indycar-session-6748.json').replace('7/20/2026', '8/9/2026')],
      [8, JSON.stringify({ SessionDate: '8/9/2026', SessionType: 'P', TrackType: 'R', records: [{ PositionFinish: 1, DriverName: 'W', TeamName: 'T', BestLapTime: '00:59.1', LapsComplete: 9 }] })],
      [7, part('Combined', '8/8/2026')],
      [6, part('Fast 6', '8/8/2026')],
      [5, part('Round 2', '8/8/2026')],
      [4, part('Group 2', '8/8/2026')],
      [3, part('Group 1', '8/8/2026')],
      [2, JSON.stringify({ SessionDate: '8/8/2026', SessionType: 'P', TrackType: 'R', records: [{ PositionFinish: 1, DriverName: 'P2', TeamName: 'T', BestLapTime: '00:59.0', LapsComplete: 9 }] })],
      [1, JSON.stringify({ SessionDate: '8/7/2026', SessionType: 'P', TrackType: 'R', records: [{ PositionFinish: 1, DriverName: 'P1', TeamName: 'T', BestLapTime: '00:59.0', LapsComplete: 9 }] })],
    ]);
    const got = indycarRound({ round: 13, name: 'Test Grand Prix', startDate: '2026-08-07', endDate: '2026-08-09' }, ev, answers, icSpell);
    expect(got.round?.others?.map(s => s.label)).toEqual(['Practice 1', 'Practice 2', 'Qualifying', 'Warm-up']);
    expect(got.round?.others?.[2].tables.map(t => t.title)).toEqual(['Qualifying', 'Round 1 Group 1', 'Round 1 Group 2', 'Round 2', 'Firestone Fast 6']);
  });
});

describe('NASCAR: its race feed', () => {
  it('reads a weekend: the finish, each stage’s top ten, practice and qualifying, each car’s team from the race', () => {
    const got = nascarWeekend(fixture('nascar-weekend-5633.json'), 'Race', ncSpell);
    expect(got?.day).toBe('2026-10-18');
    const [race, stage1, stage2] = got?.race?.tables ?? [];
    expect(race.columns).toEqual(['Pos', 'Driver', 'Team', 'Grid', 'Laps', 'Time', 'Pts']);
    expect(race.rows).toHaveLength(37);
    expect(race.rows[0]).toEqual(['1', 'Tyler Reddick', '23XI Racing', '6', '312', '3:01:23', '61']);
    expect(row(race, 'Ryan Blaney')).toMatchObject({ Grid: '1', Time: '+0.801', Pts: '48' });
    expect(row(race, 'Denny Hamlin')).toMatchObject({ Pos: '28', Time: '+1 lap' });
    expect(row(race, 'Austin Dillon')).toMatchObject({ Pos: '37', Laps: '155', Time: 'Accident', Pts: '1' });
    expect(stage1.title).toBe('Stage 1');
    expect(stage1.columns).toEqual(['Pos', 'Driver', 'Team', 'Pts']);
    expect(stage1.rows[0]).toEqual(['1', 'Joey Logano', 'Team Penske', '10']);
    expect(stage2.rows).toHaveLength(10);
    expect(got?.others.map(s => s.label)).toEqual(['Final Practice', 'Qualifying']);
    const [practice] = got?.others[0].tables ?? [];
    expect(practice.columns).toEqual(['Pos', 'Driver', 'Team', 'Time', 'Gap', 'Laps']);
    expect(practice.rows[0]).toEqual(['1', 'Ryan Blaney', 'Team Penske', '26.969', '', '77']);
    expect(row(practice, 'Shane van Gisbergen')).toMatchObject({ Pos: '37', Team: 'Trackhouse Racing', Time: '27.696', Gap: '+0.727' });
    const [qualifying] = got?.others[1].tables ?? [];
    expect(qualifying.title).toBe('Qualifying');
    expect(qualifying.columns).toEqual(['Pos', 'Driver', 'Team', 'Time', 'Speed']);
    expect(qualifying.rows[0]).toEqual(['1', 'Ryan Blaney', 'Team Penske', '26.250', '137.143']);
  });

  it('places a car the feed gives no laps down by its laps against the winner’s (Austin Hill, entered for no points)', () => {
    const feed = JSON.parse(fixture('nascar-weekend-5633.json'));
    const hill = (feed.weekend_race[0].results as { driver_fullname: string; laps_completed: number; diff_laps: number }[]).find(r => r.driver_fullname === 'Austin Hill');
    expect(hill).toMatchObject({ laps_completed: 312, diff_laps: 0 });
    expect(row(nascarWeekend(JSON.stringify(feed), 'Race', ncSpell)?.race?.tables[0], 'Austin Hill')).toMatchObject({ Laps: '312', Time: '' });
    hill!.laps_completed = 304;
    expect(row(nascarWeekend(JSON.stringify(feed), 'Race', ncSpell)?.race?.tables[0], 'Austin Hill')).toMatchObject({ Laps: '304', Time: '+8 laps' });
  });

  it('leaves out a car that did not qualify and a session with no time (called off, the field set by the rule book)', () => {
    const feed = JSON.stringify({
      weekend_race: [{ race_date: '2026-02-22T15:00:00', total_race_time: '0:49:07', results: [
        { finishing_position: 0, driver_fullname: 'Did Not Qualify', team_name: 'X' },
        { finishing_position: 1, starting_position: 1, driver_fullname: 'Tyler Reddick', team_name: '23XI Racing', laps_completed: 60, finishing_status: 'Running', points_earned: 10, diff_laps: 0, diff_time: 0 },
      ] }],
      weekend_runs: [{ run_type: 2, run_name: 'Autotrader 400 Busch Pole Qualifying - Round 1', run_date_utc: '2026-02-22T20:00:00', results: [{ finishing_position: 1, car_number: '45', driver_name: 'Tyler Reddick', best_lap_time: 0, laps_completed: 0 }] }],
    });
    const got = nascarWeekend(feed, 'Duel 1', ncSpell);
    expect(got?.race?.tables[0].rows).toEqual([['1', 'Tyler Reddick', '23XI Racing', '1', '60', '49:07', '10']]);
    expect(got?.race?.label).toBe('Duel 1');
    expect(got?.others).toEqual([]);
    expect(nascarWeekend('<html>', 'Race', ncSpell)).toBeNull();
  });

  it('finds each round’s points race by its day, and the Duels the Daytona 500 round also holds', () => {
    const list = JSON.stringify([
      { race_id: 5593, race_type_id: 2, race_name: 'Cook Out Clash at Bowman Gray', race_date: '2026-02-04T18:00:00' },
      { race_id: 5595, race_type_id: 2, race_name: 'America 250 Florida Duel at DAYTONA', race_date: '2026-02-12T20:45:00' },
      { race_id: 5594, race_type_id: 2, race_name: 'America 250 Florida Duel at DAYTONA', race_date: '2026-02-12T19:00:00' },
      { race_id: 5596, race_type_id: 1, race_name: 'DAYTONA 500', race_date: '2026-02-15T14:30:00' },
      { race_id: 5597, race_type_id: 1, race_name: 'Autotrader 400', race_date: '2026-02-22T15:00:00' },
      { race_id: 5609, race_type_id: 2, race_name: 'NASCAR All-Star Race', race_date: '2026-05-17T13:00:00' },
    ]);
    const races = nascarRaces(list);
    expect(races).toHaveLength(6);
    const byRound = nascarRoundRaces(races, [
      { round: 1, startDate: '2026-02-15', endDate: '2026-02-15' },
      { round: 2, startDate: '2026-02-22', endDate: '2026-02-22' },
      { round: 3, startDate: '2026-03-01', endDate: '2026-03-01' },
    ]);
    expect(byRound.get(1)?.race.id).toBe(5596);
    expect(byRound.get(1)?.duels.map(d => d.id)).toEqual([5594, 5595]);
    expect(byRound.get(2)).toMatchObject({ race: { id: 5597 }, duels: [] });
    expect(byRound.has(3)).toBe(false);
  });
});

describe('Formula E: fiaformulae.com’s result pages', () => {
  const page = fixture('formula-e-r12-race-2026.html');

  it('lists the season’s rounds by number and a round’s sessions in running order', () => {
    expect(feSeason(2026)).toBe(12);
    const rounds = feRounds(page, 12);
    expect(rounds.size).toBe(17);
    expect(rounds.get(12)).toBe('12-shanghai');
    expect(rounds.get(11)).toBe('11-sanya-fenghuang-international-apt');
    expect(feRounds(page, 11).size).toBe(0);
    expect(feSessions(page, '12-shanghai')).toEqual([
      { key: 'free-practice-1', label: 'Practice 1', kind: 'practice' },
      { key: 'free-practice-2', label: 'Practice 2', kind: 'practice' },
      { key: 'qualifying', label: 'Qualifying', kind: 'qualifying' },
      { key: 'race', label: 'Race', kind: 'race' },
    ]);
  });

  it('reads a race: twenty finishers, the grid, the time or gap, a lapped car, the points with the pole’s', () => {
    const t = feTable(page, 'race', 'Race', feSpell, teamSpeller(FE_TEAMS));
    expect(t?.columns).toEqual(['Pos', 'Driver', 'Team', 'Grid', 'Time', 'Pts']);
    expect(t?.rows).toHaveLength(20);
    expect(t?.rows[0]).toEqual(['1', 'Pascal Wehrlein', 'Porsche Formula E Team', '1', '40:30.411', '28']);
    expect(t?.rows[1]).toEqual(['2', 'António Félix da Costa', 'Jaguar TCS Racing', '5', '+1.633', '19']);
    expect(row(t ?? undefined, 'Norman Nato')).toMatchObject({ Pos: '20', Grid: '20', Time: '+1 lap', Pts: '0' });
    expect(row(t ?? undefined, 'Lucas di Grassi')?.Team).toBe('Lola Yamaha ABT');
    expect(feTable('<html><body>No results</body></html>', 'race', 'Race', feSpell, teamSpeller(FE_TEAMS))).toBeNull();
  });

  it('reads a practice’s gap and qualifying’s classification by their headings', () => {
    const head = (cells: string[]) => `<thead><tr>${cells.map(c => `<th>${c}</th>`).join('')}</tr></thead>`;
    const body = (rows: string[][]) =>
      `<tbody>${rows.map(([p, n, team, ...rest]) => `<tr><td><span>${p}</span></td><th scope="row"><a href="/en/drivers/x">${n}</a><span>${team}</span></th><td>${team}</td>${rest.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>`;
    const practice = `<table>${head(['PosPosition', 'Driver', 'Team', 'Time', 'Gap', 'Time'])}${body([
      ['1', 'Pascal Wehrlein', 'PORSCHE FORMULA E TEAM', '1:09.259', '-', '1:09.259'],
      ['2', 'Jean-Éric Vergne', 'CITROËN RACING', '1:09.449', '+0.190', '1:09.449'],
    ])}</table>`;
    expect(feTable(practice, 'practice', 'Practice 1', feSpell, teamSpeller(FE_TEAMS))?.rows).toEqual([
      ['1', 'Pascal Wehrlein', 'Porsche Formula E Team', '1:09.259', ''],
      ['2', 'Jean-Éric Vergne', 'Citroën Racing', '1:09.449', '+0.190'],
    ]);
    const qualifying = `<table>${head(['PosPosition', 'Driver', 'Team', 'Time', 'Time'])}${body([['—', 'Lucas Di Grassi', 'LOLA YAMAHA ABT FORMULA E TEAM', '1:10.916', '1:10.916']])}</table>`;
    const q = feTable(qualifying, 'qualifying', 'Qualifying', feSpell, teamSpeller(FE_TEAMS));
    expect(q?.columns).toEqual(['Pos', 'Driver', 'Team', 'Time']);
    expect(q?.rows).toEqual([['—', 'Lucas di Grassi', 'Lola Yamaha ABT', '1:10.916']]);
    const race = `<table>${head(['PosPosition', 'Driver', 'Team', 'Grid', 'Time', 'Pts'])}${body([
      ['1', 'Pascal Wehrlein', 'PORSCHE FORMULA E TEAM', '1', '40:30.411', '28'],
      ['DSQ', 'Norman Nato', 'NISSAN FORMULA E TEAM', '20', 'DSQ', '0'],
    ])}</table>`;
    expect(feTable(race, 'race', 'Race', feSpell, teamSpeller(FE_TEAMS))?.rows.map(r => r[0])).toEqual(['1', 'DSQ']);
  });

  it('takes a page’s round only where its place is in the round’s name', () => {
    expect(feSlugFits('12-shanghai', 'Shanghai E-Prix — Race 1')).toBe(true);
    expect(feSlugFits('2-ciudad-de-mexico', 'Mexico City E-Prix')).toBe(true);
    expect(feSlugFits('1-sao-paulo', 'São Paulo E-Prix')).toBe(true);
    expect(feSlugFits('11-sanya-fenghuang-international-apt', 'Sanya E-Prix')).toBe(true);
    expect(feSlugFits('4-jeddah', 'Mexico City E-Prix')).toBe(false);
  });
});

describe('what a run fetches, and what it keeps', () => {
  const old = (round: number, date: string): ResultRound => ({ round, name: `R${round}`, date, sessions: [{ label: 'Race', tables: [{ title: 'Race', columns: ['Pos', 'Driver', 'Team', 'Time', 'Pts'], rows: [['1', 'Alex Palou', 'Chip Ganassi Racing', 'Finished', '51']] }] }] });
  const shaped = (round: number, date: string): ResultRound => ({ round, name: `R${round}`, date, sessions: [{ label: 'Race', tables: [{ title: 'Race', columns: ['Pos', 'Driver', 'Team', 'Grid', 'Laps', 'Time', 'Pts'], rows: [['1', 'Alex Palou', 'Chip Ganassi Racing', '4', '225', '1:51:38.7603', '53']] }] }] });
  const rounds = [
    { round: 1, startDate: '2026-03-01', endDate: '2026-03-01' },
    { round: 2, startDate: '2026-03-08', endDate: '2026-03-08' },
    { round: 3, startDate: '2026-03-15', endDate: '2026-03-15' },
    { round: 4, startDate: '2026-03-22', endDate: '2026-03-22' },
  ];

  it('tells a round stored in this shape by its race’s grid', () => {
    expect(inShape(shaped(1, '2026-03-01'))).toBe(true);
    expect(inShape(old(1, '2026-03-01'))).toBe(false);
    expect(inShape(undefined)).toBe(false);
  });

  it('asks for each started round within a week of its end, and any not yet in this shape, the newest first', () => {
    const now = new Date('2026-03-18T12:00:00Z');
    // Round 1 in shape and settled; round 2 stored before; round 3 within its week; round 4 not started.
    expect(roundsDue(rounds, [shaped(1, '2026-03-01'), old(2, '2026-03-08'), shaped(3, '2026-03-15')], now, 10)).toEqual([3, 2]);
    expect(roundsDue(rounds, null, now, 2)).toEqual([3, 2]);
    expect(roundsDue(rounds, [shaped(1, '2026-03-01'), shaped(2, '2026-03-08')], new Date('2026-03-30T00:00:00Z'), 10)).toEqual([4, 3]);
  });

  it('never asks for a round rounds.json calls off, which has no result to store', () => {
    const now = new Date('2026-03-18T12:00:00Z');
    expect(roundsDue([...rounds.slice(0, 2), { ...rounds[2], cancelled: true }], null, now, 10)).toEqual([2, 1]);
  });

  it('puts the fresh rounds in the stored ones’ place, by date, last season’s dropped', () => {
    const merged = mergeRounds([shaped(2, '2026-03-08')], [old(2, '2026-03-08'), old(1, '2026-03-01'), old(9, '2025-09-01'), old(3, '2025-03-16')], rounds);
    expect(merged.map(r => `${r.round} ${inShape(r)}`)).toEqual(['1 false', '2 true']);
  });

  it('never puts a round fetched again in place of a stored one it lacks a session or a table of', () => {
    const full = (): ResultRound => ({
      ...shaped(3, '2026-03-15'),
      others: [
        { label: 'Practice 1', tables: [{ title: 'Practice 1', columns: ['Pos'], rows: [['1']] }] },
        { label: 'Qualifying', tables: [{ title: 'Qualifying', columns: ['Pos'], rows: [['1']] }, { title: 'Round 2', columns: ['Pos'], rows: [['1']] }] },
      ],
    });
    const noPractice = { ...full(), others: full().others?.slice(1) };
    const oneQualifyingTable = { ...full(), others: [full().others![0], { ...full().others![1], tables: full().others![1].tables.slice(0, 1) }] };
    expect(lacking(noPractice, full())).toEqual(['Practice 1']);
    expect(lacking(oneQualifyingTable, full())).toEqual(['Qualifying']);
    expect(lacking(noPractice, old(3, '2026-03-15'))).toEqual([]);
    expect(lacking(noPractice, undefined)).toEqual([]);
    const stored = [full()];
    expect(mergeRounds([noPractice], stored, rounds)[0]).toBe(stored[0]);
    expect(mergeRounds([oneQualifyingTable], stored, rounds)[0]).toBe(stored[0]);
    const again = full();
    expect(mergeRounds([again], stored, rounds)[0]).toBe(again);
    expect(mergeRounds([noPractice], [old(3, '2026-03-15')], rounds)[0]).toBe(noPractice);
  });

  // Formula E's 2026 season opened in São Paulo on 6 December 2025: a season is told by its rounds' dates, not the year.
  it('keeps a season’s round run the year before, and asks for it only when it is not in this shape', () => {
    const fe = [
      { round: 1, startDate: '2025-12-05', endDate: '2025-12-06' },
      { round: 2, startDate: '2026-01-09', endDate: '2026-01-10' },
    ];
    expect(mergeRounds([shaped(2, '2026-01-10')], [shaped(1, '2025-12-06'), old(2, '2026-01-10')], fe).map(r => r.round)).toEqual([1, 2]);
    expect(roundsDue(fe, [shaped(1, '2025-12-06'), old(2, '2026-01-10')], new Date('2026-11-12T00:00:00Z'), 10)).toEqual([2]);
    expect(roundsDue(fe, [shaped(1, '2025-12-06'), shaped(2, '2026-01-10')], new Date('2026-11-12T00:00:00Z'), 10)).toEqual([]);
  });

  it('spells every kept round’s drivers again as drivers.json does', () => {
    const [r] = respell([old(1, '2026-03-01')], icSpell);
    expect(r.sessions[0].tables[0].rows[0][1]).toBe('Álex Palou');
  });

  it('spells every kept round’s teams again as team-names.json does, a team it does not list as stored', () => {
    const kept: ResultRound = {
      round: 12,
      name: 'Nashville',
      date: '2026-07-20',
      sessions: [{ label: 'Race', tables: [{ title: 'Race', columns: ['Pos', 'Driver', 'Team'], rows: [['1', 'Alex Palou', 'Chip Ganassi Racing'], ['2', 'Marcus Ericsson', 'Andretti Global w/ Curb-Agajanian'], ['3', 'Nobody', '']] }] }],
    };
    const lines: Record<string, string> = { 'Andretti Global w/ Curb-Agajanian': 'Andretti Global' };
    const [r] = respell([kept], icSpell, name => lines[name] ?? name);
    expect(r.sessions[0].tables[0].rows).toEqual([
      ['1', 'Álex Palou', 'Chip Ganassi Racing'],
      ['2', 'Marcus Ericsson', 'Andretti Global'],
      ['3', 'Nobody', ''],
    ]);
    expect(respell([kept], icSpell)[0].sessions[0].tables[0].rows[1][2]).toBe('Andretti Global w/ Curb-Agajanian');
  });
});

// The operator's "Initial where two clash" (26 Nov, family A's codesOf), on family B's pages through its pageData.
describe('a driver’s code', () => {
  const race = (rows: string[][]): ResultRound => ({ round: 1, name: 'Daytona 500', date: '2026-02-15', sessions: [{ label: 'Race', tables: [{ title: 'Race', columns: ['Pos', 'Driver', 'Team'], rows }] }] });

  it('is the surname’s three letters, a suffix dropped and an apostrophe left out', () => {
    expect(madeCode('Ricky Stenhouse Jr.')).toBe('STE');
    expect(madeCode("Pato O'Ward")).toBe('OWA');
    expect(madeCode('Emerson Fittipaldi Jr.')).toBe('FIT');
    expect(madeCode('Shane van Gisbergen')).toBe('GIS');
    expect(madeCode('Christian Ho')).toBe('HO');
    expect(madeCode('Ty Dillon', true)).toBe('TDI');
  });

  it('takes the initial where two of the season would take the same three, and drivers.json’s own', () => {
    const d = familyBData({
      slug: 'nascar-cup',
      name: 'NASCAR Cup',
      season: 2026,
      standings: null,
      calendar: null,
      results: [race([['1', 'Austin Dillon', 'Richard Childress Racing'], ['2', 'Ty Dillon', 'Kaulig Racing'], ['3', 'Ricky Stenhouse Jr.', 'Hyak Motorsports'], ['4', 'Tyler Reddick', '23XI Racing']])],
      teams: [{ name: '23XI Racing', drivers: [{ name: 'Tyler Reddick', code: 'TRE' }] }],
    });
    expect(['Austin Dillon', 'Ty Dillon', 'Ricky Stenhouse Jr.', 'Tyler Reddick'].map(n => codeOf(d, n))).toEqual(['ADI', 'TDI', 'STE', 'TRE']);
  });
});

// O35 PR 6: each round's timetable joined to its stored sessions; the cases are the 2026 rounds whose counts of a kind
// differ (paddock-data e844bde5's calendar against its results, 7 Dec).
describe('a weekend’s sessions', () => {
  const at = (session: string, round = 1): CalendarEntry => ({ start: '2026-05-24T16:45:00Z', end: '2026-05-24T16:45:00Z', dateOnly: false, event: 'x', session, round });
  const got = (label: string): ResultSession => ({ label, tables: [{ title: label, columns: ['Pos', 'Driver'], rows: [['1', 'A']] }] });
  const shape = (units: ReturnType<typeof joinUnits>) => units.map(u => `${u.name}${u.e ? '' : '·untimed'}${u.item ? '·item' : ''}${u.off ? '·off' : ''}=${u.stored?.label ?? '-'}`);

  it('names a session as the pages do, the event’s words dropped', () => {
    expect(pageName('Indianapolis 500 Practice 1')).toBe('Practice 1');
    expect(pageName('Indianapolis 500 Fast Friday Practice')).toBe('Fast Friday');
    expect(pageName('Indianapolis 500 Carb Day Practice')).toBe('Carb Day');
    expect(pageName('Indianapolis 500 Top 12 Qualifying')).toBe('Top 12 Qualifying');
    expect(pageName('FP1 (Jeddah R4)')).toBe('FP1');
    expect(pageName('Race (Madrid R6)')).toBe('Race');
    expect(pageName('America 250 Florida Duel 1 at Daytona')).toBe('Duel 1');
    expect(pageName('Borchetta Bourbon Music City Grand Prix')).toBe('Race');
    expect(pageName('110th Indianapolis 500')).toBe('Race');
    expect(pageName('Oscar Mayer Indy 500 Pit Stop Challenge')).toBeNull();
    expect([kindOf('Final Practice (Carb Day)'), kindOf('Firestone Fast 6'), kindOf('Duel 2'), kindOf('Shakedown')]).toEqual(['practice', 'qualifying', 'race', 'practice']);
  });

  it('joins by kind and order where the counts agree: the Daytona 500, the timetable’s Practice to the store’s Final Practice', () => {
    const daytona = joinUnits(
      ['Practice 1', 'Qualifying', 'America 250 Florida Duel 1 at Daytona', 'America 250 Florida Duel 2 at Daytona', 'Practice 2', 'Practice 3', '68th Daytona 500'].map(s => at(s)),
      ['Practice 1', 'Qualifying', 'Practice 2', 'Final Practice', 'Duel 1', 'Duel 2', 'Race'].map(got),
      [],
    );
    expect(shape(daytona)).toEqual(['Practice 1=Practice 1', 'Qualifying=Qualifying', 'Duel 1=Duel 1', 'Duel 2=Duel 2', 'Practice 2=Practice 2', 'Practice 3=Final Practice', 'Race=Race']);
  });

  it('joins only equal names where the counts differ (FPn is Practice n), and skips a called-off session', () => {
    const madrid = joinUnits(['Shakedown (Madrid R6)', 'FP1 (Madrid R6)', 'FP2 (Madrid R6)', 'Qualifying (Madrid R6)', 'Race (Madrid R6)'].map(s => at(s)), ['Practice 1', 'Practice 2', 'Qualifying', 'Race'].map(got), []);
    expect(shape(madrid)).toEqual(['Shakedown=-', 'FP1=Practice 1', 'FP2=Practice 2', 'Qualifying=Qualifying', 'Race=Race']);
    const atlanta = joinUnits([at('Qualifying'), at('Autotrader 400')], [got('Race')], [{ session: 'Qualifying', note: 'Qualifying was cancelled by rain.', source: 'https://www.nascar.com/x' }]);
    expect(shape(atlanta)).toEqual(['Qualifying·off=-', 'Race=Race']);
  });

  it('makes one Qualifying of the Indianapolis 500’s days, keeps its pit stop contest as an item, and places a stored session the timetable lacks', () => {
    const indy = joinUnits(
      ['Indianapolis 500 Practice 1', 'Indianapolis 500 Qualifying Day 1', 'Indianapolis 500 Top 12 Qualifying', 'Indianapolis 500 Firestone Fast Six', 'Indianapolis 500 Carb Day Practice', 'Oscar Mayer Indy 500 Pit Stop Challenge', '110th Indianapolis 500'].map(s => at(s, 7)),
      ['Practice 1', 'Practice 6', 'Qualifying', 'Final Practice (Carb Day)', 'Race'].map(got),
      [],
    );
    expect(shape(indy)).toEqual(['Practice 1=Practice 1', 'Practice 6·untimed=Practice 6', 'Qualifying=Qualifying', 'Carb Day=Final Practice (Carb Day)', 'Oscar Mayer Indy 500 Pit Stop Challenge·item=-', 'Race=Race']);
    // Milwaukee Race 2: its qualifying shares Race 1's row of the timetable. Formula E's round 1: no timetable at all.
    expect(shape(joinUnits([at('Snap-on Milwaukee Mile 250', 17)], ['Qualifying', 'Race'].map(got), []))).toEqual(['Qualifying·untimed=Qualifying', 'Race=Race']);
    expect(shape(joinUnits([], ['Qualifying', 'Race'].map(got), []))).toEqual(['Qualifying·untimed=Qualifying', 'Race·untimed=Race']);
  });
});

// ── Family B's pages (O35, PR 6), from the saved document ────────────────────
//
// tests/fixtures/family-b-weekends.json: paddock-data e844bde5 as the publisher keeps it (its `about` says what and from
// where), through each series' own setting in content/series/<slug>/meta.json and the kit as KITS.B registers it.

type SlugB = 'indycar' | 'formula-e' | 'nascar-cup';
interface SavedB {
  name: string;
  rounds: CalendarRound[];
  calendar: CalendarEntry[];
  results: ResultRound[];
  standings: Table[];
  teams: SeriesTeam[];
  marks: Record<string, unknown>;
  track: Record<string, string>;
}
const savedB = (JSON.parse(fixture('family-b-weekends.json')) as { series: Record<SlugB, SavedB> }).series;
const SLUGS_B: SlugB[] = ['indycar', 'formula-e', 'nascar-cup'];
const SITES_B = Object.fromEntries(
  SLUGS_B.flatMap(slug => {
    const site = siteOf(slug, (JSON.parse(readFileSync(path.join(process.cwd(), 'content', 'series', slug, 'meta.json'), 'utf8')) as { site?: unknown }).site);
    return site ? [[slug, site]] : [];
  }),
);
const kitB = kit({ marks: (slug, round) => marksIn(savedB[slug as SlugB]?.marks[round]), track: (slug, round) => savedB[slug as SlugB]?.track[round] });

/** A series as the publisher hands it to the kit, then the kit's view of it, as wp-publish.mts applies pageData. */
function pagesB(slug: SlugB, extra: Partial<SeriesData> = {}): Map<string, Page> {
  const s = savedB[slug];
  const d: SeriesData = { slug, name: s.name, season: 2026, sites: SITES_B, standings: s.standings, results: s.results, calendar: s.calendar, rounds: s.rounds, teams: s.teams, ...extra };
  const view = kitB.pageData?.(d) ?? d;
  return new Map([...seriesFamily(view, kitB), ...kitB.weekendPages(view)].map(p => [p.path, p]));
}
const IC = pagesB('indycar');
const FE = pagesB('formula-e');
const NC = pagesB('nascar-cup');
const bodyB = (pages: Map<string, Page>, p: string): string => pages.get(p)?.body ?? '';
const RB = (slug: SlugB, n: number, page = ''): string => `/series/${slug}/2026/round-${n}/${page ? `${page}/` : ''}`;
/** The bar as "label | note", a divider as "— its name", the note's markup dropped. */
const barB = (html: string): string[] =>
  [...(/<nav class="pd-wb".*?<\/nav>/.exec(html)?.[0] ?? '').matchAll(/<span class="pd-wb-div">([^<]+)<\/span>|<(?:a|span)[^>]*>([^<]+)<small>(.*?)<\/small>/g)].map(m =>
    m[1] ? `— ${m[1]}` : `${m[2]} | ${m[3].replace(/<[^>]+>/g, '')}`,
  );
const tagsB = (html: string): string[] => [...html.matchAll(/<em class="pd-wk-tag">([^<]+)<\/em>/g)].map(m => m[1]);
const tabsB = (html: string): string[] => [...html.matchAll(/data-pd-tab="([^"]+)"/g)].map(m => m[1]);

describe('family B: turned on and registered (O35)', () => {
  it('has each series draw Results and its weekends as family B, and the publisher register the kit', () => {
    for (const slug of SLUGS_B) expect(SITES_B[slug]).toMatchObject({ family: 'B' });
    for (const slug of SLUGS_B) expect(SITES_B[slug]?.pages).toEqual(expect.arrayContaining(['results', 'weekends']));
    expect(readFileSync(path.join(process.cwd(), 'scripts', 'wp-publish.mts'), 'utf8')).toContain('B: familyB.kit({');
    expect(kitB.overviewStandings?.({} as SeriesData)).toBe('');
    expect(kitB.resultsFold).toBe(familyBFold);
  });

  it('gives each round an Overview and each session run a page', () => {
    expect(IC.has(RB('indycar', 12))).toBe(true);
    expect(IC.has(RB('indycar', 12, 'race'))).toBe(true);
    expect(IC.has(RB('indycar', 7, 'qualifying'))).toBe(true);
    expect(FE.has(RB('formula-e', 15, 'race'))).toBe(true);
    expect(NC.has(RB('nascar-cup', 1, 'duel-1'))).toBe(true);
    expect(FE.has(RB('formula-e', 15, 'fp3'))).toBe(false);
  });

  it("names Formula E's season as the series does on its Overview and Results (B2), and leaves the others' year", () => {
    expect(bodyB(FE, '/series/formula-e/results/')).toContain(
      '<span>Season 12 · 2025–26 · 17 of 17 rounds run · the latest first</span><a href="/series/formula-e/2026/">Season 12 · 2025–26 →</a>',
    );
    expect(bodyB(FE, '/series/formula-e/')).toContain('<a href="/series/formula-e/2026/">Season 12 · 2025–26 →</a>');
    expect(bodyB(IC, '/series/indycar/results/')).toContain('<span>2026 · 18 of 18 rounds run · the latest first</span><a href="/series/indycar/2026/">The 2026 season →</a>');
  });
});

describe("family B: a round's Overview after its race (O, D, S)", () => {
  it('says who won, on the Monday at Nashville, and puts the race on the Monday in the bar', () => {
    const o = bodyB(IC, RB('indycar', 12));
    expect(o).toContain('<b>Álex Palou</b> won, on the Monday');
    expect(barB(o)).toContain('Race | Mon · PAL');
    expect(barB(o)[0]).toBe('Overview | the weekend');
  });

  it("draws a double-header's two rounds on one bar, its tag, which race, and the other round's card (D)", () => {
    const d14 = bodyB(FE, RB('formula-e', 14));
    expect(tagsB(d14)).toEqual(['Double-header: round 15 on Sunday']);
    expect(d14).toContain('<b>Dan Ticktum</b> won race 1');
    expect(d14).toContain('The double-header’s other round · 15</small><b>Tokyo E-Prix, race 2</b><span>Sunday 26 July · Nyck de Vries won</span>');
    const bar14 = barB(d14);
    expect(bar14[0]).toBe('Overview | round 14');
    expect(bar14.filter(x => x.startsWith('—'))).toEqual(['— Round 15']);
    expect(bar14.indexOf('— Round 15')).toBeGreaterThan(bar14.indexOf('Race | Sat · TIC'));
    expect(barB(bodyB(FE, RB('formula-e', 15))).filter(x => x.startsWith('—'))).toEqual(['— Round 14', '— Round 15']);
    // Milwaukee: two names, one track, touching days.
    expect(tagsB(bodyB(IC, RB('indycar', 16)))).toEqual(['Double-header: round 17 on Sunday']);
  });

  it("draws the Indianapolis 500's sessions by week, and its qualifying as one page of tabs (B3)", () => {
    expect(barB(bodyB(IC, RB('indycar', 7))).filter(x => x.startsWith('—'))).toEqual(['— Week 1', '— Week 2']);
    expect(tabsB(bodyB(IC, RB('indycar', 7, 'qualifying')))).toEqual(['Grid', 'All Cars', 'Top 12', 'Firestone Fast 6']);
    expect(barB(bodyB(IC, RB('indycar', 12))).some(x => x.startsWith('—'))).toBe(false);
  });

  it("marks NASCAR's Chase: its tag, its column, its stages, and its table after the latest race alone (S)", () => {
    const s33 = bodyB(NC, RB('nascar-cup', 33));
    expect(tagsB(s33)).toEqual(['The Chase · race 7 of 10']);
    expect(s33).toContain('Race 33 of 36');
    expect(s33).toContain('<th class="t">Chase</th>');
    expect(s33).toContain('Stage 1 and Stage 2 winners and their points');
    expect(s33).toContain(`href="${RB('nascar-cup', 33, 'race')}#stage-1"`);
    expect(s33).not.toContain('The Chase after race');
    expect(bodyB(NC, RB('nascar-cup', 36))).toContain('The Chase after race 36');
    expect(tabsB(bodyB(NC, RB('nascar-cup', 33, 'race')))).toEqual(['Result', 'Stage 1', 'Stage 2']);
    expect(tagsB(bodyB(NC, RB('nascar-cup', 26)))).toEqual([]);
  });

  it('adds the Daytona Duels to the Results fold (Duel, Race, Total)', () => {
    const nc = savedB['nascar-cup'];
    const fold = familyBFold({ slug: 'nascar-cup', name: nc.name, standings: null, results: nc.results, calendar: null, teams: nc.teams }, nc.results[0]);
    expect(fold).toContain('<th class="n">Duel</th><th class="n">Race</th><th class="n tot">Total</th>');
    expect(fold).toMatch(/Every driver who scored this weekend \(\d+\)/);
    expect(familyBFold({ slug: 'indycar', name: 'IndyCar', standings: null, results: null, calendar: null }, savedB.indycar.results[11])).not.toContain('Duel');
  });

  it("says under the Daytona 500's result that its points are the race's alone, and nowhere else", () => {
    const note = '<p class="pd-wk-note">Points for the race alone; Results adds the Duels’.</p>';
    const r1 = bodyB(NC, RB('nascar-cup', 1, 'race'));
    expect(r1.split(note)).toHaveLength(2);
    // Inside the Result tab, under its table, before the Stage 1 tab.
    expect(r1).toContain(`</tbody></table></div>${note}</section><section class="pd-rt-p" data-pd-tab="Stage 1">`);
    expect(r1.indexOf('data-pd-tab="Result"')).toBeLessThan(r1.indexOf(note));
    for (const p of [RB('nascar-cup', 1, 'duel-1'), RB('nascar-cup', 2, 'race'), RB('nascar-cup', 33, 'race'), RB('indycar', 12, 'race')]) expect(bodyB(p.includes('indycar') ? IC : NC, p)).not.toContain(note);
  });
});

describe('family B: a session called off, and a round still to come', () => {
  it('strikes a called-off session through and gives it no page', () => {
    const note = { session: 'Practice', note: 'Practice was cancelled by rain.', source: 'https://www.nascar.com/' };
    const pages = pagesB('nascar-cup', { rounds: savedB['nascar-cup'].rounds.map(r => (r.round === 33 ? { ...r, calledOff: [note] } : r)) });
    expect(barB(bodyB(pages, RB('nascar-cup', 33))).find(x => x.startsWith('Practice |'))).toMatch(/called off$/);
    expect(pages.has(RB('nascar-cup', 33, 'practice'))).toBe(false);
  });

  it("draws a round with nothing stored as Formula 1's before its weekend, its sessions' pages waiting", () => {
    // Round 15 without its results and without FP3's call-off (rounds.json), so that nothing of it is stored.
    const fe = savedB['formula-e'];
    const pages = pagesB('formula-e', { results: fe.results.filter(r => r.round !== 15), rounds: fe.rounds.map(r => (r.round === 15 ? { ...r, calledOff: [] } : r)) });
    const o = bodyB(pages, RB('formula-e', 15));
    expect(o).not.toContain('Race result');
    expect(o).toContain('<h2>The weekend</h2>');
    expect(bodyB(pages, RB('formula-e', 15, 'race'))).toContain('Not run yet.');
    expect(bodyB(pages, RB('formula-e', 14))).toContain('<span>Sunday 26 July</span>');
  });

  it('draws round 15 under way from its stored call-off alone: FP3 done and called off, qualifying and the race to come', () => {
    const o = bodyB(pagesB('formula-e', { results: savedB['formula-e'].results.filter(r => r.round !== 15) }), RB('formula-e', 15));
    expect(o).toMatch(/<h2>Done so far<\/h2>[\s\S]*<h3>FP3<\/h3>[\s\S]*<p class="pd-sc-empty">Cancelled for heavy rain\.<\/p>[\s\S]*<h2>Still to come<\/h2>/);
    expect([...o.slice(o.indexOf('<h2>Still to come</h2>')).matchAll(/<span class="pd-wk-name">([^<]+)<\/span>/g)].map(m => m[1])).toEqual(['Qualifying', 'Race']);
    expect(barB(o)).toContain('FP3 | Sun · called off');
  });

  it("shows rounds.json's lines from the saved document: a race's marks, IndyCar's track, the next round's place, NASCAR's call-offs", () => {
    const o = bodyB(IC, RB('indycar', 12));
    expect(o).toContain('<span class="pd-wk-marks"><em class="pd-wk-mark">Moved to Monday 20 July by rain</em><em class="pd-wk-mark">Shortened to 225 of 300 laps for the heat</em></span>');
    expect(o).toContain('<dt>Track</dt><dd>1.33-mile, D-shaped concrete oval</dd>');
    expect(o).toContain('<dt>Format</dt><dd>Oval: one practice, qualifying, final practice</dd>');
    expect(o).toContain('<small>Next round · 13</small><b>OnlyBulls Grand Prix of Portland</b><span>Portland · 7–9 August</span>');
    expect(bodyB(NC, RB('nascar-cup', 33))).toContain('<small>Next race · 34</small><b>YellaWood 500</b><span>Talladega · 25 October</span>');
    expect(barB(bodyB(NC, RB('nascar-cup', 27))).filter(x => x.endsWith('called off'))).toEqual(['Practice | Sat · called off', 'Qualifying | Sat · called off']);
  });
});
