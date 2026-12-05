// Cardul unei povești: bloc colorat cu ilustrația, titlul, două rânduri despre poveste
// și cele două feluri de a o parcurge. Același pe Acasă și pe pagina Povești.
import Link from "next/link";
import type { StoryItem } from "@/data/stories";
import { listenMinutes } from "@/lib/story-narration";
import styles from "./StoryCard.module.css";

export function StoryCard({ story }: { story: StoryItem }) {
  const href = `/povesti/${story.slug}`;

  return (
    <article className={styles.card} data-tone={story.tone}>
      <Link href={href} tabIndex={-1} aria-hidden className={styles.art}>
        <img
          src={story.image}
          alt=""
          loading="lazy"
          style={story.imageFocus === "center" ? { objectPosition: "center" } : undefined}
        />
      </Link>
      <h3>{story.title}</h3>
      <p className={styles.facts}>
        {story.category}, {story.age}
      </p>
      <p className={styles.summary}>{story.summary}</p>
      <div className={styles.actions}>
        <Link href={href} className={styles.read}>
          Citește
        </Link>
        <Link href={`${href}?mod=asculta`} className={styles.listen}>
          Ascultă, {listenMinutes(story)}
        </Link>
      </div>
    </article>
  );
}
