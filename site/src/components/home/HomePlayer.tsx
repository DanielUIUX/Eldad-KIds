"use client";

// Cardul roz de player de pe Acasă, ca „Continuă să asculți” din aplicație:
// - mic (un rând) cât timp nu se aude nimic;
// - mare, cu bară și butoane, când pornește un cântec; cu săgeata se strânge la loc.
import { ChevronDown, ChevronUp, Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { useMusicPlayer } from "@/context/MusicPlayerContext";
import { formatPlayerTime } from "@/data/music";
import styles from "./Home.module.css";

const noSubscribe = () => () => {};

export function HomePlayer() {
  const { currentTrack, playing, currentTime, duration, togglePlay, next, previous, seek } = useMusicPlayer();
  // Cântecul de start e ales la întâmplare în browser, deci cardul se umple doar acolo.
  const inBrowser = useSyncExternalStore(noSubscribe, () => true, () => false);
  // Deschis = cât se aude muzica. Alegerea făcută cu săgeata ține până pornește sau se oprește muzica.
  const [manual, setManual] = useState<{ open: boolean; playing: boolean } | null>(null);
  const open = manual && manual.playing === playing ? manual.open : playing;
  const toggleOpen = () => setManual({ open: !open, playing });

  if (!inBrowser) return <div className={styles.player} aria-hidden />;

  const position = Math.min(currentTime, duration);
  const progress = duration > 0 ? (position / duration) * 100 : 0;
  const started = playing || position > 0;
  const status = playing ? "Se redă" : position > 0 ? `Pauză la ${formatPlayerTime(position)}` : currentTrack.category;

  const playButton = (
    <button type="button" className={styles.playerPlay} onClick={togglePlay} aria-label={playing ? "Pauză" : `Redă ${currentTrack.title}`}>
      {playing ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" style={{ marginLeft: 3 }} />}
    </button>
  );

  return (
    <section className={`${styles.player} ${open ? styles.playerOpen : ""}`} aria-label="Player de muzică">
      <div className={styles.playerTrack}>
        <span className={styles.playerCover}>{currentTrack.cover && <img src={currentTrack.cover} alt="" />}</span>
        <span className={styles.playerText}>
          <small>{started && !playing ? "Continuă să asculți" : "Ascultă acum"}</small>
          <strong>{currentTrack.title}</strong>
          <span>{status}</span>
        </span>
      </div>

      {open && (
        <div className={styles.playerBar}>
          <input
            type="range"
            min={0}
            max={Math.max(duration, 1)}
            step={1}
            value={position}
            onChange={(event) => seek(Number(event.target.value))}
            aria-label="Unde ești în cântec"
            style={{ "--progress": `${progress}%` } as React.CSSProperties}
          />
          <div>
            <span>{formatPlayerTime(position)}</span>
            <span>{formatPlayerTime(duration)}</span>
          </div>
        </div>
      )}

      <div className={styles.playerControls}>
        {open && (
          <button type="button" className={styles.playerGhost} onClick={previous} aria-label="Cântecul anterior">
            <SkipBack size={22} fill="currentColor" />
          </button>
        )}
        {playButton}
        {open && (
          <button type="button" className={styles.playerGhost} onClick={next} aria-label="Cântecul următor">
            <SkipForward size={22} fill="currentColor" />
          </button>
        )}
        <button
          type="button"
          className={styles.playerGhost}
          onClick={toggleOpen}
          aria-expanded={open}
          aria-label={open ? "Strânge playerul" : "Deschide playerul"}
        >
          {open ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
        </button>
      </div>
    </section>
  );
}
