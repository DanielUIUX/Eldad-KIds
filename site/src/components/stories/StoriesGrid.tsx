"use client";

// Toate poveștile, cu filtru după vârstă (chipurile din aplicație).
import { useState } from "react";
import { Chip } from "@/components/ui";
import { StoryCard } from "@/components/stories/StoryCard";
import { stories } from "@/data/stories";
import styles from "@/app/povesti/StoriesPage.module.css";

const ALL = "Toate";
const AGES = [ALL, ...Array.from(new Set(stories.map((story) => story.age))).sort()];

export function StoriesGrid() {
  const [age, setAge] = useState(ALL);
  const visible = stories.filter((story) => age === ALL || story.age === age);

  return (
    <section className={styles.all} aria-labelledby="toate-povestile">
      <div className={styles.allHead}>
        <h2 id="toate-povestile">Toate poveștile</h2>
        <div className={styles.chips} role="group" aria-label="Alege vârsta">
          {AGES.map((item) => (
            <Chip key={item} active={item === age} onClick={() => setAge(item)}>
              {item}
            </Chip>
          ))}
        </div>
      </div>

      <ul className={styles.grid} aria-live="polite">
        {visible.map((story) => (
          <li key={story.slug}>
            <StoryCard story={story} />
          </li>
        ))}
      </ul>
    </section>
  );
}
