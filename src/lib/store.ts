"use client";

// A tiny store that saves your notes and pipeline moves in the browser
// (localStorage). Swap this file for a real database later.

import { useSyncExternalStore } from "react";
import type { PipelineStage } from "./types";

type Overrides = Record<string, { stage?: PipelineStage; notes?: string }>;

const KEY = "founder-radar:v2"; // v1 held sample founders
const EMPTY: Overrides = {};
const listeners = new Set<() => void>();
let cache: Overrides | null = null;

function read(): Overrides {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY) ?? "{}");
  } catch {
    cache = {};
  }
  return cache!;
}

function write(next: Overrides) {
  cache = next;
  localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keep other open tabs in sync.
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useOverrides() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function setStage(id: string, stage: PipelineStage) {
  const all = read();
  write({ ...all, [id]: { ...all[id], stage } });
}

export function setNotes(id: string, notes: string) {
  const all = read();
  write({ ...all, [id]: { ...all[id], notes } });
}

export function resetAll() {
  write({});
}
