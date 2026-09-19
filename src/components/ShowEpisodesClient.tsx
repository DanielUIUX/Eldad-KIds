"use client";

import { Check, Clock3, Play, Tv2 } from "lucide-react";
import { useState } from "react";
import type { ShowEpisode } from "@/data/shows";
import styles from "@/app/emisiuni/[slug]/ShowDetail.module.css";

export function ShowEpisodesClient({
  episodes,
  showTitle,
}: {
  episodes: ShowEpisode[];
  showTitle: string;
}) {
  const [selectedSlug, setSelectedSlug] = useState(
    episodes[0]?.slug ?? "",
  );

  const selectedEpisode =
    episodes.find((episode) => episode.slug === selectedSlug) ??
    episodes[0];

  if (!selectedEpisode) return null;

  return (
    <div className={styles.episodesLayout}>
      <div className={styles.previewCard}>
        <div className={styles.previewVisual}>
          <span className={styles.previewIcon}>
            <Play size={30} fill="currentColor" />
          </span>

          <span className={styles.previewDemo}>
            PLAYER VIDEO — DEMO
          </span>
        </div>

        <div className={styles.previewCopy}>
          <span>{selectedEpisode.episodeLabel}</span>
          <h3>{selectedEpisode.title}</h3>
          <p>{selectedEpisode.description}</p>

          <div className={styles.previewMeta}>
            <span>
              <Tv2 size={16} />
              {showTitle}
            </span>
            <span>
              <Clock3 size={16} />
              {selectedEpisode.duration}
            </span>
          </div>

          <div className={styles.demoNotice}>
            <Check size={17} />
            <span>
              Selecția episodului este funcțională. Video-ul oficial va fi
              conectat în etapa de conținut/backend.
            </span>
          </div>
        </div>
      </div>

      <div className={styles.episodeList}>
        {episodes.map((episode, index) => {
          const active = episode.slug === selectedEpisode.slug;

          return (
            <button
              type="button"
              className={`${styles.episodeCard} ${
                active ? styles.episodeCardActive : ""
              }`}
              key={episode.slug}
              onClick={() => setSelectedSlug(episode.slug)}
              aria-pressed={active}
            >
              <span className={styles.episodeIndex}>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </span>

              <span className={styles.episodeCopy}>
                <span className={styles.episodeLabel}>
                  {episode.episodeLabel}
                </span>
                <strong>{episode.title}</strong>
                <span className={styles.episodeDescription}>
                  {episode.description}
                </span>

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
