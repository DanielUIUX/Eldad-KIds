// Pagina Povești: un raft cu cărți. Alegi o carte și povestea ei se deschide pe panoul mare.
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StoryShelf, type ShelfStory } from "@/components/stories/StoryShelf";
import { stories } from "@/data/stories";
import { listenMinutes, storyOfToday } from "@/lib/story-narration";

export const metadata: Metadata = {
  title: "Povești | Eldad Kids",
  description: "Povești din Biblie pentru copii, de citit sau de ascultat.",
};

// Povestea zilei se schimbă la miezul nopții; pagina se reface o dată pe oră.
export const revalidate = 3600;

/** Cuvintele cu cratimă („S-au”, „le-a”) nu se rup la capăt de rând. */
function keepHyphens(text: string) {
  return text.replace(/(\p{L})-(\p{L})/gu, "$1\u2011$2");
}

/** Primele două propoziții ale poveștii, întregi (fără text tăiat la mijloc). */
function opening(paragraph: string) {
  const sentences = paragraph.match(/[^.!?]+[.!?]+/g) ?? [paragraph];
  return keepHyphens(sentences.slice(0, 2).join("").trim());
}

export default function StoriesPage() {
  const today = storyOfToday(stories);
  const list: ShelfStory[] = stories.map((story) => ({
    slug: story.slug,
    title: story.title,
    summary: keepHyphens(story.summary),
    opening: opening(story.paragraphs[0]),
    moral: keepHyphens(story.moral),
    tone: story.tone,
    image: story.image,
    centered: story.imageFocus === "center",
    bible: story.bibleReference,
    listen: listenMinutes(story),
  }));

  return (
    <>
      <Header />
      <StoryShelf stories={list} today={today.slug} />
      <Footer />
    </>
  );
}
