// Favoritele: cântece, povești, videoclipuri și evenimente marcate cu ♥.
// Fiecare favorit are o cheie: „song:3”, „story:david-si-goliat”, „video:0OsPfCCujFs”.
// Deocamdată se țin cât e deschisă aplicația; după conturi, se vor salva în cont.
import { createContext, useCallback, useContext, useMemo, useState } from "react";

export type FavoriteKind = "song" | "story" | "video" | "event";

type Favorites = {
  keys: string[];
  has: (kind: FavoriteKind, id: string | number) => boolean;
  toggle: (kind: FavoriteKind, id: string | number) => void;
};

const FavoritesContext = createContext<Favorites | null>(null);

const keyOf = (kind: FavoriteKind, id: string | number) => `${kind}:${id}`;

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  // Cele mai noi primele.
  const [keys, setKeys] = useState<string[]>([]);

  const has = useCallback((kind: FavoriteKind, id: string | number) => keys.includes(keyOf(kind, id)), [keys]);
  const toggle = useCallback((kind: FavoriteKind, id: string | number) => {
    const k = keyOf(kind, id);
    setKeys((list) => (list.includes(k) ? list.filter((x) => x !== k) : [k, ...list]));
  }, []);

  const value = useMemo(() => ({ keys, has, toggle }), [keys, has, toggle]);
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
