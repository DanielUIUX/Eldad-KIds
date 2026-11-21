// Unde a rămas copilul în fiecare poveste: pagina la care a ajuns și dacă a terminat-o.
// Folosit de „Continuă să citești” din Povești și de cartea care se redeschide la aceeași pagină.
// Deocamdată se ține doar cât e deschisă aplicația; după conturi, se va salva în cont.
import { createContext, useCallback, useContext, useMemo, useState } from "react";

type Progress = { page: number; total: number; done: boolean };

type Reading = {
  progress: Record<string, Progress>;
  /** Ultima poveste deschisă și neterminată (pentru „Continuă să citești”). */
  lastSlug: string | null;
  savePage: (slug: string, page: number, total: number) => void;
  markRead: (slug: string) => void;
};

const ReadingContext = createContext<Reading | null>(null);

export function ReadingProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<Record<string, Progress>>({});
  const [lastSlug, setLastSlug] = useState<string | null>(null);

  const savePage = useCallback((slug: string, page: number, total: number) => {
    setProgress((p) => ({ ...p, [slug]: { page, total, done: p[slug]?.done ?? false } }));
    setLastSlug(slug);
  }, []);

  const markRead = useCallback((slug: string) => {
    setProgress((p) => ({ ...p, [slug]: { page: 0, total: p[slug]?.total ?? 1, done: true } }));
    setLastSlug((s) => (s === slug ? null : s));
  }, []);

  const value = useMemo(() => ({ progress, lastSlug, savePage, markRead }), [progress, lastSlug, savePage, markRead]);
  return <ReadingContext.Provider value={value}>{children}</ReadingContext.Provider>;
}

export function useReading() {
  const ctx = useContext(ReadingContext);
  if (!ctx) throw new Error("useReading trebuie folosit în interiorul <ReadingProvider>");
  return ctx;
}
