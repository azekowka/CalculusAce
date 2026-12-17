"use client";

import { useSyncExternalStore } from "react";

/**
 * Progress lives in localStorage — no login, no server.
 * Keys are stable so progress survives redeploys.
 */
export type Kind =
  | "hw"
  | "read"
  | "drill"
  | "solved"
  | "review"
  | "plan"
  | "eoc";

export type State = {
  v: 1;
  hw: Record<string, number>;
  read: Record<string, number>;
  drill: Record<string, number>;
  solved: Record<string, number>;
  review: Record<string, number>;
  plan: Record<string, number>;
  /** end-of-chapter review questions & exercises */
  eoc: Record<string, number>;
  days: string[];
};

const KEY = "calculus-ace:v1";

const empty = (): State => ({
  v: 1,
  hw: {},
  read: {},
  drill: {},
  solved: {},
  review: {},
  plan: {},
  eoc: {},
  days: [],
});

const SERVER_STATE: State = empty();
let state: State = SERVER_STATE;
let loaded = false;
const listeners = new Set<() => void>();

function today() {
  const d = new Date();
  const p = (n: number) => n.toString().padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<State>) : {};
    state = { ...empty(), ...parsed, v: 1 };
  } catch {
    state = empty();
  }
  const t = today();
  if (!state.days.includes(t)) {
    state = { ...state, days: [...state.days, t].slice(-60) };
    persist();
  }
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    try {
      state = { ...empty(), ...(e.newValue ? JSON.parse(e.newValue) : {}) };
      emit();
    } catch {
      /* ignore malformed */
    }
  });
}

function persist() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full or blocked — progress just won't persist */
  }
}

function emit() {
  for (const l of listeners) l();
}

function subscribe(cb: () => void) {
  load();
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot() {
  load();
  return state;
}

function getServerSnapshot() {
  return SERVER_STATE;
}

export function useProgress(): State {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

function update(fn: (s: State) => State) {
  load();
  state = fn(state);
  persist();
  emit();
}

export const actions = {
  set(kind: Kind, id: string, on: boolean) {
    update((s) => {
      const bucket = { ...s[kind] };
      if (on) bucket[id] = Date.now();
      else delete bucket[id];
      return { ...s, [kind]: bucket };
    });
  },
  toggle(kind: Kind, id: string) {
    load();
    actions.set(kind, id, !state[kind][id]);
  },
  setMany(kind: Kind, ids: string[], on: boolean) {
    update((s) => {
      const bucket = { ...s[kind] };
      for (const id of ids) {
        if (on) bucket[id] = bucket[id] ?? Date.now();
        else delete bucket[id];
      }
      return { ...s, [kind]: bucket };
    });
  },
  exportJson() {
    load();
    return JSON.stringify(state, null, 2);
  },
  importJson(json: string) {
    const parsed = JSON.parse(json) as Partial<State>;
    if (typeof parsed !== "object" || parsed === null)
      throw new Error("bad file");
    update(() => ({ ...empty(), ...parsed, v: 1 }));
  },
  reset() {
    update(() => ({ ...empty(), days: [today()] }));
  },
};

export function count(s: State, kind: Kind, ids?: string[]) {
  if (!ids) return Object.keys(s[kind]).length;
  let n = 0;
  for (const id of ids) if (s[kind][id]) n++;
  return n;
}

/**
 * Consecutive-day streak ending at the latest visit. `load()` records today on
 * the first read, so on the client this ends today; during prerender `days` is
 * empty and no clock is read.
 */
export function streak(s: State) {
  if (s.days.length === 0) return 0;
  const set = new Set(s.days);
  const DAY = 86_400_000;
  const toMs = (iso: string) =>
    Date.UTC(
      Number(iso.slice(0, 4)),
      Number(iso.slice(5, 7)) - 1,
      Number(iso.slice(8, 10)),
    );
  const toIso = (ms: number) => new Date(ms).toISOString().slice(0, 10);
  let t = toMs([...s.days].sort().at(-1) as string);
  let n = 0;
  while (set.has(toIso(t))) {
    n++;
    t -= DAY;
  }
  return n;
}

/* ---------------- settings: theme + language ---------------- */

export type Theme = "system" | "light" | "dark";
export type Lang = "en" | "ru";

const settingsListeners = new Set<() => void>();
function subscribeSettings(cb: () => void) {
  settingsListeners.add(cb);
  return () => settingsListeners.delete(cb);
}

export function useSetting<T extends string>(
  name: "theme" | "lang",
  fallback: T,
): T {
  return useSyncExternalStore(
    subscribeSettings,
    () => (document.documentElement.dataset[name] as T) || fallback,
    () => fallback,
  );
}

export function setSetting(name: "theme" | "lang", value: string) {
  document.documentElement.dataset[name] = value;
  if (name === "lang") document.documentElement.lang = value;
  try {
    window.localStorage.setItem(`ca-${name}`, value);
  } catch {
    /* ignore */
  }
  for (const l of settingsListeners) l();
}
