// Unde a rămas copilul în fiecare poveste: pagina la care a ajuns și dacă a terminat-o.
// Folosit de „Continuă să citești” din Povești și de cartea care se redeschide la aceeași pagină.
// Se păstrează pe telefon; după conturi, se va salva în cont.
import { createContext, useCallback, useContext, useMemo } from "react";
import { keepHistory } from "@/data/preferences";
import { usePersisted } from "@/utils/storage";

type Progress = { page: number; total: number; done: boolean };

type Reading = {
  progress: Record<string, Progress>;
  /** Ultima poveste deschisă și neterminată (pentru „Continuă să citești”). */
  lastSlug: string | null;
  savePage: (slug: string, page: number, total: number) => void;
  markRead: (slug: string) => void;
  /** Șterge tot istoricul de citire (când părintele oprește istoricul). */
  clear: () => void;
};

const ReadingContext = createContext<Reading | null>(null);

export function ReadingProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = usePersisted<Record<string, Progress>>("reading.progress", {});
  const [lastSlug, setLastSlug] = usePersisted<string | null>("reading.lastSlug", null);

  // Cu „Istoric pe acest telefon” oprit, nu ținem minte nimic.
  const savePage = useCallback((slug: string, page: number, total: number) => {
    if (!keepHistory.get()) return;
    setProgress((p) => ({ ...p, [slug]: { page, total, done: p[slug]?.done ?? false } }));
    setLastSlug(slug);
  }, [setProgress, setLastSlug]);

  const markRead = useCallback((slug: string) => {
    if (!keepHistory.get()) return;
    setProgress((p) => ({ ...p, [slug]: { page: 0, total: p[slug]?.total ?? 1, done: true } }));
    setLastSlug((s) => (s === slug ? null : s));
  }, [setProgress, setLastSlug]);

  const clear = useCallback(() => {
    setProgress({});
    setLastSlug(null);
  }, [setProgress, setLastSlug]);

  const value = useMemo(
    () => ({ progress, lastSlug, savePage, markRead, clear }),
    [progress, lastSlug, savePage, markRead, clear],
  );
  return <ReadingContext.Provider value={value}>{children}</ReadingContext.Provider>;
}

export function useReading() {
  const ctx = useContext(ReadingContext);
  if (!ctx) throw new Error("useReading trebuie folosit în interiorul <ReadingProvider>");
  return ctx;
}
