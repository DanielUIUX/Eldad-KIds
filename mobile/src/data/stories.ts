// Poveștile biblice: aceleași ca pe site (src/data/stories.ts din rădăcina repo-ului).
// Aici ținem doar ce folosesc ecranele de listă; textul complet vine odată cu ecranul de poveste.
import type { Tone } from "@/theme";

export type Story = {
  slug: string;
  title: string;
  category: string;
  duration: string;
  age: string;
  tone: Tone;
  bibleReference: string;
  summary: string;
};

export const stories: Story[] = [
  {
    slug: "david-si-goliat",
    title: "David și uriașul Goliat",
    category: "Curaj",
    duration: "7–8 min",
    age: "6–10 ani",
    tone: "violet",
    bibleReference: "1 Samuel 17",
    summary:
      "David era doar un tânăr păstor, dar a ales să se încreadă în Dumnezeu atunci când toți ceilalți se temeau de Goliat.",
  },
  {
    slug: "daniel-in-groapa-cu-lei",
    title: "Daniel în groapa cu lei",
    category: "Credincioșie",
    duration: "7 min",
    age: "6–10 ani",
    tone: "yellow",
    bibleReference: "Daniel 6",
    summary: "Daniel a continuat să se roage lui Dumnezeu chiar atunci când o lege nedreaptă încerca să-l oprească.",
  },
  {
    slug: "isus-potoleste-furtuna",
    title: "Isus potolește furtuna",
    category: "Încredere",
    duration: "5–6 min",
    age: "4–8 ani",
    tone: "cyan",
    bibleReference: "Marcu 4:35–41",
    summary: "Ucenicii s-au speriat când o furtună puternică a lovit barca, dar au descoperit că Isus era cu ei.",
  },
  {
    slug: "samuel-aude-glasul-lui-dumnezeu",
    title: "Samuel Îl ascultă pe Dumnezeu",
    category: "Ascultare",
    duration: "5–6 min",
    age: "4–8 ani",
    tone: "pink",
    bibleReference: "1 Samuel 3:1–10",
    summary: "Samuel era încă un copil atunci când Dumnezeu l-a chemat, iar el a învățat să răspundă.",
  },
  {
    slug: "isus-hraneste-cinci-mii-de-oameni",
    title: "Isus hrănește mulțimea",
    category: "Generozitate",
    duration: "6–7 min",
    age: "5–9 ani",
    tone: "yellow",
    bibleReference: "Ioan 6:1–13",
    summary: "Un băiat a oferit puținul pe care îl avea, iar Isus l-a folosit pentru a hrăni o mulțime întreagă.",
  },
  {
    slug: "zacheu-se-schimba",
    title: "Zacheu și întâlnirea cu Isus",
    category: "Schimbare",
    duration: "6 min",
    age: "5–9 ani",
    tone: "violet",
    bibleReference: "Luca 19:1–10",
    summary: "Zacheu voia doar să-L vadă pe Isus, dar întâlnirea cu El i-a schimbat felul de a trăi.",
  },
];

/** „7–8 min” → „7 min”, pentru butonul „Ascultă · 7 min”. */
export function listenMinutes(duration: string) {
  const m = duration.match(/\d+/);
  return m ? `${m[0]} min` : duration;
}
