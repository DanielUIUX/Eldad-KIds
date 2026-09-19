export type MusicAccent = "pink" | "cyan" | "yellow" | "violet";

export type MusicTrack = {
  id: number;
  title: string;
  category: string;
  duration: string;
  durationSeconds: number;
  accent: MusicAccent;
  /**
   * Când avem fișierul / URL-ul audio real, îl adăugăm aici.
   * Playerul global știe deja să folosească un <audio> real.
   */
  audioSrc?: string;
};

export const musicTracks: MusicTrack[] = [
  {
    id: 1,
    title: "Cântăm împreună",
    category: "Eldad Kids",
    duration: "3:24",
    durationSeconds: 204,
    accent: "pink",
  },
  {
    id: 2,
    title: "Bucuria mea",
    category: "Laudă",
    duration: "2:48",
    durationSeconds: 168,
    accent: "yellow",
  },
  {
    id: 3,
    title: "Isus mă iubește",
    category: "Pentru cei mici",
    duration: "3:12",
    durationSeconds: 192,
    accent: "cyan",
  },
  {
    id: 4,
    title: "Cu Tine în fiecare zi",
    category: "Închinare",
    duration: "3:05",
    durationSeconds: 185,
    accent: "violet",
  },
  {
    id: 5,
    title: "O inimă mulțumitoare",
    category: "Laudă",
    duration: "3:37",
    durationSeconds: 217,
    accent: "pink",
  },
  {
    id: 6,
    title: "Nu sunt singur",
    category: "Credință",
    duration: "2:56",
    durationSeconds: 176,
    accent: "cyan",
  },
  {
    id: 7,
    title: "Aleluia, cântăm",
    category: "Eldad Kids",
    duration: "3:18",
    durationSeconds: 198,
    accent: "yellow",
  },
  {
    id: 8,
    title: "Pacea Ta",
    category: "Închinare",
    duration: "3:42",
    durationSeconds: 222,
    accent: "violet",
  },
];

export const musicFilters = [
  "Toate",
  "Eldad Kids",
  "Laudă",
  "Pentru cei mici",
  "Închinare",
];

export const musicPlaylists = [
  {
    title: "Cântăm împreună",
    subtitle: "12 cântece · 36 min",
    accent: "pink" as MusicAccent,
  },
  {
    title: "Dimineți cu bucurie",
    subtitle: "9 cântece · 28 min",
    accent: "yellow" as MusicAccent,
  },
  {
    title: "Pentru cei mici",
    subtitle: "14 cântece · 41 min",
    accent: "cyan" as MusicAccent,
  },
  {
    title: "Momente liniștite",
    subtitle: "8 cântece · 26 min",
    accent: "violet" as MusicAccent,
  },
];

export function formatPlayerTime(value: number) {
  const safeValue = Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
  const minutes = Math.floor(safeValue / 60);
  const seconds = String(safeValue % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}
