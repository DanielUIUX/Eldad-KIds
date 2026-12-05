// Videoclipurile. Sunt două surse, unite într-o singură listă:
// - cele incluse în aplicație (mai jos), cu descriere proprie și povestea biblică legată;
// - cele dintr-un playlist YouTube al canalului Eldad Kids, citite automat la pornire.
//   Un videoclip adăugat în playlist apare în aplicație fără nicio actualizare.
// Lista din playlist se păstrează pe telefon, ca să se vadă și fără internet.
import { useMemo } from "react";

import { persistStore } from "@/utils/storage";
import { createStore } from "@/utils/store";

export type Video = {
  youtubeId: string;
  title: string;
  kind: string;
  /** „animat” = cântec animat; „echipa” = videoclip oficial cu echipa; „colind” = colinde. */
  group: "animat" | "echipa" | "colind";
  description: string;
  /** Povestea biblică cu același subiect, dacă există (slug din site/src/data/stories.ts). */
  storySlug?: string;
  /** Data publicării, ex. „22 octombrie 2026”. */
  published: string;
  /** Aceeași dată în format AAAA-LL-ZZ, pentru ordonare (cele mai noi primele). */
  date: string;
  thumbnail: number | string;
};

export const YOUTUBE_CHANNEL = "https://www.youtube.com/@EldadKids";

/** Videoclipurile incluse în aplicație (merg în listă și fără internet). */
const BUILT_IN: Video[] = [
  {
    youtubeId: "0OsPfCCujFs",
    group: "animat",
    description: "Povestea lui Samuel, cântată și animată pe înțelesul copiilor: copilul care a învățat să asculte glasul lui Dumnezeu.",
    storySlug: "samuel-aude-glasul-lui-dumnezeu",
    title: "Samuel",
    kind: "Cântec animat",
    published: "22 octombrie 2026",
    date: "2026-10-22",
    thumbnail: require("../../../site/public/eldad-kids/music/0OsPfCCujFs.jpg"),
  },
  {
    youtubeId: "Rbr-fvpQUis",
    group: "animat",
    description: "Cântec animat Eldad Kids despre Daniel, care a rămas credincios lui Dumnezeu în Babilon.",
    storySlug: "daniel-in-groapa-cu-lei",
    title: "Daniel în Babilon",
    kind: "Cântec animat",
    published: "9 octombrie 2026",
    date: "2026-10-09",
    thumbnail: require("../../../site/public/eldad-kids/music/Rbr-fvpQUis.jpg"),
  },
  {
    youtubeId: "O2WlUjPBMPc",
    group: "echipa",
    description: "Videoclip oficial cu echipa Eldad Kids.",
    title: "Cu toată inima",
    kind: "Videoclip oficial",
    published: "13 august 2026",
    date: "2026-08-13",
    thumbnail: require("../../../site/public/eldad-kids/music/O2WlUjPBMPc.jpg"),
  },
  {
    youtubeId: "0YbhOZSBHYU",
    group: "echipa",
    description: "Videoclip oficial cu echipa Eldad Kids.",
    title: "Sunt doar un copil",
    kind: "Videoclip oficial",
    published: "17 iulie 2026",
    date: "2026-07-17",
    thumbnail: require("../../../site/public/eldad-kids/music/0YbhOZSBHYU.jpg"),
  },
];

/** „22 octombrie 2026” → „22 oct 2026” (ca în Figma). */
export function shortDate(date: string) {
  const [d, m, y] = date.split(" ");
  return `${d} ${m.slice(0, 3)} ${y}`;
}

// ---------- Playlistul YouTube ----------

/** Playlistul din care aplicația ia videoclipurile noi. Se schimbă doar aici. */
export const YOUTUBE_PLAYLIST_ID = "PLEiMGSZW3XQo"; // „Animații creștine”
/** Lista publică a playlistului (ultimele 15 videoclipuri), fără cont și fără cheie. */
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?playlist_id=${YOUTUBE_PLAYLIST_ID}`;

const MONTHS = [
  "ianuarie", "februarie", "martie", "aprilie", "mai", "iunie",
  "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie",
]; // prettier-ignore

/** Videoclipurile citite din playlist (se păstrează pe telefon). */
const playlistVideos = createStore<Video[]>([]);
persistStore("videos.playlist", playlistVideos);

const decode = (t: string) =>
  t
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

/** „"Azi mă închin" | Eldad Kids | Colind | Official Video” → titlu curat, tip și grupă. */
function describe(rawTitle: string): Pick<Video, "title" | "kind" | "group" | "description"> {
  const full = decode(rawTitle);
  const title = full
    .split("|")[0]
    .replace(/["“”„‘’'!]+/g, (m) => (m.includes("!") ? "!" : ""))
    .trim();
  const lower = full.toLowerCase();
  if (lower.includes("animat")) {
    return { title, kind: "Cântec animat", group: "animat", description: "Cântec animat Eldad Kids." };
  }
  if (lower.includes("colaj")) {
    return { title, kind: "Colaj", group: "colind", description: "Mai multe cântece Eldad Kids, unul după altul." };
  }
  if (lower.includes("colind")) {
    return { title, kind: "Colind", group: "colind", description: "Colind cântat de copiii Eldad Kids." };
  }
  return { title, kind: "Videoclip oficial", group: "echipa", description: "Videoclip oficial cu echipa Eldad Kids." };
}

/** Transformă lista publică a playlistului (XML) în videoclipuri. */
export function parseFeed(xml: string): Video[] {
  const out: Video[] = [];
  for (const entry of xml.split("<entry>").slice(1)) {
    const id = /<yt:videoId>([\w-]{6,20})<\/yt:videoId>/.exec(entry)?.[1];
    const rawTitle = /<title>([\s\S]*?)<\/title>/.exec(entry)?.[1];
    const iso = /<published>(\d{4})-(\d{2})-(\d{2})/.exec(entry);
    if (!id || !rawTitle || !iso) continue;
    const [, y, m, d] = iso;
    out.push({
      youtubeId: id,
      ...describe(rawTitle),
      published: `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`,
      date: `${y}-${m}-${d}`,
      // „hqdefault” există pentru orice videoclip; marginile negre se taie la afișare (cover).
      thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    });
  }
  return out;
}

let syncing = false;
/**
 * Citește playlistul și actualizează lista. Se cheamă la pornire și la deschiderea tabului
 * Video. Fără internet sau la orice eroare, rămâne lista salvată data trecută.
 */
export async function syncVideos() {
  if (syncing) return;
  syncing = true;
  try {
    const response = await fetch(FEED_URL);
    if (!response.ok) return;
    const list = parseFeed(await response.text());
    if (list.length) playlistVideos.set(list);
  } catch {
    // rămâne lista veche
  } finally {
    syncing = false;
  }
}

/** Unește videoclipurile incluse cu cele din playlist, cele mai noi primele. */
function merge(fromPlaylist: Video[]) {
  const builtIn = new Set(BUILT_IN.map((v) => v.youtubeId));
  // Un videoclip inclus în aplicație își păstrează descrierea și povestea legată.
  return [...BUILT_IN, ...fromPlaylist.filter((v) => !builtIn.has(v.youtubeId))].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

/** Lista de videoclipuri, pentru ecrane (se reîmprospătează singură când vine playlistul). */
export function useVideos() {
  const fromPlaylist = playlistVideos.useValue();
  return useMemo(() => merge(fromPlaylist), [fromPlaylist]);
}

/** Aceeași listă, pentru cod din afara ecranelor (căutare, favorite). */
export function allVideos() {
  return merge(playlistVideos.get());
}

export function getVideo(id: string) {
  return allVideos().find((v) => v.youtubeId === id);
}

export function youtubeUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}
