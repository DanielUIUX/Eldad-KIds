"use client";

// „Cântece”: coperți mari cu buton play, ca în aplicație (home/new-songs.tsx).
// Apăsarea pornește cântecul în playerul de jos.
import { Pause, Play } from "lucide-react";
import { useMusicPlayer } from "@/context/MusicPlayerContext";
import { ToneCover } from "@/components/ui";
import styles from "./Home.module.css";

/** Aceleași cântece și aceeași ordine ca în aplicație. */
const SONG_IDS = [2, 3, 10, 5, 4, 1];

export function NewSongs() {
  const { tracks, currentTrack, playing, playTrack } = useMusicPlayer();
  const list = SONG_IDS.flatMap((id) => tracks.find((track) => track.id === id) ?? []);

  return (
    <ul className={`${styles.carousel} ${styles.songs}`}>
      {list.map((track) => {
        const current = track.id === currentTrack.id && playing;
        return (
          <li key={track.id}>
            <button
              type="button"
              className={styles.song}
              onClick={() => playTrack(track)}
              aria-label={current ? `Pauză ${track.title}` : `Redă ${track.title}`}
            >
              <span className={styles.songArt}>
                <ToneCover tone={track.accent} src={track.cover} className={styles.songCover} />
                <span className={`${styles.songPlay} ${current ? styles.songPlayOn : ""}`} aria-hidden>
                  {current ? (
                    <Pause size={16} fill="currentColor" />
                  ) : (
                    <Play size={16} fill="currentColor" style={{ marginLeft: 2 }} />
                  )}
                </span>
              </span>
              <strong>{track.title}</strong>
              <small>
                {track.category} · {track.duration}
              </small>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
