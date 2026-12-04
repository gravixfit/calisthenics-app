import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Activity, Gender, Goal } from './nutrition';
import { Level } from './data/exercises';

export interface Profile {
  name: string;
  gender: Gender;
  age: number;
  height: number;
  weight: number;
  activity: Activity;
  goal: Goal;
  level: Level;
}

export interface WorkoutLog {
  date: string; // YYYY-MM-DD
  programId: string;
  dayIndex: number;
  durationSec: number;
  setsDone: number;
}

export interface FoodEntry {
  id: string;
  foodId: string;
  grams: number;
}

export interface AppState {
  profile: Profile | null;
  programId: string | null;
  nextDay: Record<string, number>; // programId -> next day index
  workouts: WorkoutLog[];
  food: Record<string, FoodEntry[]>; // date -> entries
  water: Record<string, number>; // date -> ml
  weights: { date: string; kg: number }[];
}

const EMPTY: AppState = {
  profile: null,
  programId: null,
  nextDay: {},
  workouts: [],
  food: {},
  water: {},
  weights: [],
};

const KEY = 'calisthenics-app-state-v1';

export function todayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

type Updater = (s: AppState) => AppState;

const Ctx = createContext<{ state: AppState; update: (fn: Updater) => void; reset: () => void } | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(EMPTY);
  const [loaded, setLoaded] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setState({ ...EMPTY, ...JSON.parse(raw) });
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (!loaded) return;
    if (first.current) {
      first.current = false;
      return;
    }
    AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state, loaded]);

  const update = useCallback((fn: Updater) => setState((s) => fn(s)), []);
  const reset = useCallback(() => {
    setState(EMPTY);
    AsyncStorage.removeItem(KEY).catch(() => {});
  }, []);

  if (!loaded) return null;
  return <Ctx.Provider value={{ state, update, reset }}>{children}</Ctx.Provider>;
}

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useStore outside provider');
  return c;
}

/** Consecutive days (ending today or yesterday) with at least one workout. */
export function streak(workouts: WorkoutLog[]): number {
  const days = new Set(workouts.map((w) => w.date));
  const d = new Date();
  if (!days.has(todayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(todayKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
