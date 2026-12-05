"use client";

import {
  ChevronDown,
  ChevronUp,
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
import { useEffect, useState, type CSSProperties } from "react";
import { formatPlayerTime, type MusicAccent } from "@/data/music";
import { useMusicPlayer } from "@/context/MusicPlayerContext";
import styles from "./GlobalMusicPlayer.module.css";

const ACCENTS: Record<MusicAccent, string> = {
  pink: "#f70a63",
  cyan: "#1fa3b8",
  yellow: "#d98a12",
  violet: "#7e61f2",
};

export function GlobalMusicPlayer() {
  const pathname = usePathname();
  // Ecranul extins se închide singur când se schimbă pagina.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const setOpen = (value: boolean | ((current: boolean) => boolean)) => {
    const next = typeof value === "function" ? value(open) : value;
    setOpenPath(next ? pathname : null);
  };

  const {
    tracks,
    hasRealAudio,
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
    selectTrack,
  } = useMusicPlayer();

  const isStoriesRoute = pathname === "/povesti" || pathname.startsWith("/povesti/");

  useEffect(() => {
    if (isStoriesRoute && playing) pause();
  }, [isStoriesRoute, pause, playing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Controale și copertă pe ecranul de blocare.
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    const session = navigator.mediaSession;

    if (typeof MediaMetadata !== "undefined") {
      session.metadata = new MediaMetadata({
        title: currentTrack.title,
        artist: "Eldad Kids",
        album: currentTrack.category,
      });
    }

    session.playbackState = playing ? "playing" : "paused";
    session.setActionHandler("play", togglePlay);
    session.setActionHandler("pause", togglePlay);
    session.setActionHandler("previoustrack", previous);
    session.setActionHandler("nexttrack", next);

    return () => {
      session.setActionHandler("play", null);
      session.setActionHandler("pause", null);
      session.setActionHandler("previoustrack", null);
      session.setActionHandler("nexttrack", null);
    };
  }, [currentTrack, playing, togglePlay, previous, next]);

  // Fără fișiere audio reale, mini-playerul nu are ce reda: cântecele sunt
  // videoclipuri YouTube, redate în pagină.
  if (isStoriesRoute || !hasRealAudio) return null;

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const accent = ACCENTS[currentTrack.accent] ?? ACCENTS.pink;
  const vars = {
    "--player-progress": `${progress}%`,
    "--player-accent": accent,
  } as CSSProperties;
  const mutedNow = muted || volume === 0;

  return (
    <>
      {open && (
        <button
          type="button"
          className={styles.scrim}
          aria-label="Închide playerul"
          onClick={() => setOpen(false)}
        />
      )}

      <section
        className={`global-music-player ${styles.player} ${open ? styles.isOpen : ""}`}
        aria-label="Player muzical Eldad Kids"
        style={vars}
      >
        {open && (
          <div className={styles.sheet}>
            <div className={styles.sheetTop}>
              <span>ACUM LA ELDAD KIDS</span>
              <button
                type="button"
                className={styles.iconButton}
                onClick={() => setOpen(false)}
                aria-label="Închide playerul extins"
              >
                <ChevronDown size={22} />
              </button>
            </div>

            <div className={styles.bigArt} aria-hidden>
              {currentTrack.cover ? <img src={currentTrack.cover} alt="" /> : "♪"}
            </div>

            <div className={styles.sheetTitle}>
              <strong>{currentTrack.title}</strong>
              <span>{currentTrack.category}</span>
            </div>

            <div className={styles.seek}>
              <input
                type="range"
                min={0}
                max={Math.max(duration, 1)}
                step={1}
                value={Math.min(currentTime, duration)}
                onChange={(event) => seek(Number(event.target.value))}
                aria-label="Poziția în cântec"
                className={styles.progressInput}
              />
              <div>
                <span>{formatPlayerTime(currentTime)}</span>
                <span>{formatPlayerTime(duration)}</span>
              </div>
            </div>

            <div className={styles.sheetControls}>
              <button
                type="button"
                className={`${styles.iconButton} ${shuffle ? styles.on : ""}`}
                onClick={toggleShuffle}
                aria-pressed={shuffle}
                aria-label={shuffle ? "Dezactivează amestecarea" : "Amestecă piesele"}
              >
                <Shuffle size={20} />
              </button>
              <button type="button" className={styles.iconButton} onClick={previous} aria-label="Cântecul anterior">
                <SkipBack size={24} fill="currentColor" />
              </button>
              <button type="button" className={styles.bigPlay} onClick={togglePlay} aria-label={playing ? "Pauză" : "Redă"}>
                {playing ? <Pause size={30} fill="currentColor" /> : <Play size={30} fill="currentColor" />}
              </button>
              <button type="button" className={styles.iconButton} onClick={next} aria-label="Cântecul următor">
                <SkipForward size={24} fill="currentColor" />
              </button>
              <button type="button" className={styles.iconButton} onClick={stop} aria-label="Oprește și revino la început">
                <Square size={18} fill="currentColor" />
              </button>
            </div>

            <div className={styles.volume}>
              <button
                type="button"
                className={styles.iconButton}
                onClick={toggleMute}
                aria-label={mutedNow ? "Activează sunetul" : "Dezactivează sunetul"}
              >
                {mutedNow ? <VolumeX size={20} /> : <Volume2 size={20} />}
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
            </div>

            <ul className={styles.queue} aria-label="Lista de redare">
              {tracks.map((track) => (
                <li key={track.id}>
                  <button
                    type="button"
                    onClick={() => selectTrack(track, true)}
                    aria-current={track.id === currentTrack.id ? "true" : undefined}
                  >
                    <strong>{track.title}</strong>
                    <span>{track.duration}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className={styles.mini}>
          <button
            type="button"
            className={styles.miniInfo}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Închide playerul extins" : "Deschide playerul extins"}
          >
            <span className={styles.artwork} aria-hidden>
              {currentTrack.cover ? <img src={currentTrack.cover} alt="" /> : "♪"}
            </span>
            <span className={styles.copy}>
              <strong>{currentTrack.title}</strong>
              <span>{currentTrack.category}</span>
            </span>
            <span className={styles.chev} aria-hidden>
              <ChevronUp size={18} />
            </span>
          </button>

          <button
            type="button"
            className={styles.mainButton}
            onClick={togglePlay}
            aria-label={playing ? "Pauză" : "Redă"}
          >
            {playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
          </button>

          <button type="button" className={styles.iconButton} onClick={next} aria-label="Cântecul următor">
            <SkipForward size={22} fill="currentColor" />
          </button>

          <span className={styles.line} aria-hidden />
        </div>
      </section>
    </>
  );
}
