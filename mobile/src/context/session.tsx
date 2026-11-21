// Cine folosește aplicația: un părinte cu cont sau cineva care explorează fără cont.
// Deocamdată nu există conturi reale: login-ul și înregistrarea doar setează starea de aici.
// Când conectăm autentificarea (Google, email), doar acest fișier se schimbă.
import { createContext, useContext, useMemo } from "react";
import { usePersisted } from "@/utils/storage";

type Parent = { name: string; email: string; phone?: string };
/** Doar nume și vârstă, pentru completarea automată la înscrieri. Copiii nu au cont. */
export type Child = { name: string; age: number };

type Session = {
  /** null = n-a ales încă (vede Welcome). */
  mode: "parent" | "guest" | null;
  parent: Parent | null;
  signIn: (parent: Parent) => void;
  explore: () => void;
  signOut: () => void;
  /** Bannerul comunității de pe Acasă, odată închis, nu mai apare (rămâne în Cont). */
  communityBannerClosed: boolean;
  closeCommunityBanner: () => void;
  children: Child[];
  updateParent: (p: Parent) => void;
  setChildren: (c: Child[]) => void;
};

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  // Se păstrează pe telefon: părintele rămâne conectat și după ce închide aplicația.
  const [mode, setMode] = usePersisted<Session["mode"]>("session.mode", null);
  const [parent, setParent] = usePersisted<Parent | null>("session.parent", null);
  const [communityBannerClosed, setCommunityBannerClosed] = usePersisted("session.communityBannerClosed", false);
  const [kids, setKids] = usePersisted<Child[]>("session.children", []);

  const value = useMemo<Session>(
    () => ({
      mode,
      parent,
      signIn: (p) => {
        setParent(p);
        setMode("parent");
      },
      explore: () => {
        setParent(null);
        setMode("guest");
      },
      signOut: () => {
        setParent(null);
        setKids([]);
        setMode(null);
      },
      communityBannerClosed,
      closeCommunityBanner: () => setCommunityBannerClosed(true),
      children: kids,
      updateParent: (p) => setParent(p),
      setChildren: setKids,
    }),
    [mode, parent, communityBannerClosed, kids, setMode, setParent, setCommunityBannerClosed, setKids],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession trebuie folosit în interiorul <SessionProvider>");
  return ctx;
}

/** „Daniel Bran” → „Daniel”. */
export function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || name;
}

/** „Daniel Bran” → „DB” (pentru avatar). */
export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}
