// Istoricul activității: ce s-a urmărit (video), ascultat (muzică) și citit sau ascultat (povești),
// când și cât timp. Părintele îl vede în Cont → Istoric activitate, inclusiv ce a făcut copilul
// în Modul copil. Se păstrează doar pe acest telefon, ultimele 30 de zile.
// Timpul se numără doar cât conținutul chiar rulează și aplicația e deschisă.
import { useEffect, useState } from "react";
import { AppState } from "react-native";

import { keepHistory } from "@/data/preferences";
import { persistStore } from "@/utils/storage";
import { createStore } from "@/utils/store";

export type ActivityKind = "video" | "song" | "story";

export type ActivityEntry = {
  id: string;
  kind: ActivityKind;
  /** Id-ul videoclipului, al cântecului sau slug-ul poveștii. */
  ref: string;
  title: string;
  /** Pentru povești: „Citită” sau „Ascultată”. */
  detail?: string;
  /** Când a început (ms). */
  start: number;
  /** Cât a durat, în secunde. */
  seconds: number;
  /** true = s-a întâmplat în Modul copil. */
  kid: boolean;
};

export const activity = createStore<ActivityEntry[]>([]);
persistStore("activity.log", activity);

/** Modul copil e pornit acum? Îl ține la zi KidModeProvider. */
let kidActive = false;
export function setKidActive(on: boolean) {
  kidActive = on;
}

/** Aceeași activitate reluată în mai puțin de 10 minute se adună la rândul de dinainte. */
const MERGE_GAP = 10 * 60 * 1000;
const KEEP_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_ENTRIES = 400;

/** Adaugă `seconds` la istoric (sau la ultimul rând, dacă e aceeași activitate). */
export function addActivity(kind: ActivityKind, ref: string, title: string, seconds: number, detail?: string) {
  if (!keepHistory.get() || seconds <= 0) return;
  const now = Date.now();
  activity.set((list) => {
    const last = list[0];
    const same =
      last &&
      last.kind === kind &&
      last.ref === ref &&
      last.detail === detail &&
      last.kid === kidActive &&
      now - (last.start + last.seconds * 1000) < MERGE_GAP;
    const next = same
      ? [{ ...last, seconds: last.seconds + seconds }, ...list.slice(1)]
      : [{ id: `${now}-${kind}-${ref}`, kind, ref, title, detail, start: now - seconds * 1000, seconds, kid: kidActive }, ...list];
    return next.filter((e) => now - e.start < KEEP_MS).slice(0, MAX_ENTRIES);
  });
}

export function clearActivity() {
  activity.set([]);
}

/**
 * Numără timpul cât `running` e adevărat și aplicația e deschisă, apoi îl scrie în istoric:
 * la fiecare 15 secunde și când se oprește (pauză, alt conținut, ieșire din ecran).
 */
export function useActivityTimer(kind: ActivityKind, ref: string | undefined, title: string, running: boolean, detail?: string) {
  const [foreground, setForeground] = useState(AppState.currentState === "active");
  useEffect(() => {
    const sub = AppState.addEventListener("change", (s) => setForeground(s === "active"));
    return () => sub.remove();
  }, []);

  const on = running && foreground && !!ref;
  useEffect(() => {
    if (!on || !ref) return;
    let since = Date.now();
    const flush = () => {
      const secs = Math.floor((Date.now() - since) / 1000);
      if (secs > 0) {
        since += secs * 1000;
        addActivity(kind, ref, title, secs, detail);
      }
    };
    const id = setInterval(flush, 15_000);
    return () => {
      clearInterval(id);
      flush();
    };
  }, [on, kind, ref, title, detail]);
}

/** „6 min”, „1 h 20 min”, „sub 1 min”. */
export function durationLabel(seconds: number) {
  if (seconds < 60) return "sub 1 min";
  const m = Math.round(seconds / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const rest = m % 60;
  return rest ? `${h} h ${rest} min` : `${h} h`;
}
