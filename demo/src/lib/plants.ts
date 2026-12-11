// Plant species. Every plant is a little blob creature in Sir Moss's style.
export type SpeciesId = 'daisy' | 'tulip' | 'mushroom' | 'lavender' | 'sunflower' | 'cactus' | 'moonflower' | 'goldsun';

export type Species = {
  id: SpeciesId;
  name: string;
  hours: number; // hours outside to fully bloom
  cost: number; // coins; 0 = prize-only
  prize?: string; // how to win it if not buyable
  body: string;
  accent: string;
  note: string;
};

export const SPECIES: Record<SpeciesId, Species> = {
  daisy: { id: 'daisy', name: 'Daisy', hours: 2, cost: 15, body: '#F2EAD3', accent: '#FFFFFF', note: 'Quick and cheerful. Great first seed.' },
  tulip: { id: 'tulip', name: 'Tulip', hours: 3, cost: 20, body: '#F5B3C4', accent: '#E8578A', note: 'Blooms after one good afternoon outside.' },
  mushroom: { id: 'mushroom', name: 'Mushroom', hours: 4, cost: 30, body: '#EBDCC4', accent: '#D9534F', note: 'Chunky, cozy, loves long sessions.' },
  lavender: { id: 'lavender', name: 'Lavender', hours: 5, cost: 40, body: '#CDBDE8', accent: '#8E6CC9', note: 'Calm and a little sleepy.' },
  sunflower: { id: 'sunflower', name: 'Sunflower', hours: 10, cost: 80, body: '#D49A4A', accent: '#F6C83E', note: 'Big, bright, worth the wait.' },
  cactus: { id: 'cactus', name: 'Cactus', hours: 15, cost: 120, body: '#7FB77E', accent: '#F28DB2', note: 'Grumpy. Grows very slowly. Very proud bloom.' },
  moonflower: { id: 'moonflower', name: 'Moonflower', hours: 8, cost: 0, prize: '2nd place · weekly', body: '#DCE6F7', accent: '#FFFFFF', note: 'Glows softly. Prize seed.' },
  goldsun: { id: 'goldsun', name: 'Golden Sunflower', hours: 12, cost: 0, prize: 'Moss Boss prize', body: '#E8B54A', accent: '#FFAA1F', note: 'Only for the Moss Boss.' },
};

export const SHOP_ORDER: SpeciesId[] = ['daisy', 'tulip', 'mushroom', 'lavender', 'sunflower', 'cactus'];
export const PRIZE_ORDER: SpeciesId[] = ['goldsun', 'moonflower'];

export type Plot = { species: SpeciesId; progress: number } | null; // progress in hours outside

export const STAGE_NAMES = ['Seed', 'Sprout', 'Bud', 'Bloom'];

export function stageOf(progress: number, hours: number): 0 | 1 | 2 | 3 {
  const p = progress / hours;
  if (p >= 1) return 3;
  if (p >= 0.5) return 2;
  if (p >= 0.15) return 1;
  return 0;
}

/** Deterministic little garden for a friend, so visiting their yard looks real. */
export function friendGarden(seed: number, weekHours: number): Plot[] {
  const pool: SpeciesId[] = ['daisy', 'tulip', 'mushroom', 'lavender', 'sunflower', 'cactus', 'moonflower'];
  const out: Plot[] = [];
  let s = seed;
  const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const filled = Math.min(8, Math.round(2 + weekHours / 5));
  for (let i = 0; i < 8; i++) {
    if (i >= filled) {
      out.push(null);
      continue;
    }
    const sp = pool[Math.floor(rand() * pool.length)];
    out.push({ species: sp, progress: SPECIES[sp].hours * (0.1 + rand() * 1.1) });
  }
  if (weekHours > 25) out[0] = { species: 'goldsun', progress: 99 };
  return out;
}
