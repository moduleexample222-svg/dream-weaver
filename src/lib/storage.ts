import { useEffect, useState } from "react";

export type Task = {
  id: string;
  title: string;
  points: number; // 1-10
  completedDates: string[]; // YYYY-MM-DD
};

export type Category = {
  id: string;
  name: string;
  emoji: string;
  tasks: Task[];
};

export type AppState = {
  goal: string;
  categories: Category[];
  totalPoints: number;
};

const KEY = "ascend.app.v1";

const empty: AppState = { goal: "", categories: [], totalPoints: 0 };

export function loadState(): AppState {
  if (typeof window === "undefined") return empty;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    return { ...empty, ...JSON.parse(raw) };
  } catch {
    return empty;
  }
}

export function useAppState() {
  const [state, setState] = useState<AppState>(empty);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(loadState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, hydrated]);

  return [state, setState, hydrated] as const;
}

export const todayKey = () => new Date().toISOString().slice(0, 10);

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}

// Level system: every 100 points = 1 level
export function levelInfo(totalPoints: number) {
  const level = Math.floor(totalPoints / 100) + 1;
  const intoLevel = totalPoints % 100;
  return { level, percent: intoLevel };
}
