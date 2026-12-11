import React, { createContext, useContext, useEffect, useState } from 'react';
import { Plot, SPECIES, SpeciesId } from './plants';

// Fake app state for the demo: session, coins, seed bag, garden.
type Store = {
  startedAt: number | null;
  emergencyLeft: number;
  lastDuration: number;
  lastEarned: number;
  lastGrowth: number;
  coins: number;
  seeds: Partial<Record<SpeciesId, number>>;
  plots: Plot[];
  houseColor: string;
  start: () => void;
  stop: (emergency?: boolean) => void;
  fastForward: () => void;
  buy: (id: SpeciesId) => boolean;
  plant: (index: number, id: SpeciesId) => void;
  setHouseColor: (c: string) => void;
};

const Ctx = createContext<Store | null>(null);

const START_PLOTS: Plot[] = [
  { species: 'tulip', progress: 3.4 },
  { species: 'sunflower', progress: 6.2 },
  { species: 'daisy', progress: 0.9 },
  null,
  { species: 'mushroom', progress: 0.3 },
  { species: 'lavender', progress: 5.5 },
  null,
  null,
];

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [emergencyLeft, setEmergencyLeft] = useState(2);
  const [lastDuration, setLastDuration] = useState(3 * 3600 + 12 * 60);
  const [lastEarned, setLastEarned] = useState(37);
  const [lastGrowth, setLastGrowth] = useState(3.2);
  const [coins, setCoins] = useState(145);
  const [seeds, setSeeds] = useState<Partial<Record<SpeciesId, number>>>({ daisy: 2, tulip: 1 });
  const [plots, setPlots] = useState<Plot[]>(START_PLOTS);
  const [houseColor, setHouseColor] = useState('#F1E6CF');

  // pretend the session started a little while ago so there's something to see
  const start = () => setStartedAt(Date.now() - 47 * 60 * 1000);

  const stop = (emergency = false) => {
    if (!startedAt) return;
    const secs = (Date.now() - startedAt) / 1000;
    const hours = secs / 3600;
    const earned = Math.floor(hours * 10) + (emergency ? 0 : 5);
    setLastDuration(secs);
    setLastEarned(earned);
    setLastGrowth(emergency ? 0 : hours);
    setCoins((c) => c + earned);
    if (!emergency) setPlots((ps) => ps.map((p) => (p ? { ...p, progress: p.progress + hours } : p)));
    else setEmergencyLeft((n) => Math.max(0, n - 1));
    setStartedAt(null);
  };

  const fastForward = () => setStartedAt((s) => (s ? s - 3600 * 1000 : s));

  const buy = (id: SpeciesId) => {
    const cost = SPECIES[id].cost;
    if (!cost || coins < cost) return false;
    setCoins((c) => c - cost);
    setSeeds((s) => ({ ...s, [id]: (s[id] ?? 0) + 1 }));
    return true;
  };

  const plant = (index: number, id: SpeciesId) => {
    if (!seeds[id]) return;
    setSeeds((s) => ({ ...s, [id]: (s[id] ?? 1) - 1 }));
    setPlots((ps) => ps.map((p, i) => (i === index ? { species: id, progress: 0 } : p)));
  };

  return (
    <Ctx.Provider
      value={{ startedAt, emergencyLeft, lastDuration, lastEarned, lastGrowth, coins, seeds, plots, houseColor, start, stop, fastForward, buy, plant, setHouseColor }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useSession() {
  const s = useContext(Ctx);
  if (!s) throw new Error('useSession must be inside SessionProvider');
  return s;
}

/** Re-renders every second so timers tick. */
export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

/** Hours of the current session (0 if none). */
export function useLiveHours() {
  const { startedAt } = useSession();
  const now = useNow();
  return startedAt ? (now - startedAt) / 3600000 : 0;
}
