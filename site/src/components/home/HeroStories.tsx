"use client";

// Varianta 2 de hero: toate poveștile, ca niște fâșii înalte.
// Povestea zilei e deschisă; treci cu mouse-ul sau apeși pe alta și se deschide aceea.
// Pe telefon: povestea aleasă mare, iar celelalte ca poze mici dedesubt.
import Link from "next/link";
import { useState } from "react";
import styles from "./Home.module.css";

export type HeroStory = {
  slug: string;
  title: string;
  /** „Curaj, 6–10 ani” */
  details: string;
  /** „2 min” */
  listen: string;
  image: string;
  focus: string;
};

export function HeroStories({ stories, today }: { stories: HeroStory[]; today: number }) {
  const [active, setActive] = useState(today);
  const current = stories[active];

  return (
    <div className={styles.strips}>
      <ul className={styles.stripRow}>
        {stories.map((story, index) => {
          const open = index === active;
          const href = `/povesti/${story.slug}`;
          return (
            <li
              key={story.slug}
              className={`${styles.strip} ${open ? styles.stripOpen : ""}`}
              onMouseEnter={() => setActive(index)}
            >
              <img src={story.image} alt="" style={{ objectPosition: story.focus }} />
              {open ? (
                <div className={styles.featureCard}>
                  <span className={styles.featureLabel}>{index === today ? "Povestea zilei" : "Poveste"}</span>
                  <h2>{story.title}</h2>
                  <p>{story.details}</p>
                  <div className={styles.actions}>
                    <Link href={href} className={styles.buttonInk}>
                      Citește
                    </Link>
                    <Link href={`${href}?mod=asculta`} className={styles.buttonLine}>
                      Ascultă, {story.listen}
                    </Link>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  className={styles.stripButton}
                  onClick={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  aria-label={`Arată povestea ${story.title}`}
                />
              )}
            </li>
          );
        })}
      </ul>

      {/* Doar pe telefon: pozele mici din care alegi altă poveste. */}
      <ul className={styles.stripThumbs} aria-label="Alte povești">
        {stories.map((story, index) => (
          <li key={story.slug}>
            <button
              type="button"
              className={index === active ? styles.thumbOn : undefined}
              onClick={() => setActive(index)}
              aria-label={story.title}
              aria-pressed={index === active}
            >
              <img src={story.image} alt="" />
            </button>
          </li>
        ))}
      </ul>

      <span className={styles.srOnly} aria-live="polite">
        {current.title}
      </span>
    </div>
  );
}
