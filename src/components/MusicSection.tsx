"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Headphones,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { formatPlayerTime, musicTracks } from "@/data/music";
import { useMusicPlayer } from "@/context/MusicPlayerContext";

const tracks = musicTracks.slice(0, 4).map((track, index) => ({
  ...track,
  index: String(index + 1).padStart(2, "0"),
  durationLabel: track.duration.padStart(5, "0"),
  tone:
    track.accent === "cyan"
      ? "music-v124-track-cyan"
      : track.accent === "yellow"
        ? "music-v124-track-yellow"
        : track.accent === "violet"
          ? "music-v124-track-violet"
          : "music-v124-track-pink",
}));

export function MusicSection() {
  const {
    currentTrack,
    playing,
    currentTime,
    duration,
    volume,
    muted,
    playTrack,
    togglePlay,
    toggleMute,
    seek,
  } = useMusicPlayer();

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section className="music-v124-section">
      <div className="section-shell">
        <div className="music-v124-heading">
          <div>
            <span className="section-kicker">MUZICĂ</span>
            <h2>
              Muzică pentru fiecare
              <span> moment de bucurie.</span>
            </h2>
          </div>

          <div className="music-v124-heading-aside">
            <p>
              Cântece Eldad Kids, albume și playlisturi pe care copiii le pot
              asculta, cânta și redescoperi oricând.
            </p>

            <Link href="/muzica" className="music-v124-heading-link">
              Toată muzica
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="music-v124-layout">
          <div className="music-v124-feature">
            <div className="music-v124-artwork">
              <span className="music-v124-art-kicker">ELDAD KIDS · PLAYLIST</span>

              <div className="music-v124-art-wave" aria-hidden="true">
                {[23, 46, 66, 36, 82, 55, 74, 40, 61, 29, 48, 69].map(
                  (height, index) => (
                    <i key={index} style={{ height }} />
                  )
                )}
              </div>

              <div className="music-v124-art-title">
                <strong>
                  Cântăm
                  <br />
                  împreună
                </strong>
                <span>Vol. 01</span>
              </div>

              <span className="music-v124-art-note">♪</span>
              <span className="music-v124-art-star">✦</span>
              <span className="music-v124-ring music-v124-ring-one" />
              <span className="music-v124-ring music-v124-ring-two" />
            </div>

            <div className="music-v124-now">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "Pauză" : "Redă"}
              >
                {playing ? (
                  <Pause size={17} fill="currentColor" />
                ) : (
                  <Play size={17} fill="currentColor" />
                )}
              </button>

              <div className="music-v124-now-copy">
                <span>ACUM REDĂ</span>
                <strong>{currentTrack.title}</strong>
              </div>

              <button
                type="button"
                className="music-v124-progress music-v124-progress-button"
                onClick={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  const ratio = (event.clientX - rect.left) / rect.width;
                  seek(Math.max(0, Math.min(duration, ratio * duration)));
                }}
                aria-label="Schimbă poziția în cântec"
              >
                <span style={{ width: `${progress}%` }} />
              </button>

              <span className="music-v124-time">
                {formatPlayerTime(currentTime)} / {formatPlayerTime(duration)}
              </span>

              <button
                type="button"
                className="music-v124-volume-button"
                onClick={toggleMute}
                aria-label={muted ? "Activează sunetul" : "Dezactivează sunetul"}
              >
                {muted || volume === 0 ? (
                  <VolumeX size={18} />
                ) : (
                  <Volume2 size={18} />
                )}
              </button>
            </div>
          </div>

          <div className="music-v124-library">
            <div className="music-v124-library-head">
              <div>
                <span className="music-v124-library-kicker">
                  <Headphones size={14} />
                  RECOMANDATE ACUM
                </span>
                <h3>Hai să cântăm.</h3>
              </div>

              <span className="music-v124-library-count">4 melodii demo</span>
            </div>

            <div className="music-v124-tracks">
              {tracks.map((track) => {
                const isCurrent = currentTrack.id === track.id;

                return (
                  <button
                    type="button"
                    className={`music-v124-track ${
                      isCurrent ? "music-v124-track-current" : ""
                    }`}
                    key={track.id}
                    onClick={() => playTrack(track)}
                  >
                    <span className="music-v124-track-index">{track.index}</span>

                    <span className={`music-v124-cover ${track.tone}`}>
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>

                    <span className="music-v124-track-copy">
                      <strong>{track.title}</strong>
                      <small>{track.category}</small>
                    </span>

                    <span className="music-v124-track-duration">
                      {track.durationLabel}
                    </span>

                    <span className="music-v124-track-action">
                      {isCurrent && playing ? (
                        <Pause size={14} fill="currentColor" />
                      ) : (
                        <Play size={14} fill="currentColor" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="music-v124-bottom">
              <div className="music-v124-chips">
                <span>Laudă</span>
                <span>Pentru cei mici</span>
                <span>Playlisturi</span>
              </div>

              <Link href="/muzica" className="music-v124-primary-link">
                Ascultă acum
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="music-v124-footnote">
          <span>♪</span>
          <p>
            Playerul muzical este comun în Eldad Kids: aceeași piesă și aceeași
            stare continuă când navighezi între pagini.
          </p>
        </div>
      </div>
    </section>
  );
}
