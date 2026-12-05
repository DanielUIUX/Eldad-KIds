// Ajutoare pentru „Ascultă” la povești, la fel ca în aplicație (mobile/src/components/story/narration.ts).
import type { StoryAudio, StoryItem } from "@/data/stories";

export type Sentence = { paragraph: number; text: string };

/**
 * Împarte povestea în propoziții, ținând minte din ce paragraf vine fiecare.
 * Aceeași regulă ca în aplicație, ca numărul propozițiilor să se potrivească cu `sentenceStarts`.
 */
export function toSentences(paragraphs: string[]): Sentence[] {
  return paragraphs.flatMap((p, paragraph) =>
    (p.match(/[^.!?»]+[.!?]+[»”"]?\s*/g) ?? [p])
      .map((text) => ({ paragraph, text: text.trim() }))
      .filter((s) => s.text),
  );
}

/** Vocea aleasă de copil, dacă povestea o are; altfel prima voce a poveștii. */
export function pickVoice(story: StoryItem, voiceId: string | null | undefined) {
  return story.voices?.find((v) => v.id === voiceId) ?? story.voices?.[0];
}

/**
 * Secunda la care începe fiecare propoziție: din înregistrare, dacă le are pe toate,
 * altfel estimată după lungimea propozițiilor.
 */
export function sentenceStarts(audio: StoryAudio | undefined, sentences: Sentence[], total: number) {
  if (audio?.sentenceStarts?.length === sentences.length) return audio.sentenceStarts;
  const chars = sentences.map((s) => s.text.length);
  const sum = chars.reduce((a, b) => a + b, 0) || 1;
  let acc = 0;
  return chars.map((c) => {
    const t = (acc / sum) * total;
    acc += c;
    return t;
  });
}

/** 75 → „1:15”. */
export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Pentru „Ascultă · 2 min”: durata înregistrării, dacă povestea are una. */
export function listenMinutes(story: StoryItem) {
  const seconds = story.voices?.[0]?.seconds;
  if (seconds) return `${Math.max(1, Math.round(seconds / 60))} min`;
  const m = story.duration.match(/\d+/);
  return m ? `${m[0]} min` : story.duration;
}

/** Povestea zilei: se schimbă în fiecare zi, la fel ca în aplicație. */
export function storyOfToday(stories: StoryItem[], now = Date.now()) {
  return stories[Math.floor(now / 86_400_000) % stories.length];
}
