"use client";

import {
  Pause,
  Play,
  Shuffle,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { formatPlayerTime } from "@/data/music";
import { useMusicPlayer } from "@/context/MusicPlayerContext";
import styles from "./GlobalMusicPlayer.module.css";

export function GlobalMusicPlayer() {
  const pathname = usePathname();
  const [volumeOpen, setVolumeOpen] = useState(false);
  const volumeWrapRef = useRef<HTMLDivElement | null>(null);

  const {
    currentTrack,
    playing,
    shuffle,
    currentTime,
    duration,
    volume,
    muted,
    pause,
    togglePlay,
    stop,
    next,
    previous,
    toggleShuffle,
    setVolume,
    toggleMute,
    seek,
  } = useMusicPlayer();

  const isStoriesRoute = pathname === "/povesti" || pathname.startsWith("/povesti/");

  useEffect(() => {
    if (isStoriesRoute && playing) {
      pause();
    }
  }, [isStoriesRoute, pause, playing]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (
        volumeWrapRef.current &&
        !volumeWrapRef.current.contains(event.target as Node)
      ) {
        setVolumeOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  if (isStoriesRoute) {
    return null;
  }

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      className={`global-music-player ${styles.player}`}
      aria-label="Player muzical Eldad Kids"
    >
      <div className={styles.artwork} aria-hidden>
        ♪
      </div>

      <div className={styles.copy}>
        <span>ACUM LA ELDAD KIDS</span>
        <strong>{currentTrack.title}</strong>

        <div className={styles.meta}>
          <span>
            {formatPlayerTime(currentTime)} / {formatPlayerTime(duration)}
          </span>
        </div>
      </div>

      <div className={styles.progressWrap}>
        <input
          type="range"
          min={0}
          max={Math.max(duration, 1)}
          step={1}
          value={Math.min(currentTime, duration)}
          onChange={(event) => seek(Number(event.target.value))}
          aria-label="Poziția în cântec"
          className={styles.progressInput}
          style={{ "--player-progress": `${progress}%` } as CSSProperties}
        />
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={`${styles.controlButton} ${
            shuffle ? styles.controlActive : ""
          }`}
          onClick={toggleShuffle}
          aria-label={shuffle ? "Dezactivează amestecarea" : "Amestecă piesele"}
          aria-pressed={shuffle}
        >
          <Shuffle size={19} />
        </button>

        <button
          type="button"
          className={styles.controlButton}
          onClick={previous}
          aria-label="Cântecul anterior"
        >
          <SkipBack size={20} fill="currentColor" />
        </button>

        <button
          type="button"
          className={styles.mainButton}
          onClick={togglePlay}
          aria-label={playing ? "Pauză" : "Redă"}
        >
          {playing ? (
            <Pause size={23} fill="currentColor" />
          ) : (
            <Play size={23} fill="currentColor" />
          )}
        </button>

        <button
          type="button"
          className={styles.controlButton}
          onClick={next}
          aria-label="Cântecul următor"
        >
          <SkipForward size={20} fill="currentColor" />
        </button>

        <button
          type="button"
          className={styles.controlButton}
          onClick={stop}
          aria-label="Oprește și revino la început"
        >
          <Square size={17} fill="currentColor" />
        </button>

        <div className={styles.volumeWrap} ref={volumeWrapRef}>
          <button
            type="button"
            className={`${styles.controlButton} ${
              volumeOpen ? styles.controlActive : ""
            }`}
            onClick={() => setVolumeOpen((value) => !value)}
            aria-label="Reglează volumul"
            aria-expanded={volumeOpen}
          >
            {muted || volume === 0 ? (
              <VolumeX size={20} />
            ) : (
              <Volume2 size={20} />
            )}
          </button>

          {volumeOpen && (
            <div className={styles.volumePopover}>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Activează sunetul" : "Dezactivează sunetul"}
              >
                {muted || volume === 0 ? (
                  <VolumeX size={19} />
                ) : (
                  <Volume2 size={19} />
                )}
              </button>

              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={muted ? 0 : volume}
                onChange={(event) => setVolume(Number(event.target.value))}
                aria-label="Volum"
              />

              <span>{Math.round((muted ? 0 : volume) * 100)}%</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
