"use client";

import { useSyncExternalStore } from "react";

/** A small localStorage-backed value that every component can share. */
export function createStore<T>(key: string, initial: T, parse: (raw: string) => T) {
  let value = initial;
  let loaded = false;
  const listeners = new Set<() => void>();

  const read = () => {
    if (!loaded) {
      loaded = true;
      try {
        const raw = localStorage.getItem(key);
        if (raw !== null) value = parse(raw);
      } catch {
        // Storage can be blocked or hold bad data. The default still works.
      }
    }
    return value;
  };

  const set = (next: T) => {
    value = next;
    loaded = true;
    try {
      localStorage.setItem(key, typeof next === "string" ? next : JSON.stringify(next));
    } catch {
      // The choice still applies to this visit.
    }
    listeners.forEach((notify) => notify());
  };

  const subscribe = (notify: () => void) => {
    listeners.add(notify);
    return () => {
      listeners.delete(notify);
    };
  };

  const useStore = () => useSyncExternalStore(subscribe, read, () => initial);
  return { set, useStore };
}
