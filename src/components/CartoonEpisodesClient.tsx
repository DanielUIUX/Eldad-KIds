"use client";

import { Clock3, Lightbulb, Play, Tv2 } from "lucide-react";
import { useState } from "react";
import type { CartoonEpisode } from "@/data/cartoons";
import styles from "@/app/desene/[slug]/CartoonSeries.module.css";

export function CartoonEpisodesClient({
  episodes,
  seriesTitle,
  image,
}: {
  episodes: CartoonEpisode[];
  seriesTitle: string;
  image: string;
}) {
  const [selectedSlug, setSelectedSlug] = useState(
    episodes[0]?.slug ?? "",
  );

  const selected =
    episodes.find((episode) => episode.slug === selectedSlug) ??
    episodes[0];

  if (!selected) return null;

  return (
    <div className={styles.episodesLayout}>
      <div className={styles.previewCard}>
        <div className={styles.previewVisual}>
          <img src={image} alt="" />
          <span className={styles.previewShade} />
          <span className={styles.previewPlay}>
            <Play size={30} fill="currentColor" />
          </span>
          <span className={styles.previewDemo}>
            PLAYER VIDEO — DEMO
          </span>
        </div>

        <div className={styles.previewCopy}>
          <span>{selected.episodeLabel}</span>
          <h3>{selected.title}</h3>
          <p>{selected.description}</p>

          <div className={styles.previewMeta}>
            <span>
              <Tv2 size={16} />
              {seriesTitle}
            </span>
            <span>
              <Clock3 size={16} />
              {selected.duration}
            </span>
          </div>

          <div className={styles.lesson}>
            <Lightbulb size={19} />
            <div>
              <strong>IDEA EPISODULUI</strong>
              <span>{selected.lesson}</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.episodeList}>
        {episodes.map((episode, index) => {
          const active = episode.slug === selected.slug;

          return (
            <button
              type="button"
              className={`${styles.episodeCard} ${
                active ? styles.episodeActive : ""
              }`}
              key={episode.slug}
              onClick={() => setSelectedSlug(episode.slug)}
              aria-pressed={active}
            >
              <span className={styles.episodeIndex}>
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className={styles.episodeCopy}>
                <span>{episode.episodeLabel}</span>
                <strong>{episode.title}</strong>
                <small>{episode.description}</small>

                <span className={styles.duration}>
                  <Clock3 size={16} />
                  {episode.duration}
                </span>
              </span>

              <span className={styles.episodePlay}>
                <Play size={20} fill="currentColor" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
