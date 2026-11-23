// Favoritele: cântece, povești, videoclipuri și evenimente marcate cu ♥.
// Fiecare favorit are o cheie: „song:3”, „story:david-si-goliat”, „video:0OsPfCCujFs”.
// Se păstrează pe telefon; după conturi, se vor salva în cont.
import { createContext, useCallback, useContext, useMemo } from "react";
import { usePersisted } from "@/utils/storage";

export type FavoriteKind = "song" | "story" | "video" | "event";

type Favorites = {
  keys: string[];
  has: (kind: FavoriteKind, id: string | number) => boolean;
  toggle: (kind: FavoriteKind, id: string | number) => void;
  /** Șterge toate favoritele (la ștergerea contului). */
  clear: () => void;
};

const FavoritesContext = createContext<Favorites | null>(null);

const keyOf = (kind: FavoriteKind, id: string | number) => `${kind}:${id}`;

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  // Cele mai noi primele.
  const [keys, setKeys] = usePersisted<string[]>("favorites", []);

  const has = useCallback((kind: FavoriteKind, id: string | number) => keys.includes(keyOf(kind, id)), [keys]);
  const toggle = useCallback((kind: FavoriteKind, id: string | number) => {
    const k = keyOf(kind, id);
    setKeys((list) => (list.includes(k) ? list.filter((x) => x !== k) : [k, ...list]));
  }, [setKeys]);

  const clear = useCallback(() => setKeys([]), [setKeys]);

  const value = useMemo(() => ({ keys, has, toggle, clear }), [keys, has, toggle, clear]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites trebuie folosit în interiorul <FavoritesProvider>");
  return ctx;
}

/** Inima unui singur element: [e favorit?, schimbă]. */
export function useFavorite(kind: FavoriteKind, id: string | number | undefined) {
  const { has, toggle } = useFavorites();
  const on = id !== undefined && has(kind, id);
  return [on, () => id !== undefined && toggle(kind, id)] as const;
}
