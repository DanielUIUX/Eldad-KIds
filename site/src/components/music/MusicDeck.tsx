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

  // Brațul stă deoparte; când cântă se așază pe disc și înaintează spre mijloc odată cu cântecul.
  const armAngle = playing ? 27 + (13 * progress) / 100 : -3;
  // Textul de pe etichetă se repetă până înconjoară discul.
  const phrase = `${currentTrack.title} • Eldad Kids • `;
  const labelText = phrase.repeat(Math.max(1, Math.round(46 / phrase.length)));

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
        <div className={styles.deck} style={{ "--arm": `${armAngle}deg` } as CSSProperties}>
          <button
            type="button"
            className={styles.platter}
            onClick={togglePlay}
            aria-label={playing ? "Oprește discul" : "Pornește discul"}
          >
            <span className={styles.vinyl}>
              <span className={styles.label}>
                {inBrowser && currentTrack.cover && <img src={currentTrack.cover} alt="" />}
                {/* Textul tipărit pe etichetă, de jur împrejur. */}
                <svg viewBox="0 0 100 100" aria-hidden>
                  <path id="eticheta-disc" d="M50 50 m-41 0 a41 41 0 1 1 82 0 a41 41 0 1 1 -82 0" fill="none" />
                  <text>
                    <textPath href="#eticheta-disc" textLength="252" lengthAdjust="spacing">
                      {inBrowser ? labelText : ""}
                    </textPath>
                  </text>
                </svg>
              </span>
            </span>
            <span className={styles.sheen} />
            <span className={styles.spindle} />
          </button>

          <span className={styles.armRest} aria-hidden />
          <span className={styles.armBase} aria-hidden />
          <span className={styles.arm} aria-hidden>
            <span className={styles.counter} />
            <span className={styles.tube} />
            <span className={styles.head} />
          </span>
          <span className={styles.armCap} aria-hidden />

          <span className={styles.knob} aria-hidden />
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
