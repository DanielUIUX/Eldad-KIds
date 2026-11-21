// Un „depozit” mic de stare, comun pentru toată aplicația, fără provider:
// orice ecran îl poate citi (cu hook-ul `useValue`) și schimba (cu `set`).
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
    /**
     * Hook: valoarea curentă, cu reafișare la schimbare. Se numește `useValue` (nu `use`),
     * ca React și React Compiler să-l trateze ca pe un hook obișnuit, chemat la fiecare
     * afișare. Cu numele `use`, compilatorul îl putea sări și strica ordinea hook-urilor.
     */
    useValue: function useValue() {
      return useSyncExternalStore(subscribe, get, get);
    },
  };
}
