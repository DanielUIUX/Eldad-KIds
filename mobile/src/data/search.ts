// Căutarea în tot conținutul: cântece, povești, video și evenimente.
// Caută fără diacritice și fără majuscule („lauda” găsește „Laudă”); titlul contează mai mult
// decât descrierea. Când vom avea CMS, căutarea se poate muta pe server.
import { upcomingEvents } from "@/data/events";
import { tracks } from "@/data/music";
import { stories } from "@/data/stories";
import { allVideos, shortDate, type Video } from "@/data/videos";
import type { Tone } from "@/theme";
import { keepHistory } from "@/data/preferences";
import { persistStore } from "@/utils/storage";
import { createStore } from "@/utils/store";

export type ResultKind = "story" | "song" | "video" | "event";

export type SearchResult = {
  kind: ResultKind;
  id: string;
  title: string;
  meta: string;
  image?: number | string;
  tone: Tone;
};

type Entry = SearchResult & { titleKey: string; textKey: string };

/** „Învață de la Iov” → „invata de la iov”. */
// Semnele diacritice „combinate” (U+0300–U+036F) rămase după descompunerea NFD.
const DIACRITICS = new RegExp("[\u0300-\u036f]", "g");

export const normalize = (s: string) => s.normalize("NFD").replace(DIACRITICS, "").toLowerCase().trim();

const INDEX: Entry[] = [
  ...stories.map((s) => ({
    kind: "story" as const,
    id: s.slug,
    title: s.title,
    meta: `${s.category} · ${s.duration} · ${s.age}`,
    image: s.image,
    tone: s.tone,
    titleKey: normalize(s.title),
    textKey: normalize(`${s.category} ${s.summary} ${s.bibleReference} ${s.moral}`),
  })),
  ...tracks.map((t) => ({
    kind: "song" as const,
    id: String(t.id),
    title: t.title,
    meta: `${t.category} · ${t.duration}`,
    image: t.cover,
    tone: t.tone,
    titleKey: normalize(t.title),
    textKey: normalize(t.category),
  })),
  ...upcomingEvents().map((e) => ({
    kind: "event" as const,
    id: e.slug,
    title: e.title,
    meta: `${e.dateLabel} · ${e.city}`,
    image: e.image,
    tone: "yellow" as const,
    titleKey: normalize(e.title),
    textKey: normalize(`${e.typeLabel} ${e.city} ${e.summary}`),
  })),
];

const videoEntry = (v: Video): Entry => ({
  kind: "video",
  id: v.youtubeId,
  title: v.title,
  meta: `${v.kind} · ${shortDate(v.published)}`,
  image: v.thumbnail,
  tone: "violet",
  titleKey: normalize(v.title),
  textKey: normalize(`${v.kind} ${v.description}`),
});

/** Tot ce se poate căuta acum. Videoclipurile se citesc de fiecare dată, pentru că lista lor crește. */
const entries = () => [...INDEX, ...allVideos().map(videoEntry)];

export function search(query: string): SearchResult[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const scored = entries().map((e) => {
    let score = 0;
    for (const w of words) {
      if (e.titleKey.startsWith(w)) score += 5;
      else if (e.titleKey.includes(w)) score += 3;
      else if (e.textKey.includes(w)) score += 1;
      else return { e, score: 0 }; // toate cuvintele trebuie să apară undeva
    }
    return { e, score };
  });
  return scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ e: { titleKey: _t, textKey: _x, ...r } }) => r);
}

/** „Populare acum” (din Figma), cât încă nu avem statistici reale. */
export const POPULAR: SearchResult[] = ["1", "david-si-goliat", "O2WlUjPBMPc"]
  .map((id) => entries().find((e) => e.id === id))
  .filter((e): e is Entry => !!e);

/** Sugestii pentru „N-am găsit nimic”. */
export const SUGGESTIONS = ["David", "Curaj", "Alo, Alo", "Samuel"];

/** Căutările recente (cele mai noi primele, maximum 6). */
export const recentSearches = createStore<string[]>([]);
persistStore("recentSearches", recentSearches);

export function rememberSearch(q: string) {
  // Cu „Istoric pe acest telefon” oprit, nu ținem minte căutările.
  if (!keepHistory.get()) return;
  const t = q.trim();
  if (t.length < 2) return;
  recentSearches.set((list) => [t, ...list.filter((x) => normalize(x) !== normalize(t))].slice(0, 6));
}
