import { useSyncExternalStore } from "react";

export type Edition = "light" | "black";

/** Saved choice; the script in __root.tsx reads the same key before first paint. */
export const EDITION_KEY = "cv-edition";
export const DEFAULT_EDITION: Edition = "black";

const listeners = new Set<() => void>();

function read(): Edition {
  return document.documentElement.classList.contains("dark") ? "black" : "light";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setEdition(edition: Edition) {
  document.documentElement.classList.toggle("dark", edition === "black");
  try {
    localStorage.setItem(EDITION_KEY, edition);
  } catch {
    // Private browsing: the choice still holds for this visit.
  }
  listeners.forEach((l) => l());
}

export function useEdition(): Edition {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_EDITION);
}
