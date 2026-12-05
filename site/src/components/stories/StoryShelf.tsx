"use client";

// Raftul de povești: fiecare poveste e o carte. Cartea aleasă se deschide pe panoul mare,
// care ia culoarea poveștii. La început e aleasă povestea zilei.
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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

function Book({ story, lazy }: { story: ShelfStory; lazy?: boolean }) {
  return (
    <span className={styles.book} data-tone={story.tone}>
      <img
        src={story.image}
        alt=""
        loading={lazy ? "lazy" : undefined}
        style={story.centered ? { objectPosition: "center" } : undefined}
      />
    </span>
  );
}

export function StoryShelf({ stories, today }: { stories: ShelfStory[]; today: string }) {
  const [slug, setSlug] = useState(today);
  const story = stories.find((item) => item.slug === slug) ?? stories[0];
  const href = `/povesti/${story.slug}`;

  // Pe telefon raftul se trage cu degetul: la început aducem în față cartea zilei.
  const shelf = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const list = shelf.current;
    const picked = list?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!list || !picked || list.scrollWidth <= list.clientWidth) return;
    list.scrollLeft = picked.offsetLeft - (list.clientWidth - picked.offsetWidth) / 2;
  }, []);

  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <h1>Povești</h1>
        <p>{stories.length} povești din Biblie. Alege o carte, apoi citește-o sau ascult-o.</p>
      </header>

      <div className={styles.layout}>
        <ul ref={shelf} className={styles.shelf} aria-label="Toate poveștile">
          {stories.map((item) => (
            <li key={item.slug}>
              <button
                type="button"
                className={styles.pick}
                data-tone={item.tone}
                aria-pressed={item.slug === story.slug}
                onClick={() => setSlug(item.slug)}
              >
                <span className={styles.slot}>
                  <Book story={item} lazy />
                  {item.slug === today && <span className={styles.todayMark}>Azi</span>}
                </span>
                <span className={styles.board} aria-hidden />
                <span className={styles.pickTitle}>{item.title}</span>
              </button>
            </li>
          ))}
        </ul>

        <section className={styles.stage} data-tone={story.tone} aria-live="polite" aria-labelledby="poveste-aleasa">
          <Link key={story.slug} href={href} tabIndex={-1} aria-hidden className={styles.stageBook}>
            <Book story={story} />
          </Link>
          <div className={styles.stageCopy}>
            {story.slug === today && <p className={styles.todayLabel}>Povestea zilei</p>}
            <h2 id="poveste-aleasa">{story.title}</h2>
            <p className={styles.summary}>{story.summary}</p>
            <p className={styles.bible}>Din Biblie: {story.bible}</p>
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
          </div>
        </section>
      </div>
    </main>
  );
}
