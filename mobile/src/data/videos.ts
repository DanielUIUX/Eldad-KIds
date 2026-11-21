// Videoclipurile: aceleași ca pe site (src/data/songs.ts din rădăcina repo-ului).
// Coperțile vin din public/eldad-kids/music, ca și pe site.
export type Video = {
  youtubeId: string;
  title: string;
  kind: string;
  /** Data publicării, ex. „22 octombrie 2026”. */
  published: string;
  thumbnail: number | string;
};

export const YOUTUBE_CHANNEL = "https://www.youtube.com/@EldadKids";

export const videos: Video[] = [
  {
    youtubeId: "0OsPfCCujFs",
    title: "Samuel",
    kind: "Cântec animat",
    published: "22 octombrie 2026",
    thumbnail: require("../../../public/eldad-kids/music/0OsPfCCujFs.jpg"),
  },
  {
    youtubeId: "Rbr-fvpQUis",
    title: "Daniel în Babilon",
    kind: "Cântec animat",
    published: "9 octombrie 2026",
    thumbnail: require("../../../public/eldad-kids/music/Rbr-fvpQUis.jpg"),
  },
  {
    youtubeId: "O2WlUjPBMPc",
    title: "Cu toată inima",
    kind: "Videoclip oficial",
    published: "13 august 2026",
    thumbnail: require("../../../public/eldad-kids/music/O2WlUjPBMPc.jpg"),
  },
  {
    youtubeId: "0YbhOZSBHYU",
    title: "Sunt doar un copil",
    kind: "Videoclip oficial",
    published: "17 iulie 2026",
    thumbnail: require("../../../public/eldad-kids/music/0YbhOZSBHYU.jpg"),
  },
];

/** „22 octombrie 2026” → „22 oct 2026” (ca în Figma). */
export function shortDate(date: string) {
  const [d, m, y] = date.split(" ");
  return `${d} ${m.slice(0, 3)} ${y}`;
}

export function youtubeUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}
