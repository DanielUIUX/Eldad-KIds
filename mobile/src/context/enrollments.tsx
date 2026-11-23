// Înscrierile la evenimente făcute de părinte (Cont → Înscrierile mele).
// Se păstrează pe telefon; când avem server, înscrierea se trimite organizatorilor.
import { createContext, useCallback, useContext, useMemo } from "react";
import { usePersisted } from "@/utils/storage";

export type Enrollment = {
  id: string;
  eventSlug: string;
  childName: string;
  childAge: number;
  notes?: string;
  phone: string;
  createdAt: string;
};

type Enrollments = {
  list: Enrollment[];
  add: (e: Omit<Enrollment, "id" | "createdAt">) => Enrollment;
  cancel: (id: string) => void;
  /** Șterge toate înscrierile (la ștergerea contului). */
  clear: () => void;
};

const EnrollmentsContext = createContext<Enrollments | null>(null);

export function EnrollmentsProvider({ children }: { children: React.ReactNode }) {
  const [list, setList] = usePersisted<Enrollment[]>("enrollments", []);

  const add = useCallback((e: Omit<Enrollment, "id" | "createdAt">) => {
    const item = { ...e, id: `${Date.now()}`, createdAt: new Date().toISOString() };
    setList((l) => [item, ...l]);
    return item;
  }, [setList]);
  const cancel = useCallback((id: string) => setList((l) => l.filter((x) => x.id !== id)), [setList]);

  const clear = useCallback(() => setList([]), [setList]);

  const value = useMemo(() => ({ list, add, cancel, clear }), [list, add, cancel, clear]);
  return <EnrollmentsContext.Provider value={value}>{children}</EnrollmentsContext.Provider>;
}

export function useEnrollments() {
  const ctx = useContext(EnrollmentsContext);
  if (!ctx) throw new Error("useEnrollments trebuie folosit în interiorul <EnrollmentsProvider>");
  return ctx;
}
