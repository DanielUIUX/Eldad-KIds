"use client";

// Playerul de muzică, ca în aplicație:
// - mini playerul (Figma 14:269): bară închisă de 60 px, jos, cât timp se ascultă ceva;
// - playerul mare (Figma 59:9634): se deschide apăsând pe mini player, ca o foaie de jos.
// Mini playerul stă mereu jos pe ecran. X îl oprește și îl ascunde (alegerea se ține minte),
// iar când alegi din nou un cântec, apare la loc.
import {
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { formatPlayerTime } from "@/data/music";
import { useMusicPlayer } from "@/context/MusicPlayerContext";
import { SongList, SongRow, ToneCover } from "@/components/ui";
import styles from "./GlobalMusicPlayer.module.css";

/** Ținem minte dacă vizitatorul a închis playerul cu X, și după ce redeschide site-ul. */
const HIDDEN_KEY = "eldad-kids:player-ascuns";
const HIDDEN_EVENT = "eldad-kids:player-ascuns-schimbat";

function readHidden() {
  try {
    return window.localStorage.getItem(HIDDEN_KEY) === "1";
  } catch {
    return false;
  }
}

function setHidden(hidden: boolean) {
  try {
    if (hidden) window.localStorage.setItem(HIDDEN_KEY, "1");
    else window.localStorage.removeItem(HIDDEN_KEY);
  } catch {
    // fără localStorage: alegerea ține doar cât e deschisă pagina
  }
  window.dispatchEvent(new Event(HIDDEN_EVENT));
}

function subscribeHidden(onChange: () => void) {
  window.addEventListener(HIDDEN_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(HIDDEN_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function GlobalMusicPlayer() {
  const pathname = usePathname();
  // Playerul mare se închide singur când se schimbă pagina.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const setOpen = (next: boolean) => setOpenPath(next ? pathname : null);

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
    playTrack,
  } = useMusicPlayer();

  // Vizibil mereu, în afară de cazul în care a fost închis cu X.
  const hidden = useSyncExternalStore(subscribeHidden, readHidden, () => false);

  // Un cântec ales din nou (din listă sau de pe ecranul de blocare) aduce playerul înapoi.
  useEffect(() => {
    if (playing) setHidden(false);
  }, [playing]);

  const isStoriesRoute = pathname === "/povesti" || pathname.startsWith("/povesti/");

  // Pe paginile de povești vorbește povestitorul: muzica se oprește.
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

  // Controale și copertă pe ecranul de blocare al telefonului.
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    const session = navigator.mediaSession;

    if (typeof MediaMetadata !== "undefined") {
      session.metadata = new MediaMetadata({
        title: currentTrack.title,
        artist: "Eldad Kids",
        album: currentTrack.category,
        artwork: currentTrack.cover ? [{ src: currentTrack.cover }] : undefined,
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

  if (isStoriesRoute || !hasRealAudio || hidden) return null;

  const close = () => {
    stop();
    setHidden(true);
    setOpenPath(null);
  };

  const mutedNow = muted || volume === 0;
  const position = Math.min(currentTime, duration);
  const progress = duration > 0 ? (position / duration) * 100 : 0;
  const index = tracks.findIndex((track) => track.id === currentTrack.id);
  const upNext = tracks[(index + 1) % tracks.length];

  return (
    <>
      {open && (
        <div className={styles.overlay} onClick={() => setOpen(false)} aria-hidden />
      )}

      {open && (
        <section
          className={styles.sheet}
          role="dialog"
          aria-modal="true"
          aria-label={`Se redă: ${currentTrack.title}`}
        >
          <div className={styles.sheetTop}>
            <button
              type="button"
              className={styles.round}
              onClick={() => setOpen(false)}
              aria-label="Închide playerul mare"
            >
              <ChevronDown size={22} />
            </button>
            <div className={styles.context}>
              <span>SE REDĂ DIN</span>
              <strong>Muzică Eldad Kids</strong>
            </div>
            <button
              type="button"
              className={styles.round}
              onClick={close}
              aria-label="Oprește muzica și închide playerul"
            >
              <X size={20} />
            </button>
          </div>

          <ToneCover
            tone={currentTrack.accent}
            src={currentTrack.cover}
            className={styles.bigCover}
          />

          <div className={styles.titles}>
            <h2>{currentTrack.title}</h2>
            <p>{currentTrack.category}</p>
          </div>

          <div className={styles.seek}>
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

          <div className={styles.controls}>
            <button
              type="button"
              className={`${styles.control} ${shuffle ? styles.controlOn : ""}`}
              onClick={toggleShuffle}
              aria-pressed={shuffle}
              aria-label={shuffle ? "Nu mai amesteca cântecele" : "Amestecă cântecele"}
            >
              <Shuffle size={22} />
            </button>
            <button type="button" className={styles.control} onClick={previous} aria-label="Cântecul anterior">
              <SkipBack size={26} fill="currentColor" />
            </button>
            <button
              type="button"
              className={styles.bigPlay}
              onClick={togglePlay}
              aria-label={playing ? "Pauză" : "Redă"}
            >
              {playing ? (
                <Pause size={32} fill="currentColor" />
              ) : (
                <Play size={32} fill="currentColor" className={styles.nudge} />
              )}
            </button>
            <button type="button" className={styles.control} onClick={next} aria-label="Cântecul următor">
              <SkipForward size={26} fill="currentColor" />
            </button>
            <button
              type="button"
              className={styles.control}
              onClick={toggleMute}
              aria-label={mutedNow ? "Pornește sunetul" : "Oprește sunetul"}
            >
              {mutedNow ? <VolumeX size={22} /> : <Volume2 size={22} />}
            </button>
          </div>

          <input
            type="range"
            className={styles.volume}
            min={0}
            max={1}
            step={0.01}
            value={muted ? 0 : volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            aria-label="Volum"
            style={{ "--progress": `${(muted ? 0 : volume) * 100}%` } as React.CSSProperties}
          />

          {upNext && upNext.id !== currentTrack.id && (
            <button type="button" className={styles.upNext} onClick={next}>
              <ToneCover tone={upNext.accent} src={upNext.cover} className={styles.upCover} />
              <span className={styles.upText}>
                <small>URMEAZĂ</small>
                <strong>{upNext.title}</strong>
              </span>
              <SkipForward size={20} fill="currentColor" />
            </button>
          )}

          <h3 className={styles.queueTitle}>Toate cântecele</h3>
          <SongList label="Lista de redare">
            {tracks.map((track) => (
              <li key={track.id}>
                <SongRow
                  title={track.title}
                  details={`${track.category} · ${track.duration}`}
                  tone={track.accent}
                  cover={track.cover}
                  current={track.id === currentTrack.id}
                  playing={playing}
                  onClick={() => playTrack(track)}
                />
              </li>
            ))}
          </SongList>
        </section>
      )}

      <section className={styles.mini} aria-label="Player muzical Eldad Kids" hidden={open}>
        <button
          type="button"
          className={styles.miniInfo}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={`${currentTrack.title}, deschide playerul mare`}
        >
          <ToneCover tone={currentTrack.accent} src={currentTrack.cover} className={styles.miniCover} />
          <span className={styles.miniText}>
            <span className={styles.miniTitle}>
              <strong>{currentTrack.title}</strong>
              <ChevronUp size={16} aria-hidden />
            </span>
            <span className={styles.miniDetails}>
              {currentTrack.category} · {formatPlayerTime(position)} / {formatPlayerTime(duration)}
            </span>
          </span>
        </button>

        <button
          type="button"
          className={styles.miniPlay}
          onClick={togglePlay}
          aria-label={playing ? "Pauză" : `Redă ${currentTrack.title}`}
        >
          {playing ? (
            <Pause size={18} fill="currentColor" />
          ) : (
            <Play size={18} fill="currentColor" className={styles.nudge} />
          )}
        </button>

        <button type="button" className={styles.miniClose} onClick={close} aria-label="Oprește muzica și ascunde playerul">
          <X size={18} />
        </button>

        <span className={styles.miniProgress} style={{ width: `${progress}%` }} aria-hidden />
      </section>
    </>
  );
}
