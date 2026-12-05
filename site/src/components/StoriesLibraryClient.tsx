"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Clock3,
  Headphones,
  Heart,
  Pause,
  Play,
  Search,
  Sparkles,
  Square,
  Volume2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { stories, type StoryItem } from "@/data/stories";
import styles from "@/app/povesti/StoriesPage.module.css";

const collections = [
  {
    title: "Povești de seară",
    note: "Liniștite, calde și ușor de ascultat",
    tone: "violet",
  },
  {
    title: "Povești cu sens",
    note: "Alegeri, bunătate și credință",
    tone: "cyan",
  },
  {
    title: "Pentru cei mici",
    note: "Povești scurte și simple",
    tone: "yellow",
  },
] as const;

const filters = ["Toate", "4–8 ani", "5–9 ani", "6–10 ani"];

export function StoriesLibraryClient() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("Toate");
  const [currentStory, setCurrentStory] = useState<StoryItem>(stories[0]);
  const [playerOpen, setPlayerOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const runIdRef = useRef(0);

  useEffect(() => {
    setSpeechSupported(
      typeof window !== "undefined" &&
        "speechSynthesis" in window &&
        "SpeechSynthesisUtterance" in window,
    );

    return () => {
      runIdRef.current += 1;

      if (
        typeof window !== "undefined" &&
        "speechSynthesis" in window
      ) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const visibleStories = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("ro-RO");

    return stories.filter((story) => {
      const matchesFilter =
        activeFilter === "Toate" || story.age === activeFilter;

      const matchesQuery =
        !normalized ||
        story.title.toLocaleLowerCase("ro-RO").includes(normalized) ||
        story.category.toLocaleLowerCase("ro-RO").includes(normalized) ||
        story.summary.toLocaleLowerCase("ro-RO").includes(normalized);

      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, query]);

  const stopSpeech = () => {
    runIdRef.current += 1;

    if (speechSupported) {
      window.speechSynthesis.cancel();
    }

    setPlaying(false);
    setPaused(false);
  };

  const speakStory = (story: StoryItem) => {
    setCurrentStory(story);
    setPlayerOpen(true);

    if (!speechSupported) {
      setPlaying(false);
      setPaused(false);
      return;
    }

    runIdRef.current += 1;
    const currentRun = runIdRef.current;

    window.speechSynthesis.cancel();
    setPlaying(true);
    setPaused(false);

    const speakParagraph = (index: number) => {
      if (currentRun !== runIdRef.current) return;

      if (index >= story.paragraphs.length) {
        setPlaying(false);
        setPaused(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(
        story.paragraphs[index],
      );

      utterance.lang = "ro-RO";
      utterance.rate = 0.92;
      utterance.pitch = 1;

      utterance.onend = () => {
        if (currentRun === runIdRef.current) {
          speakParagraph(index + 1);
        }
      };

      utterance.onerror = () => {
        if (currentRun === runIdRef.current) {
          setPlaying(false);
          setPaused(false);
        }
      };

      window.speechSynthesis.speak(utterance);
    };

    speakParagraph(0);
  };

  const toggleSpeech = () => {
    if (!speechSupported) return;

    if (!playing) {
      speakStory(currentStory);
      return;
    }

    if (paused) {
      window.speechSynthesis.resume();
      setPaused(false);
    } else {
      window.speechSynthesis.pause();
      setPaused(true);
    }
  };

  const closePlayer = () => {
    stopSpeech();
    setPlayerOpen(false);
  };

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.shell}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>
                <BookOpen size={18} />
                POVEȘTI ELDAD KIDS
              </span>

              <h1>
                Povești care rămân <span>în inimă.</span>
              </h1>

              <p>
                Citește sau ascultă povești creștine pentru copii, cu
                personaje ușor de îndrăgit și mesaje care pot continua și
                după ultima pagină.
              </p>

              <div className={styles.heroActions}>
                <Link
                  href={`/povesti/${currentStory.slug}`}
                  className={styles.primaryButton}
                >
                  <BookOpen size={18} />
                  Citește povestea
                </Link>

                <button
                  type="button"
                  className={styles.secondaryButton}
                  onClick={() => speakStory(currentStory)}
                >
                  <Headphones size={18} />
                  Ascultă povestea
                </button>
              </div>
            </div>

            <div className={styles.featured}>
              <div className={styles.bookStage}>
                <span className={styles.featuredLabel}>
                  POVESTE SELECTATĂ
                </span>

                <div className={styles.moon} />
                <div className={styles.starOne}>✦</div>
                <div className={styles.starTwo}>✦</div>

                <div className={styles.book}>
                  <div className={styles.pageLeft}>
                    <span className={styles.pageLine} />
                    <span className={styles.pageLineShort} />
                    <span className={styles.pageGlow} />
                  </div>

                  <div className={styles.pageRight}>
                    <span className={styles.pageWindow} />
                    <span className={styles.pageLine} />
                    <span className={styles.pageLineShort} />
                  </div>
                </div>

                <div className={styles.featuredTitle}>
                  <span>{currentStory.category}</span>
                  <strong>{currentStory.title}</strong>
                </div>
              </div>

              <div className={styles.featuredControls}>
                <div className={styles.modeSwitch}>
                  <Link href={`/povesti/${currentStory.slug}`}>
                    <BookOpen size={17} />
                    Citește
                  </Link>

                  <button
                    type="button"
                    onClick={() => speakStory(currentStory)}
                  >
                    <Headphones size={17} />
                    Ascultă
                  </button>
                </div>

                <span className={styles.featuredMeta}>
                  {currentStory.duration} · {currentStory.age}
                </span>
              </div>
            </div>
          </div>

          <div className={styles.heroStrip}>
            <div>
              <span>01</span>
              <strong>Citește</strong>
              <small>Povești în ritmul tău</small>
            </div>

            <div>
              <span>02</span>
              <strong>Ascultă</strong>
              <small>Narațiune audio</small>
            </div>

            <div>
              <span>03</span>
              <strong>Descoperă</strong>
              <small>Colecții pentru fiecare vârstă</small>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.collectionsSection}>
        <div className={styles.shell}>
          <div className={styles.sectionHeading}>
            <div>
              <span>COLECȚII</span>
              <h2>O poveste pentru fiecare moment.</h2>
            </div>

            <p>
              Unele sunt pentru seară, altele pentru o după-amiază liniștită,
              dar toate păstrează aceeași lume Eldad Kids.
            </p>
          </div>

          <div className={styles.collectionsGrid}>
            {collections.map((item) => (
              <Link
                href="#biblioteca"
                className={styles.collectionCard}
                key={item.title}
              >
                <div
                  className={`${styles.collectionVisual} ${
                    styles[`tone${item.tone}`]
                  }`}
                >
                  <span className={styles.collectionBadge}>
                    COLECȚIE
                  </span>

                  <span className={styles.collectionBook}>
                    <i />
                    <i />
                  </span>

                  <span className={styles.collectionOrbitOne} />
                  <span className={styles.collectionOrbitTwo} />
                </div>

                <div className={styles.collectionCopy}>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.note}</span>
                  </div>
                  <ArrowUpRight size={18} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.librarySection} id="biblioteca">
        <div className={styles.shell}>
          <div className={styles.libraryHeading}>
            <div>
              <span className={styles.libraryKicker}>
                <Sparkles size={18} />
                BIBLIOTECA DE POVEȘTI
              </span>
              <h2>Ce poveste alegem astăzi?</h2>
            </div>

            <p className={styles.libraryIntro}>
              Selectează o poveste, apoi alege dacă vrei să o citești sau să
              o asculți.
            </p>
          </div>

          <div className={styles.libraryToolbar}>
            <div className={styles.search}>
              <Search size={20} />

              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Caută o poveste..."
                aria-label="Caută o poveste"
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

            <div className={styles.toolbarLower}>
              <div className={styles.filters}>
                {filters.map((filter) => (
                  <button
                    type="button"
                    key={filter}
                    className={
                      activeFilter === filter
                        ? styles.filterActive
                        : ""
                    }
                    aria-pressed={activeFilter === filter}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div
                className={styles.resultCount}
                aria-live="polite"
              >
                <strong>{visibleStories.length}</strong>{" "}
                {visibleStories.length === 1
                  ? "poveste"
                  : "povești"}{" "}
                · {activeFilter}
              </div>
            </div>
          </div>

          <div className={styles.storyGrid}>
            {visibleStories.map((story, index) => {
              const selected = currentStory.slug === story.slug;

              return (
                <article
                  className={`${styles.storyCard} ${
                    selected ? styles.storySelected : ""
                  }`}
                  key={story.slug}
                >
                  <button
                    type="button"
                    className={`${styles.storyVisual} ${
                      styles[`tone${story.tone}`]
                    }`}
                    onClick={() => setCurrentStory(story)}
                    aria-label={`Selectează povestea ${story.title}`}
                  >
                    <span className={styles.storyNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className={styles.storyBook}>
                      <i />
                      <i />
                    </span>

                    <span className={styles.storyOrbit} />
                  </button>

                  <div className={styles.storyCopy}>
                    <div>
                      <span>{story.category}</span>
                      <strong>{story.title}</strong>
                    </div>

                    <button
                      type="button"
                      className={styles.favorite}
                      aria-label="Salvează povestea"
                    >
                      <Heart size={19} />
                    </button>
                  </div>

                  <div className={styles.storyMeta}>
                    <span>
                      <Clock3 size={16} />
                      {story.duration}
                    </span>
                    <span>{story.age}</span>
                  </div>

                  <div className={styles.storyActions}>
                    <Link href={`/povesti/${story.slug}`}>
                      <BookOpen size={17} />
                      Citește
                    </Link>

                    <button
                      type="button"
                      onClick={() => speakStory(story)}
                    >
                      <Headphones size={17} />
                      Ascultă
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {visibleStories.length === 0 && (
            <div className={styles.emptyPolish}>
              <strong>Nu am găsit povestea.</strong>
              <span>
                Încearcă alt termen sau revino la toate vârstele.
              </span>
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
      </section>

      <section className={styles.parentsSection}>
        <div className={styles.shell}>
          <div className={styles.parentsCard}>
            <div>
              <span className={styles.parentsKicker}>
                PENTRU PĂRINȚI
              </span>
              <h2>
                Poveștile pot deveni începutul unei conversații.
              </h2>
              <p>
                În pagina dedicată fiecărei povești găsești și morala
                biblică, plus câteva întrebări pentru discuția în familie.
              </p>
            </div>

            <Link
              href="/parinti"
              className={styles.parentsLink}
            >
              Zona pentru părinți
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {playerOpen && (
        <div className={styles.audioDock}>
          <div className={styles.audioArtwork}>♪</div>

          <div className={styles.audioCopy}>
            <span>
              POVESTE AUDIO ·{" "}
              {speechSupported ? "CITIRE VOCALĂ" : "INDISPONIBIL"}
            </span>
            <strong>{currentStory.title}</strong>
          </div>

          <div className={styles.audioControls}>
            <Volume2 size={18} />

            <button
              type="button"
              className={styles.audioPlay}
              onClick={toggleSpeech}
              disabled={!speechSupported}
              aria-label={
                !playing || paused ? "Redă" : "Pauză"
              }
            >
              {!playing || paused ? (
                <Play size={20} fill="currentColor" />
              ) : (
                <Pause size={20} fill="currentColor" />
              )}
            </button>

            <button
              type="button"
              onClick={closePlayer}
              aria-label="Oprește și închide playerul"
              style={{
                display: "grid",
                placeItems: "center",
                width: 42,
                height: 42,
                border: 0,
                borderRadius: 12,
                cursor: "pointer",
              }}
            >
              <Square size={17} fill="currentColor" />
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
