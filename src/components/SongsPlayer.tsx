"use client";

import { ExternalLink, Play } from "lucide-react";
import { useState } from "react";
import { eldadKidsChannelUrl, songs, type Song } from "@/data/songs";
import styles from "./SongsPlayer.module.css";

type SongsPlayerProps = {
  /** Videoclipurile din listă. Implicit toate cântecele. */
  items?: Song[];
  /** Textul linkului către canalul YouTube. */
  channelLabel?: string;
  /** "side": lista lângă video. "stacked": video lat, lista dedesubt. */
  layout?: "side" | "stacked";
};

export function SongsPlayer({
  items = songs,
  channelLabel = "Toate cântecele pe YouTube",
  layout = "side",
}: SongsPlayerProps) {
  const list = items;
  const [index, setIndex] = useState(0);
  // Videoclipul se încarcă de pe YouTube abia după ce apeși Play.
  const [started, setStarted] = useState(false);
  const current = list[index];

  const choose = (next: number) => {
    setIndex(next);
    setStarted(true);
  };

  return (
    <div className={`${styles.wrap} ${layout === "stacked" ? styles.stacked : ""}`}>
      <div className={styles.stage}>
        {started ? (
          <iframe
            key={current.youtubeId}
            className={styles.frame}
            src={`https://www.youtube-nocookie.com/embed/${current.youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title={`${current.title} — Eldad Kids`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className={styles.poster}
            onClick={() => setStarted(true)}
            aria-label={`Redă ${current.title}`}
          >
            <img src={current.thumbnail} alt={`Coperta cântecului ${current.title}`} />
            <span className={styles.playBadge}>
              <Play size={30} fill="currentColor" />
            </span>
          </button>
        )}
      </div>

      <div className={styles.side}>
        <div className={styles.now}>
          <span>{current.kind}</span>
          <h3>{current.title}</h3>
        </div>

        <ul className={styles.list} aria-label="Lista de cântece">
          {list.map((song, i) => (
            <li key={song.youtubeId}>
              <button
                type="button"
                className={styles.item}
                onClick={() => choose(i)}
                aria-current={i === index ? "true" : undefined}
              >
                <img src={song.thumbnail} alt="" loading="lazy" />
                <span className={styles.copy}>
                  <strong>{song.title}</strong>
                  <small>
                    {song.kind} · {song.published}
                  </small>
                </span>
                <span className={styles.itemPlay} aria-hidden>
                  <Play size={16} fill="currentColor" />
                </span>
              </button>
            </li>
          ))}
        </ul>

        <a
          className={styles.channel}
          href={eldadKidsChannelUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {channelLabel}
          <ExternalLink size={16} />
        </a>
        <p className={styles.note}>
          Videoclipul se încarcă de pe YouTube, fără cookie-uri, doar după ce
          apeși Play.
        </p>
      </div>
    </div>
  );
}
