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
  /** Copertă reală, când o avem. Altfel folosim culoarea de accent. */
  cover?: string;
};

export const musicTracks: MusicTrack[] = [
  { id: 1, title: "Alo, Alo", category: "Eldad Kids", duration: "2:52", durationSeconds: 172, accent: "pink", audioSrc: "/eldad-kids/audio/alo-alo.mp3", cover: "/eldad-kids/music/n0HTj8DL9X8.jpg" },
  { id: 2, title: "Laudă", category: "Laudă", duration: "3:00", durationSeconds: 180, accent: "yellow", audioSrc: "/eldad-kids/audio/lauda.mp3", cover: "/eldad-kids/music/z3_IzGRJJ6s.jpg" },
  { id: 3, title: "Mare și Sfânt", category: "Închinare", duration: "3:46", durationSeconds: 226, accent: "violet", audioSrc: "/eldad-kids/audio/mare-si-sfant.mp3", cover: "/eldad-kids/music/7Uk7-xA9DGY.jpg" },
  { id: 4, title: "În fiecare zi", category: "Eldad Kids", duration: "4:46", durationSeconds: 286, accent: "cyan", audioSrc: "/eldad-kids/audio/in-fiecare-zi.mp3", cover: "/eldad-kids/music/-NrmmM4Kiks.jpg" },
  { id: 5, title: "Dorința mea", category: "Închinare", duration: "3:50", durationSeconds: 230, accent: "pink", audioSrc: "/eldad-kids/audio/dorinta-mea.mp3", cover: "/eldad-kids/music/A2ZqU9XHbfU.jpg" },
  { id: 6, title: "Lupta de la Gabaon", category: "Povești biblice", duration: "4:14", durationSeconds: 254, accent: "yellow", audioSrc: "/eldad-kids/audio/lupta-de-la-gabaon.mp3", cover: "/eldad-kids/music/qdHkF3lS2FY.jpg" },
  { id: 7, title: "Învață de la Iov", category: "Povești biblice", duration: "3:53", durationSeconds: 233, accent: "cyan", audioSrc: "/eldad-kids/audio/invata-de-la-iov.mp3", cover: "/eldad-kids/music/MWnVOY6CNCk.jpg" },
  { id: 8, title: "Veniți copii de pretutindeni", category: "Eldad Kids", duration: "3:15", durationSeconds: 195, accent: "violet", audioSrc: "/eldad-kids/audio/veniti-copii-de-pretutindeni.mp3", cover: "/eldad-kids/music/7zzRrV9M4-U.jpg" },
  { id: 9, title: "A frânt temeliile morții", category: "Eldad & Eldad Kids", duration: "3:52", durationSeconds: 232, accent: "pink", audioSrc: "/eldad-kids/audio/a-frant-temeliile-mortii.mp3", cover: "/eldad-kids/music/AGBoKjRfoIQ.jpg" },
  { id: 10, title: "Ce minunat e Dumnezeu", category: "Live", duration: "4:30", durationSeconds: 270, accent: "cyan", audioSrc: "/eldad-kids/audio/ce-minunat-e-dumnezeu.mp3", cover: "/eldad-kids/music/hYv4p4mSueU.jpg" },
  { id: 11, title: "Azi mă închin", category: "Colind", duration: "3:52", durationSeconds: 232, accent: "yellow", audioSrc: "/eldad-kids/audio/azi-ma-inchin.mp3", cover: "/eldad-kids/music/fOm5SpZdsE4.jpg" },
];

export function formatPlayerTime(value: number) {
  const safeValue = Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
  const minutes = Math.floor(safeValue / 60);
  const seconds = String(safeValue % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}
