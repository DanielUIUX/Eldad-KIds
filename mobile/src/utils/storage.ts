// Salvarea pe telefon: favoritele, unde ai rămas la povești, setările, modul copil etc.
// rămân și după ce închizi aplicația. Totul se citește o singură dată, la pornire (cât stă
// ecranul de pornire), apoi ecranele citesc din memorie, fără așteptare. Fiecare schimbare
// se scrie pe telefon în fundal. Datele stau doar pe acest telefon; după conturi, vor fi în cont.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

/** Prefixul cheilor; „v1” ne lasă să schimbăm forma datelor mai târziu. */
const PREFIX = "eldadkids:v1:";

const cache = new Map<string, unknown>();
const onLoaded: (() => void)[] = [];
let loaded = false;

/** Citește tot ce e salvat. Se cheamă o dată, la pornirea aplicației. */
export async function loadSaved() {
  try {
    const keys = (await AsyncStorage.getAllKeys()).filter((k) => k.startsWith(PREFIX));
    const pairs = await AsyncStorage.multiGet(keys);
    for (const [k, v] of pairs) {
      if (v == null) continue;
      try {
        cache.set(k.slice(PREFIX.length), JSON.parse(v));
      } catch {
        // O valoare stricată e ignorată: se folosește valoarea de început.
      }
    }
  } catch {
    // Dacă nu se poate citi, aplicația pornește ca nouă.
  }
  loaded = true;
  onLoaded.splice(0).forEach((f) => f());
}

/** Valoarea salvată sau, dacă nu există, cea de început. */
export function getSaved<T>(key: string, fallback: T): T {
  return cache.has(key) ? (cache.get(key) as T) : fallback;
}

/** Scrie pe telefon (în fundal). */
export function save(key: string, value: unknown) {
  cache.set(key, value);
  AsyncStorage.setItem(PREFIX + key, JSON.stringify(value)).catch(() => {});
}

/**
 * Ca `useState`, dar valoarea se păstrează și după închiderea aplicației.
 * `revive` poate corecta valoarea salvată la pornire (de ex. timpul de ieri devine 0).
 */
export function usePersisted<T>(key: string, initial: T, revive?: (saved: T) => T) {
  const [value, setValue] = useState<T>(() => {
    const saved = getSaved(key, initial);
    return revive ? revive(saved) : saved;
  });
  useEffect(() => {
    save(key, value);
  }, [key, value]);
  return [value, setValue] as const;
}

/** Pentru „depozitele” mici (createStore): le încarcă după pornire și le salvează la schimbare. */
export function persistStore<T>(key: string, store: { get: () => T; set: (v: T) => void; subscribe: (l: () => void) => () => void }) {
  const attach = () => {
    if (cache.has(key)) store.set(cache.get(key) as T);
    store.subscribe(() => save(key, store.get()));
  };
  if (loaded) attach();
  else onLoaded.push(attach);
}

/** Tot ce e salvat pe telefon, ca text citibil (pentru „Descarcă datele mele”). */
export function exportSaved() {
  return JSON.stringify(Object.fromEntries(cache), null, 2);
}
