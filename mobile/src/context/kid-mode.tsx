// Modul copil: un spațiu doar pentru copil (Muzică, Video, Povești), fără Shop, linkuri externe
// sau setări. Părintele alege ce vede copilul, cât timp pe zi și cum se iese (întrebare pentru
// adult sau lacătul ținut apăsat 3 secunde). Timpul curge doar cât aplicația e deschisă.
// Totul se păstrează pe telefon: dacă aplicația e închisă și redeschisă, copilul rămâne în
// modul copil, iar timpul folosit azi nu o ia de la capăt. A doua zi, timpul se resetează.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AppState } from "react-native";

import { setKidActive } from "@/data/activity";
import { usePersisted } from "@/utils/storage";

export type ExitMethod = "math" | "hold";

export type KidSettings = {
  music: boolean;
  video: boolean;
  stories: boolean;
  /** Minute pe zi; null = fără limită. */
  minutes: number | null;
  exit: ExitMethod;
};

type KidMode = {
  active: boolean;
  settings: KidSettings;
  /** Secunde folosite azi în modul copil. */
  used: number;
  /** Secunde rămase (null = fără limită). */
  remaining: number | null;
  timeUp: boolean;
  start: (s: KidSettings) => void;
  stop: () => void;
  /** Părintele mai adaugă timp (după pauză). */
  extend: (minutes: number) => void;
};

const DEFAULTS: KidSettings = { music: true, video: true, stories: true, minutes: 30, exit: "math" };

const KidModeContext = createContext<KidMode | null>(null);

/** Timpul folosit într-o zi: secunde folosite și minute adăugate de părinte (în secunde). */
type Clock = { day: string; used: number; bonus: number };

/** „2026-11-21”, după ora telefonului. */
function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

/** Dacă ceasul e de ieri (sau mai vechi), azi începe de la zero. */
const forToday = (c: Clock): Clock => (c.day === todayKey() ? c : { day: todayKey(), used: 0, bonus: 0 });

export function KidModeProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = usePersisted("kid.active", false);
  const [settings, setSettings] = usePersisted<KidSettings>("kid.settings", DEFAULTS);
  const [clock, setClock] = usePersisted<Clock>("kid.clock", { day: "", used: 0, bonus: 0 }, forToday);
  const { used, bonus } = clock;

  // Istoricul activității notează dacă ce se urmărește acum e în Modul copil.
  useEffect(() => {
    setKidActive(active);
  }, [active]);
  const [foreground, setForeground] = useState(AppState.currentState === "active");

  useEffect(() => {
    const sub = AppState.addEventListener("change", (s) => {
      setForeground(s === "active");
      // Revenit în aplicație a doua zi: timpul o ia de la capăt.
      if (s === "active") setClock(forToday);
    });
    return () => sub.remove();
  }, [setClock]);

  const limit = settings.minutes === null ? null : settings.minutes * 60 + bonus;
  const remaining = limit === null ? null : Math.max(0, limit - used);
  const timeUp = remaining === 0;

  // Ceasul: o secundă la fiecare secundă, doar cât modul e pornit, aplicația e deschisă
  // și timpul n-a expirat.
  useEffect(() => {
    if (!active || !foreground || timeUp) return;
    const id = setInterval(() => setClock((c) => {
      const t = forToday(c);
      return { ...t, used: t.used + 1 };
    }), 1000);
    return () => clearInterval(id);
  }, [active, foreground, timeUp, setClock]);

  const start = useCallback((s: KidSettings) => {
    setSettings(s);
    setClock({ day: todayKey(), used: 0, bonus: 0 });
    setActive(true);
  }, [setSettings, setClock, setActive]);
  const stop = useCallback(() => setActive(false), [setActive]);
  const extend = useCallback(
    (minutes: number) => setClock((c) => ({ ...c, bonus: c.bonus + minutes * 60 })),
    [setClock],
  );

  const value = useMemo(
    () => ({ active, settings, used, remaining, timeUp, start, stop, extend }),
    [active, settings, used, remaining, timeUp, start, stop, extend],
  );
  return <KidModeContext.Provider value={value}>{children}</KidModeContext.Provider>;
}

export function useKidMode() {
  const ctx = useContext(KidModeContext);
  if (!ctx) throw new Error("useKidMode trebuie folosit în interiorul <KidModeProvider>");
  return ctx;
}

/** „Mai ai 18 minute” / „Mai ai un minut” / „Fără limită de timp”. */
export function timeLeftLabel(remaining: number | null) {
  if (remaining === null) return "Fără limită de timp";
  const m = Math.ceil(remaining / 60);
  if (m <= 1) return "Mai ai un minut";
  return `Mai ai ${m} minute`;
}

export type KidSection = "music" | "video" | "stories";

/**
 * Ce are voie copilul acum. În afara modului copil totul e permis.
 * `allows(path)` spune dacă o adresă din aplicație poate fi deschisă.
 */
export function useKidAccess() {
  const { active, settings } = useKidMode();
  const can = (s: KidSection) => !active || settings[s];
  const hiddenTabs: ("muzica" | "video" | "povesti" | "cont")[] = active
    ? [
        "cont" as const,
        ...(settings.music ? [] : ["muzica" as const]),
        ...(settings.video ? [] : ["video" as const]),
        ...(settings.stories ? [] : ["povesti" as const]),
      ]
    : [];
  return { kid: active, can, hiddenTabs, allows: (path: string) => kidAllows(path, active, settings) };
}

/** Adresele pe care copilul le poate deschide; orice altceva îl duce înapoi la Acasă. */
export function kidAllows(path: string, active: boolean, settings: KidSettings) {
  if (!active) return true;
  const is = (p: string) => path === p || path.startsWith(`${p}/`);
  if (is("/acasa") || is("/cautare") || is("/parinte-copil")) return true;
  if (is("/muzica") || is("/player")) return settings.music;
  if (is("/video")) return settings.video;
  if (is("/povesti") || is("/poveste")) return settings.stories;
  return false;
}
