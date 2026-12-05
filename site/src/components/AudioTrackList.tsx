"use client";

import { Pause, Play } from "lucide-react";
import { useMusicPlayer } from "@/context/MusicPlayerContext";
import styles from "./AudioTrackList.module.css";

const ACCENTS: Record<string, string> = {
  pink: "#f70a63",
  cyan: "#1fa3b8",
  yellow: "#d98a12",
  violet: "#7e61f2",
};

export function AudioTrackList() {
  const { tracks, currentTrack, playing, playTrack } = useMusicPlayer();

  return (
    <ol className={styles.list} aria-label="Cântece de ascultat în player">
      {tracks.map((track, index) => {
        const current = track.id === currentTrack.id;
        return (
          <li key={track.id}>
            <button
              type="button"
              className={styles.row}
              onClick={() => playTrack(track)}
              aria-current={current ? "true" : undefined}
              aria-label={`${current && playing ? "Pauză" : "Redă"} ${track.title}`}
            >
              <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
              <span
                className={styles.cover}
                style={{ background: ACCENTS[track.accent] }}
                aria-hidden
              >
                {track.cover ? <img src={track.cover} alt="" loading="lazy" /> : "♪"}
              </span>
              <span className={styles.copy}>
                <strong>{track.title}</strong>
                <small>{track.category}</small>
              </span>
              <span className={styles.duration}>{track.duration}</span>
              <span className={styles.action} aria-hidden>
                {current && playing ? (
                  <Pause size={16} fill="currentColor" />
                ) : (
                  <Play size={16} fill="currentColor" />
                )}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
