import { useSyncExternalStore } from "react";

// Per-browser trainer stats per case: {[caseId]: {seen: number, again: number}}.
const KEY = "cube-trainer-v1";
let state = {};
try {
  const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
  state = raw && typeof raw === "object" ? raw : {};
} catch { state = {}; }
const subs = new Set();
const emit = () => subs.forEach((f) => f());

function save(next) {
  state = next;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage off: keep in memory */ }
  emit();
}

export function markTrainer(id, result) {
  const prev = state[id] || { seen: 0, again: 0 };
  save({
    ...state,
    [id]: {
      seen: prev.seen + 1,
      again: prev.again + (result === "again" ? 1 : 0),
    },
  });
}

export function useTrainer() {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => state);
}
