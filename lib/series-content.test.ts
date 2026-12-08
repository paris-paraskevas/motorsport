import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { hasWeekendNote, loadTitleRaces, weekendNoteKey, type TitleRaceFile, type WeekendNotesFile } from './series-content';

// A made-up series whose title race file is whatever `served` holds, for the shapes the loader leaves out.
const fixture = vi.hoisted(() => ({ served: null as unknown }));
vi.mock('./content-fs', async importOriginal => {
  const actual = await importOriginal<typeof import('./content-fs')>();
  const readFile: typeof actual.readFile = async (p, enc) =>
    String(p).replace(/\\/g, '/').includes('/content/series/o30-fixture/') ? JSON.stringify(fixture.served) : actual.readFile(p, enc);
  return { ...actual, readFile, default: { ...actual.default, readFile } };
});

describe('loadTitleRaces', () => {
  it('reads each named season that has a whole file, oldest first, and leaves out the rest', async () => {
    const races = await loadTitleRaces('f1', [2026, 2025, 1999, 2025]);
    expect(races.map(r => r.season)).toEqual([2025, 2026]);
    expect(races[0].drivers.map(d => d.name)).toEqual(['Lando Norris', 'Max Verstappen', 'Oscar Piastri']);
    expect(races[1].decider?.round).toBe(19);
    expect(races[1].decider?.drivers?.find(d => d.name === 'Lewis Hamilton')).toEqual({ name: 'Lewis Hamilton', team: 'Ferrari', before: 241, position: 2, after: 259 });
    expect(await loadTitleRaces('f1', [])).toEqual([]);
    expect(await loadTitleRaces('no-such-series', [2025])).toEqual([]);
  });

  it('leaves out a file whose decider names a round it does not hold after the first, or lacks its three whole (O30)', async () => {
    const whole = JSON.parse(readFileSync(path.join(process.cwd(), 'content/series/f1/title-race-2026.json'), 'utf8')) as TitleRaceFile;
    const dec = whole.decider!;
    const load = async (decider: unknown) => {
      fixture.served = { ...whole, decider };
      return (await loadTitleRaces('o30-fixture', [2026])).length;
    };
    expect(await load(dec)).toBe(1);
    // The last round's decider, as 2025's: neither a round nor drivers.
    expect(await load({ ...dec, round: undefined, drivers: undefined })).toBe(1);
    expect(await load({ ...dec, round: 1 })).toBe(0);
    expect(await load({ ...dec, round: 24 })).toBe(0);
    expect(await load({ ...dec, round: undefined })).toBe(0);
    expect(await load({ ...dec, drivers: undefined })).toBe(0);
    expect(await load({ ...dec, drivers: dec.drivers!.slice(0, 2) })).toBe(0);
    expect(await load({ ...dec, drivers: dec.drivers!.map((x, k) => (k === 2 ? { ...x, position: '2' } : x)) })).toBe(0);
    expect(await load({ ...dec, drivers: dec.drivers!.map((x, k) => (k === 0 ? { name: x.name, team: x.team, position: x.position, after: x.after } : x)) })).toBe(0);
    expect(await load({ ...dec, drivers: dec.drivers!.map((x, k) => (k === 1 ? { ...x, position: null } : x)) })).toBe(1);
  });
});

// R14 (2026-09-28): a race-weekend page is indexed, and the sitemap advertises
// it, only when the weekend carries an authored note with text. One predicate
// for the route's robots rule and the sitemap, so they cannot drift.

const notes: WeekendNotesFile = {
  [weekendNoteKey(2026, 1)]: { lead: 'Russell won the opener from pole', note: 'He lost the lead to Leclerc on the opening lap and took it back on lap ten.' },
  [weekendNoteKey(2026, 2)]: { lead: 'A lead alone', note: '   ' },
};

describe('hasWeekendNote', () => {
  it('is true for a season and round whose note carries text', () => {
    expect(hasWeekendNote(notes, 2026, 1)).toBe(true);
  });

  it('is false for a missing round, an empty note, another season, or no notes file at all', () => {
    expect(hasWeekendNote(notes, 2026, 3)).toBe(false);
    expect(hasWeekendNote(notes, 2026, 2)).toBe(false);
    expect(hasWeekendNote(notes, 2025, 1)).toBe(false);
    expect(hasWeekendNote(null, 2026, 1)).toBe(false);
    expect(hasWeekendNote(undefined, 2026, 1)).toBe(false);
  });
});
