// Cine folosește aplicația: un părinte cu cont sau cineva care explorează fără cont.
// Deocamdată nu există conturi reale: login-ul și înregistrarea doar setează starea de aici.
// Când conectăm autentificarea (Google, email), doar acest fișier se schimbă.
import { createContext, useContext, useMemo, useState } from "react";

type Parent = { name: string; email: string };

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
};

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Session["mode"]>(null);
  const [parent, setParent] = useState<Parent | null>(null);
  const [communityBannerClosed, setCommunityBannerClosed] = useState(false);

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
        setMode(null);
      },
      communityBannerClosed,
      closeCommunityBanner: () => setCommunityBannerClosed(true),
    }),
    [mode, parent, communityBannerClosed],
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
