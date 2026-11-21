// Înscrierile la evenimente făcute de părinte (Cont → Înscrierile mele).
// Deocamdată se țin cât e deschisă aplicația; când avem server, înscrierea se trimite organizatorilor.
import { createContext, useCallback, useContext, useMemo, useState } from "react";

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
};

const EnrollmentsContext = createContext<Enrollments | null>(null);

export function EnrollmentsProvider({ children }: { children: React.ReactNode }) {
  const [list, setList] = useState<Enrollment[]>([]);

  const add = useCallback((e: Omit<Enrollment, "id" | "createdAt">) => {
    const item = { ...e, id: `${Date.now()}`, createdAt: new Date().toISOString() };
    setList((l) => [item, ...l]);
    return item;
  }, []);
  const cancel = useCallback((id: string) => setList((l) => l.filter((x) => x.id !== id)), []);

  const value = useMemo(() => ({ list, add, cancel }), [list, add, cancel]);
  return <EnrollmentsContext.Provider value={value}>{children}</EnrollmentsContext.Provider>;
}

export function useEnrollments() {
  const ctx = useContext(EnrollmentsContext);
  if (!ctx) throw new Error("useEnrollments trebuie folosit în interiorul <EnrollmentsProvider>");
  return ctx;
}
