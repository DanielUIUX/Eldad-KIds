"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Clock3,
  Headphones,
  Heart,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { stories, type StoryItem } from "@/data/stories";
import { listenMinutes } from "@/lib/story-narration";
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

                <Link
                  href={`/povesti/${currentStory.slug}?mod=asculta`}
                  className={styles.secondaryButton}
                >
                  <Headphones size={18} />
                  Ascultă povestea
                </Link>
              </div>
            </div>

            <div className={styles.featured}>
              <div className={styles.bookStage}>
                <span className={styles.featuredLabel}>
                  POVESTE SELECTATĂ
                </span>

                <img
                  key={currentStory.slug}
                  src={currentStory.image}
                  alt=""
                  className={styles.featuredImage}
                  style={{ objectPosition: currentStory.imageFocus === "center" ? "center" : "top" }}
                />
                <span className={styles.featuredShade} />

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

                  <Link href={`/povesti/${currentStory.slug}?mod=asculta`}>
                    <Headphones size={17} />
                    Ascultă · {listenMinutes(currentStory)}
                  </Link>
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

                    <img
                      src={story.image}
                      alt=""
                      className={styles.storyImage}
                      style={{ objectPosition: story.imageFocus === "center" ? "center" : "top" }}
                      loading="lazy"
                    />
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

                    <Link href={`/povesti/${story.slug}?mod=asculta`}>
                      <Headphones size={17} />
                      Ascultă
                    </Link>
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

    </main>
  );
}
