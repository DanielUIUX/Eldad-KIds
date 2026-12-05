export type Song = {
  /** ID-ul videoclipului de pe YouTube. */
  youtubeId: string;
  title: string;
  kind: string;
  published: string;
  /** Coperta descărcată din canalul Eldad Kids, în /public. */
  thumbnail: string;
};

export const eldadKidsChannelUrl = "https://www.youtube.com/@EldadKids";

/** Cele mai noi cântece, de pe canalul oficial Eldad Kids. */
export const songs: Song[] = [
  {
    youtubeId: "0OsPfCCujFs",
    title: "Samuel",
    kind: "Cântec animat",
    published: "22 octombrie 2026",
    thumbnail: "/eldad-kids/music/0OsPfCCujFs.jpg",
  },
  {
    youtubeId: "Rbr-fvpQUis",
    title: "Daniel în Babilon",
    kind: "Cântec animat",
    published: "9 octombrie 2026",
    thumbnail: "/eldad-kids/music/Rbr-fvpQUis.jpg",
  },
  {
    youtubeId: "O2WlUjPBMPc",
    title: "Cu toată inima",
    kind: "Videoclip oficial",
    published: "13 august 2026",
    thumbnail: "/eldad-kids/music/O2WlUjPBMPc.jpg",
  },
  {
    youtubeId: "0YbhOZSBHYU",
    title: "Sunt doar un copil",
    kind: "Videoclip oficial",
    published: "17 iulie 2026",
    thumbnail: "/eldad-kids/music/0YbhOZSBHYU.jpg",
  },
];

/** Cele două cântece animate, prezentate ca desene animate. */
export const animatedSongs = songs.filter((song) => song.kind === "Cântec animat");

/** Videoclipurile oficiale, fără cele animate. */
export const musicVideos = songs.filter((song) => song.kind !== "Cântec animat");
