// Cântecele din aplicație: aceleași ca pe site (site/src/data/music.ts).
// Fișierele audio și coperțile vin din site/public/eldad-kids, folosite și de site.
// Mai târziu, lista va veni dintr-un CMS, iar `audio` și `cover` vor fi adrese de internet.
import type { Tone } from "@/theme";

export type Track = {
  id: number;
  title: string;
  category: string;
  duration: string;
  durationSeconds: number;
  tone: Tone;
  /** Fișierul audio: `require(...)` acum, o adresă URL când vom avea CMS. */
  audio: number | string;
  /** Coperta: `require(...)` acum, o adresă URL când vom avea CMS. */
  cover?: number | string;
};

export const tracks: Track[] = [
  {
    id: 1,
    title: "Alo, Alo",
    category: "Eldad Kids",
    duration: "2:52",
    durationSeconds: 172,
    tone: "pink",
    audio: require("../../../site/public/eldad-kids/audio/alo-alo.mp3"),
    cover: require("../../../site/public/eldad-kids/music/n0HTj8DL9X8.jpg"),
  },
  {
    id: 2,
    title: "Laudă",
    category: "Laudă",
    duration: "3:00",
    durationSeconds: 180,
    tone: "yellow",
    audio: require("../../../site/public/eldad-kids/audio/lauda.mp3"),
    cover: require("../../../site/public/eldad-kids/music/z3_IzGRJJ6s.jpg"),
  },
  {
    id: 3,
    title: "Mare și Sfânt",
    category: "Închinare",
    duration: "3:46",
    durationSeconds: 226,
    tone: "violet",
    audio: require("../../../site/public/eldad-kids/audio/mare-si-sfant.mp3"),
    cover: require("../../../site/public/eldad-kids/music/7Uk7-xA9DGY.jpg"),
  },
  {
    id: 4,
    title: "În fiecare zi",
    category: "Eldad Kids",
    duration: "4:46",
    durationSeconds: 286,
    tone: "cyan",
    audio: require("../../../site/public/eldad-kids/audio/in-fiecare-zi.mp3"),
    cover: require("../../../site/public/eldad-kids/music/-NrmmM4Kiks.jpg"),
  },
  {
    id: 5,
    title: "Dorința mea",
    category: "Închinare",
    duration: "3:50",
    durationSeconds: 230,
    tone: "pink",
    audio: require("../../../site/public/eldad-kids/audio/dorinta-mea.mp3"),
    cover: require("../../../site/public/eldad-kids/music/A2ZqU9XHbfU.jpg"),
  },
  {
    id: 6,
    title: "Lupta de la Gabaon",
    category: "Povești biblice",
    duration: "4:14",
    durationSeconds: 254,
    tone: "yellow",
    audio: require("../../../site/public/eldad-kids/audio/lupta-de-la-gabaon.mp3"),
    cover: require("../../../site/public/eldad-kids/music/qdHkF3lS2FY.jpg"),
  },
  {
    id: 7,
    title: "Învață de la Iov",
    category: "Povești biblice",
    duration: "3:53",
    durationSeconds: 233,
    tone: "cyan",
    audio: require("../../../site/public/eldad-kids/audio/invata-de-la-iov.mp3"),
    cover: require("../../../site/public/eldad-kids/music/MWnVOY6CNCk.jpg"),
  },
  {
    id: 8,
    title: "Veniți copii de pretutindeni",
    category: "Eldad Kids",
    duration: "3:15",
    durationSeconds: 195,
    tone: "violet",
    audio: require("../../../site/public/eldad-kids/audio/veniti-copii-de-pretutindeni.mp3"),
    cover: require("../../../site/public/eldad-kids/music/7zzRrV9M4-U.jpg"),
  },
  {
    id: 9,
    title: "A frânt temeliile morții",
    category: "Eldad & Eldad Kids",
    duration: "3:52",
    durationSeconds: 232,
    tone: "pink",
    audio: require("../../../site/public/eldad-kids/audio/a-frant-temeliile-mortii.mp3"),
    cover: require("../../../site/public/eldad-kids/music/AGBoKjRfoIQ.jpg"),
  },
  {
    id: 10,
    title: "Ce minunat e Dumnezeu",
    category: "Live",
    duration: "4:30",
    durationSeconds: 270,
    tone: "cyan",
    audio: require("../../../site/public/eldad-kids/audio/ce-minunat-e-dumnezeu.mp3"),
    cover: require("../../../site/public/eldad-kids/music/hYv4p4mSueU.jpg"),
  },
  {
    id: 11,
    title: "Azi mă închin",
    category: "Colind",
    duration: "3:52",
    durationSeconds: 232,
    tone: "yellow",
    audio: require("../../../site/public/eldad-kids/audio/azi-ma-inchin.mp3"),
    cover: require("../../../site/public/eldad-kids/music/fOm5SpZdsE4.jpg"),
  },
];

/** 69 → „1:09” (la fel ca pe site). */
export function formatTime(value: number) {
  const safe = Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}
