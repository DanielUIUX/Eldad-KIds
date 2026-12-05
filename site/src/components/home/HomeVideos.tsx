"use client";

// „Video”: două videoclipuri mari. Videoclipul se încarcă de pe YouTube abia după ce apeși Play.
import { Play } from "lucide-react";
import { useState } from "react";
import type { Song } from "@/data/songs";
import styles from "./Home.module.css";

export function HomeVideos({ items }: { items: Song[] }) {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <ul className={styles.videos}>
      {items.map((video) => (
        <li key={video.youtubeId}>
          <div className={styles.videoFrame}>
            {playingId === video.youtubeId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&playsinline=1`}
                title={`${video.title} — Eldad Kids`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setPlayingId(video.youtubeId)} aria-label={`Redă ${video.title}`}>
                <img src={video.thumbnail} alt="" loading="lazy" />
                <span className={styles.videoPlay} aria-hidden>
                  <Play size={26} fill="currentColor" style={{ marginLeft: 3 }} />
                </span>
              </button>
            )}
          </div>
          <strong>{video.title}</strong>
          <small>{video.kind}</small>
        </li>
      ))}
    </ul>
  );
}
