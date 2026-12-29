"use client";

import { useSyncExternalStore } from "react";
import { createStore } from "./store";

export interface Preferences {
  text: 0 | 1 | 2 | 3;
  contrast: boolean;
  calm: boolean;
  solid: boolean;
  links: boolean;
  spacing: boolean;
}

export const defaults: Preferences = {
  text: 0,
  contrast: false,
  calm: false,
  solid: false,
  links: false,
  spacing: false,
};

const store = createStore<Preferences>("a11y", defaults, (raw) => {
  const saved = JSON.parse(raw) ?? {};
  const flag = (name: keyof Preferences) => saved[name] === true;
  return {
    text: [0, 1, 2, 3].includes(saved.text) ? saved.text : 0,
    contrast: flag("contrast"),
    calm: flag("calm"),
    solid: flag("solid"),
    links: flag("links"),
    spacing: flag("spacing"),
  };
});

export const setPreferences = store.set;
export const usePreferences = store.useStore;

const query = "(prefers-reduced-motion: reduce)";
function subscribe(notify: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

/** True when the system or the visitor asked for less motion. */
export function useCalm() {
  const system = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  return usePreferences().calm || system;
}
