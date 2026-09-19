"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  ChevronRight,
  Clock3,
  Headphones,
  Heart,
  ListMusic,
  MoreHorizontal,
  Pause,
  Play,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import styles from "@/app/muzica/MusicPage.module.css";
import {
  musicFilters as filters,
  musicPlaylists as playlists,
  musicTracks as tracks,
  formatPlayerTime,
} from "@/data/music";
import { useMusicPlayer } from "@/context/MusicPlayerContext";

export function MusicLibraryClient() {
  const [activeFilter, setActiveFilter] = useState("Toate");
  const [query, setQuery] = useState("");
  const {
    currentTrack,
    playing,
    currentTime,
    duration,
    volume,
    muted,
    playTrack,
    play,
    togglePlay,
    toggleMute,
    seek,
  } = useMusicPlayer();

  const visibleTracks = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return tracks.filter((track) => {
      const matchesFilter =
        activeFilter === "Toate" || track.category === activeFilter;

      const matchesQuery =
        !normalized ||
        track.title.toLowerCase().includes(normalized) ||
        track.category.toLowerCase().includes(normalized);

      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, query]);


  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.shell}>
          <div className={styles.heroTop}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>
                <Headphones size={18} />
                MUZICĂ ELDAD KIDS
              </span>

              <h1>
                Cântece care umplu
                <span> casa de bucurie.</span>
              </h1>

              <p>
                Ascultă cântece Eldad Kids, descoperă playlisturi și păstrează
                muzica aproape în timp ce navighezi prin lumea noastră.
              </p>

              <div className={styles.heroActions}>
                <button
                  type="button"
                  className={styles.primaryButton}
                  onClick={play}
                >
                  <Play size={18} fill="currentColor" />
                  Începe să asculți
                </button>

                <a href="#biblioteca" className={styles.secondaryButton}>
                  Vezi biblioteca
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>

            <div className={styles.featured}>
              <div className={styles.featuredArtwork}>
                <span className={styles.artworkEyebrow}>
                  ELDAD KIDS · PLAYLIST
                </span>

                <div className={styles.wave} aria-hidden="true">
                  {[48, 74, 35, 88, 59, 81, 44, 67, 31, 72, 51, 84].map(
                    (height, index) => (
                      <i key={index} style={{ height }} />
                    )
                  )}
                </div>

                <div className={styles.artworkTitle}>
                  <strong>
                    Cântăm
                    <br />
                    împreună
                  </strong>
                  <span>Vol. 01</span>
                </div>

                <span className={styles.artworkNote}>♪</span>
                <span className={styles.artworkStar}>✦</span>
                <span className={styles.artworkRingOne} />
                <span className={styles.artworkRingTwo} />
              </div>

              <div className={styles.featuredPlayer}>
                <button
                  type="button"
                  className={styles.roundPlay}
                  onClick={togglePlay}
                  aria-label={playing ? "Pauză" : "Redă"}
                >
                  {playing ? (
                    <Pause size={19} fill="currentColor" />
                  ) : (
                    <Play size={19} fill="currentColor" />
                  )}
                </button>

                <div className={styles.featuredTrackCopy}>
                  <span>ACUM REDĂ</span>
                  <strong>{currentTrack.title}</strong>
                  <small className={styles.featuredTime}>{formatPlayerTime(currentTime)} / {formatPlayerTime(duration)}</small>
                </div>

                <div className={styles.progress}>
                  <button
                    type="button"
                    className={styles.progressSeek}
                    onClick={(event) => {
                      const rect = event.currentTarget.getBoundingClientRect();
                      const ratio = (event.clientX - rect.left) / rect.width;
                      seek(Math.max(0, Math.min(duration, ratio * duration)));
                    }}
                    aria-label="Schimbă poziția în cântec"
                  >
                    <span
                      style={{
                        width: `${
                          duration > 0
                            ? Math.min(100, (currentTime / duration) * 100)
                            : 0
                        }%`,
                      }}
                    />
                  </button>
                </div>

                <button
                  type="button"
                  className={styles.featuredVolume}
                  onClick={toggleMute}
                  aria-label={muted ? "Activează sunetul" : "Dezactivează sunetul"}
                >
                  {muted || volume === 0 ? (
                    <VolumeX size={19} />
                  ) : (
                    <Volume2 size={19} />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className={styles.discoveryStrip}>
            <div>
              <span>01</span>
              <strong>Playlisturi</strong>
              <small>Pentru fiecare moment</small>
            </div>
            <div>
              <span>02</span>
              <strong>Albume</strong>
              <small>Colecții Eldad Kids</small>
            </div>
            <div>
              <span>03</span>
              <strong>Cântece</strong>
              <small>Ascultă individual</small>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.playlistsSection}>
        <div className={styles.shell}>
          <div className={styles.sectionHeading}>
            <div>
              <span>PLAYLISTURI</span>
              <h2>Ce ascultăm azi?</h2>
            </div>

            <p>
              Alege atmosfera potrivită și lasă muzica Eldad Kids să continue.
            </p>
          </div>

          <div className={styles.playlistRow}>
            {playlists.map((playlist) => (
              <button
                type="button"
                key={playlist.title}
                className={styles.playlistCard}
                onClick={play}
              >
                <div
                  className={`${styles.playlistVisual} ${
                    styles[`tone${playlist.accent}`]
                  }`}
                >
                  <span className={styles.playlistNumber}>
                    {String(playlists.indexOf(playlist) + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.playlistDisc} />
                  <span className={styles.playlistPlay}>
                    <Play size={18} fill="currentColor" />
                  </span>
                </div>

                <div className={styles.playlistCopy}>
                  <strong>{playlist.title}</strong>
                  <span>{playlist.subtitle}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.librarySection} id="biblioteca">
        <div className={styles.shell}>
          <div className={styles.libraryHeading}>
            <div>
              <span className={styles.libraryKicker}>
                <ListMusic size={18} />
                BIBLIOTECA MUZICALĂ
              </span>
              <h2>Toate cântecele, într-un singur loc.</h2>
            </div>

            <p className={styles.libraryIntro}>
              Caută rapid, filtrează după tip și pornește orice piesă direct din
              bibliotecă.
            </p>
          </div>

          <div className={styles.libraryToolbar}>
            <div className={styles.search}>
              <Search size={20} />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Caută un cântec..."
                aria-label="Caută un cântec"
              />
              {query && (
                <button
                  type="button"
                  className={styles.searchClear}
                  onClick={() => setQuery("")}
                  aria-label="Șterge căutarea"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <div className={styles.libraryToolbarLower}>
              <div className={styles.filters}>
                {filters.map((filter) => (
                  <button
                    type="button"
                    key={filter}
                    className={
                      activeFilter === filter ? styles.filterActive : undefined
                    }
                    aria-pressed={activeFilter === filter}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className={styles.resultCount} aria-live="polite">
                <strong>{visibleTracks.length}</strong>{" "}
                {visibleTracks.length === 1 ? "cântec" : "cântece"} ·{" "}
                {activeFilter}
              </div>
            </div>
          </div>

          <div className={styles.trackPanel}>
            <div className={styles.trackPanelHead}>
              <span>CÂNTEC</span>
              <span>CATEGORIE</span>
              <span>DURATĂ</span>
              <span />
            </div>

            <div className={styles.trackList}>
              {visibleTracks.map((track, index) => {
                const isCurrent = currentTrack.id === track.id;

                return (
                  <button
                    type="button"
                    className={`${styles.trackRow} ${
                      isCurrent ? styles.trackCurrent : ""
                    }`}
                    key={track.id}
                    onClick={() => playTrack(track)}
                  >
                    <span className={styles.trackIndex}>
                      {isCurrent && playing ? (
                        <span className={styles.miniBars}>
                          <i />
                          <i />
                          <i />
                        </span>
                      ) : (
                        String(index + 1).padStart(2, "0")
                      )}
                    </span>

                    <span
                      className={`${styles.trackCover} ${
                        styles[`tone${track.accent}`]
                      }`}
                    >
                      {isCurrent && playing ? (
                        <Pause size={17} fill="currentColor" />
                      ) : (
                        <Play size={17} fill="currentColor" />
                      )}
                    </span>

                    <span className={styles.trackName}>
                      <strong>{track.title}</strong>
                      <small>Eldad Kids</small>
                    </span>

                    <span className={styles.trackCategory}>
                      {track.category}
                    </span>

                    <span className={styles.trackDuration}>
                      <Clock3 size={16} />
                      {track.duration}
                    </span>

                    <span className={styles.trackActions}>
                      <Heart size={18} />
                      <MoreHorizontal size={20} />
                    </span>
                  </button>
                );
              })}
            </div>

            {visibleTracks.length === 0 && (
              <div className={styles.empty}>
                <strong>Nu am găsit niciun cântec.</strong>
                <span>Încearcă alt termen sau revino la toate categoriile.</span>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveFilter("Toate");
                  }}
                >
                  Resetează filtrarea
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className={styles.familySection}>
        <div className={styles.shell}>
          <div className={styles.familyCard}>
            <div>
              <span className={styles.familyKicker}>
                <Sparkles size={18} />
                PENTRU TOATĂ FAMILIA
              </span>
              <h2>Muzica poate continua și după ce închizi pagina.</h2>
              <p>
                Playerul Eldad Kids este gândit să rămână activ în timp ce
                navighezi spre povești, desene sau evenimente.
              </p>
            </div>

            <Link href="/povesti" className={styles.familyLink}>
              Descoperă și poveștile
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
