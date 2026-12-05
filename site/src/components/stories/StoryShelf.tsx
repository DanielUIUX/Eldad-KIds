"use client";

// Raftul de povești: cărțile stau în picioare, cu cotorul spre tine.
// Apeși pe un cotor și cartea se întoarce cu coperta în față; dedesubt apar detaliile ei.
// La început e întoarsă povestea zilei.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { StoryTone } from "@/data/stories";
import styles from "@/app/povesti/StoriesPage.module.css";

export type ShelfStory = {
  slug: string;
  title: string;
  summary: string;
  /** Primele propoziții ale poveștii, arătate ca o pagină deschisă. */
  opening: string;
  tone: StoryTone;
  image: string;
  centered: boolean;
  bible: string;
  listen: string;
};

export function StoryShelf({ stories, today }: { stories: ShelfStory[]; today: string }) {
  const router = useRouter();
  const [slug, setSlug] = useState(today);
  const index = Math.max(
    0,
    stories.findIndex((item) => item.slug === slug),
  );
  const story = stories[index];
  const href = `/povesti/${story.slug}`;
  const step = (by: number) => setSlug(stories[(index + by + stories.length) % stories.length].slug);

  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <h1>Povești</h1>
        <p>{stories.length} povești din Biblie. Scoate o carte de pe raft, apoi citește-o sau ascult-o.</p>
      </header>

      <section className={styles.stage} data-tone={story.tone} aria-labelledby="poveste-aleasa">
        <div className={styles.shelf}>
          <ul className={styles.books} aria-label="Toate poveștile">
            {stories.map((item) => {
              const open = item.slug === story.slug;
              return (
                <li key={item.slug}>
                  <button
                    type="button"
                    className={styles.book}
                    data-tone={item.tone}
                    aria-pressed={open}
                    aria-label={open ? `Citește ${item.title}` : item.title}
                    onClick={() => (open ? router.push(`/povesti/${item.slug}`) : setSlug(item.slug))}
                  >
                    <span className={styles.spine}>
                      <span className={styles.spineTitle}>{item.title}</span>
                    </span>
                    <span className={styles.cover}>
                      <img
                        src={item.image}
                        alt=""
                        style={item.centered ? { objectPosition: "center" } : undefined}
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <span className={styles.board} aria-hidden />
        </div>

        <div className={styles.detail}>
          <div className={styles.copy} aria-live="polite">
            {story.slug === today && <p className={styles.todayLabel}>Povestea zilei</p>}
            <h2 id="poveste-aleasa">{story.title}</h2>
            <p className={styles.summary}>{story.summary}</p>
            <div className={styles.actions}>
              <Link href={href} className={styles.read}>
                Citește
              </Link>
              <Link href={`${href}?mod=asculta`} className={styles.listen}>
                Ascultă, {story.listen}
              </Link>
            </div>
          </div>

          <div className={styles.opening}>
            <p className={styles.openingLabel}>Așa începe povestea</p>
            <p className={styles.openingText}>{story.opening}</p>
            <p className={styles.openingBible}>Din Biblie: {story.bible}</p>
          </div>
        </div>

        <div className={styles.turn}>
          <p>
            Povestea {index + 1} din {stories.length}
          </p>
          <div>
            <button type="button" onClick={() => step(-1)} aria-label="Povestea dinainte">
              <ChevronLeft size={22} aria-hidden />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Povestea următoare">
              <ChevronRight size={22} aria-hidden />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
