// Modul copil: un spațiu doar pentru copil (Muzică, Video, Povești), fără Shop, linkuri externe
// sau setări. Părintele alege ce vede copilul, cât timp pe zi și cum se iese (întrebare pentru
// adult sau lacătul ținut apăsat 3 secunde). Timpul curge doar cât aplicația e deschisă.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AppState } from "react-native";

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

export function KidModeProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(false);
  const [settings, setSettings] = useState<KidSettings>(DEFAULTS);
  const [used, setUsed] = useState(0);
  const [bonus, setBonus] = useState(0);
  const [foreground, setForeground] = useState(AppState.currentState === "active");

  useEffect(() => {
    const sub = AppState.addEventListener("change", (s) => setForeground(s === "active"));
    return () => sub.remove();
  }, []);

  const limit = settings.minutes === null ? null : settings.minutes * 60 + bonus;
  const remaining = limit === null ? null : Math.max(0, limit - used);
  const timeUp = remaining === 0;

  // Ceasul: o secundă la fiecare secundă, doar cât modul e pornit, aplicația e deschisă
  // și timpul n-a expirat.
  useEffect(() => {
    if (!active || !foreground || timeUp) return;
    const id = setInterval(() => setUsed((u) => u + 1), 1000);
    return () => clearInterval(id);
  }, [active, foreground, timeUp]);

  const start = useCallback((s: KidSettings) => {
    setSettings(s);
    setUsed(0);
    setBonus(0);
    setActive(true);
  }, []);
  const stop = useCallback(() => setActive(false), []);
  const extend = useCallback((minutes: number) => setBonus((b) => b + minutes * 60), []);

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
