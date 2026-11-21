// Un „depozit” mic de stare, comun pentru toată aplicația, fără provider:
// orice ecran îl poate citi (cu hook-ul `use`) și schimba (cu `set`).
// Îl folosim pentru lucruri mărunte: căutările recente, notificările citite.
import { useSyncExternalStore } from "react";

export function createStore<T>(initial: T) {
  let value = initial;
  const listeners = new Set<() => void>();
  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  };
  const get = () => value;
  return {
    get,
    subscribe,
    set(next: T | ((prev: T) => T)) {
      value = typeof next === "function" ? (next as (p: T) => T)(value) : next;
      listeners.forEach((l) => l());
    },
    use: () => useSyncExternalStore(subscribe, get, get),
  };
}
