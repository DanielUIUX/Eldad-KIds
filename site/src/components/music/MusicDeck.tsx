"use client";

// Pagina Muzică: un pick-up din lemn pe care se învârte discul cântecului ales,
// comenzile lui și lista tuturor cântecelor. Cântecul merge mai departe în playerul de jos.
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { useState, useSyncExternalStore, type CSSProperties } from "react";
import { useMusicPlayer } from "@/context/MusicPlayerContext";
import { Chip, SongList, SongRow } from "@/components/ui";
import { formatPlayerTime } from "@/data/music";
import styles from "@/app/muzica/Muzica.module.css";

const ALL = "Toate";
const noSubscribe = () => () => {};

export function MusicDeck() {
  const { tracks, currentTrack, playing, currentTime, duration, playTrack, togglePlay, next, previous, seek } =
    useMusicPlayer();
  const [category, setCategory] = useState(ALL);
  // Cântecul de start e ales la întâmplare în browser, deci pe server nu arătăm niciunul.
  const inBrowser = useSyncExternalStore(noSubscribe, () => true, () => false);

  // Categoriile vin din cântece, în ordinea în care apar.
  const categories = [ALL, ...new Set(tracks.map((track) => track.category))];
  const list = category === ALL ? tracks : tracks.filter((track) => track.category === category);

  const total = inBrowser ? duration || currentTrack.durationSeconds : 0;
  const progress = total ? Math.min(100, (currentTime / total) * 100) : 0;

  return (
    <section className={styles.stage} data-tone={inBrowser ? currentTrack.accent : undefined} data-playing={playing}>
      <div className={styles.top}>
        <div className={styles.copy}>
          <h1>Muzică</h1>
          <p className={styles.lead}>
            {tracks.length} cântece Eldad Kids. Pune un disc și ascultă mai departe în timp ce te uiți prin site.
          </p>

          <div className={styles.now} aria-live="polite">
            <p className={styles.nowLabel}>{playing ? "Se aude acum" : "Pe pick-up"}</p>
            <h2>{inBrowser ? currentTrack.title : "\u00a0"}</h2>
            <p className={styles.nowDetails}>{inBrowser ? currentTrack.category : "\u00a0"}</p>
          </div>

          <div className={styles.controls}>
            <button type="button" className={styles.round} onClick={previous} aria-label="Cântecul dinainte">
              <SkipBack size={20} fill="currentColor" />
            </button>
            <button
              type="button"
              className={styles.play}
              onClick={togglePlay}
              aria-label={playing ? "Pauză" : "Ascultă cântecul"}
            >
              {playing ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" />}
            </button>
            <button type="button" className={styles.round} onClick={next} aria-label="Cântecul următor">
              <SkipForward size={20} fill="currentColor" />
            </button>
          </div>

          <div className={styles.progress}>
            <span>{formatPlayerTime(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={total || 1}
              step={1}
              value={Math.min(currentTime, total || 1)}
              onChange={(event) => seek(Number(event.target.value))}
              aria-label="Unde ești în cântec"
              style={{ "--progress": `${progress}%` } as CSSProperties}
            />
            <span>{formatPlayerTime(total)}</span>
          </div>
        </div>

        {/* Pick-upul. O apăsare pe disc pornește sau oprește cântecul. */}
        <div className={styles.deck}>
          <button
            type="button"
            className={styles.platter}
            onClick={togglePlay}
            aria-label={playing ? "Oprește discul" : "Pornește discul"}
          >
            <span className={styles.vinyl}>
              <span className={styles.label}>
                {inBrowser && currentTrack.cover && <img src={currentTrack.cover} alt="" />}
              </span>
            </span>
            <span className={styles.spindle} />
          </button>
          <span className={styles.arm} aria-hidden>
            <span className={styles.armHead} />
          </span>
          <span className={styles.pivot} aria-hidden />
          <span className={styles.lamp} aria-hidden />
        </div>
      </div>

      <div className={styles.songs}>
        <div className={styles.songsHead}>
          <h2 id="toate-cantecele">Toate cântecele</h2>
          <div className={styles.chips} role="group" aria-label="Alege felul cântecelor">
            {categories.map((name) => (
              <Chip key={name} active={name === category} onClick={() => setCategory(name)}>
                {name}
              </Chip>
            ))}
          </div>
        </div>

        <SongList label="Toate cântecele" wide>
          {list.map((track) => (
            <li key={track.id}>
              <SongRow
                title={track.title}
                details={`${track.category}, ${track.duration}`}
                tone={track.accent}
                cover={track.cover}
                current={track.id === currentTrack.id && playing}
                playing={playing}
                onClick={() => playTrack(track)}
              />
            </li>
          ))}
        </SongList>
      </div>
    </section>
  );
}
