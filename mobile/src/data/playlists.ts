// Playlisturile „Pentru fiecare moment” (Figma: Pentru fiecare moment / playlistsRow).
// Cântecele sunt cele reale, după id-urile din src/data/music.ts.
import type { Tone } from "@/theme";

export type Playlist = {
  id: "dimineata" | "masina" | "culcare";
  name: string;
  sub: string;
  icon: "sun" | "car" | "moon";
  tone: Tone;
  /** Cartea de noapte are fundal închis. */
  night?: boolean;
  trackIds: number[];
  total: string;
};

export const playlists: Playlist[] = [
  { id: "dimineata", name: "Dimineața", sub: "Cântece vesele pentru o zi bună", icon: "sun", tone: "yellow", trackIds: [1, 2, 4, 8], total: "14 min" },
  { id: "masina", name: "În mașină", sub: "Povești cântate pentru drum", icon: "car", tone: "cyan", trackIds: [6, 7, 9, 10, 1, 2], total: "22 min" },
  { id: "culcare", name: "La culcare", sub: "Cântece liniștite pentru seară", icon: "moon", tone: "violet", night: true, trackIds: [3, 5, 11], total: "11 min" },
];

/** Fundalul cardului de noapte și al iconiței lui (din Figma). */
export const NIGHT = { bg: "#2B2350", icon: "#3D3270" };
