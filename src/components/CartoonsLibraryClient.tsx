"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  ChevronRight,
  Clock3,
  Heart,
  Play,
  Search,
  Sparkles,
  Tv2,
} from "lucide-react";
import { useMemo, useState } from "react";
import styles from "@/app/desene/CartoonsPage.module.css";

type Episode = {
  id: number;
  title: string;
  series: string;
  duration: string;
  age: string;
  tone: "pink" | "cyan" | "yellow" | "violet";
};

const episodes: Episode[] = [
  {
    id: 1,
    title: "Curajul de a spune adevărul",
    series: "Aventuri cu sens",
    duration: "08:42",
    age: "6–10 ani",
    tone: "cyan",
  },
  {
    id: 2,
    title: "Prietenul care nu pleacă",
    series: "Aventuri cu sens",
    duration: "09:10",
    age: "6–10 ani",
    tone: "pink",
  },
  {
    id: 3,
    title: "O inimă mulțumitoare",
    series: "Povești animate",
    duration: "07:36",
    age: "4–8 ani",
    tone: "yellow",
  },
  {
    id: 4,
    title: "Când mi-e frică",
    series: "Povești animate",
    duration: "08:18",
    age: "4–8 ani",
    tone: "violet",
  },
  {
    id: 5,
    title: "Ajută fără să aștepți",
    series: "Aventuri cu sens",
    duration: "09:04",
    age: "6–10 ani",
    tone: "cyan",
  },
  {
    id: 6,
    title: "Dumnezeu este aproape",
    series: "Povești animate",
    duration: "07:58",
    age: "4–8 ani",
    tone: "pink",
  },
];

const series = [
  {
    title: "Aventuri cu sens",
    note: "Credință, alegeri și prietenie",
    tone: "cyan",
  },
  {
    title: "Povești animate",
    note: "Povești biblice pe înțelesul copiilor",
    tone: "violet",
  },
  {
    title: "Eldad Kids Mini",
    note: "Episoade scurte pentru cei mici",
    tone: "yellow",
  },
];

const filters = ["Toate", "4–8 ani", "6–10 ani"];

export function CartoonsLibraryClient() {
  const [activeFilter, setActiveFilter] = useState("Toate");
  const [query, setQuery] = useState("");

  const visibleEpisodes = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return episodes.filter((episode) => {
      const matchesFilter =
        activeFilter === "Toate" || episode.age === activeFilter;

      const matchesQuery =
        !normalized ||
        episode.title.toLowerCase().includes(normalized) ||
        episode.series.toLowerCase().includes(normalized);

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
                <Tv2 size={18} />
                DESENE ANIMATE
              </span>

              <h1>
                Povești care
                <span> prind viață.</span>
              </h1>

              <p>
                Episoade animate create pentru copii, cu povești ușor de
                urmărit, personaje memorabile și mesaje care rămân cu ei.
              </p>

              <div className={styles.heroActions}>
                <button type="button" className={styles.primaryButton}>
                  <Play size={18} fill="currentColor" />
                  Vezi episodul featured
                </button>

                <a href="#episoade" className={styles.secondaryButton}>
                  Toate episoadele
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>

            <div className={styles.featured}>
              <div className={styles.scene}>
                <span className={styles.sceneLabel}>EPISOD FEATURED · DEMO</span>
                <span className={styles.sun} />
                <span className={styles.cloudOne} />
                <span className={styles.cloudTwo} />
                <span className={styles.hillOne} />
                <span className={styles.hillTwo} />
                <span className={styles.house}>
                  <i />
                </span>

                <button type="button" className={styles.mainPlay}>
                  <Play size={26} fill="currentColor" />
                </button>

                <div className={styles.sceneCopy}>
                  <span>Aventuri cu sens</span>
                  <strong>Curajul de a spune adevărul</strong>
                </div>
              </div>

              <div className={styles.featuredMeta}>
                <span>
                  <Clock3 size={17} />
                  08:42
                </span>
                <span>6–10 ani</span>
                <span>Episod nou</span>
              </div>
            </div>
          </div>

          <div className={styles.heroStrip}>
            <div>
              <span>01</span>
              <strong>Serii</strong>
              <small>Universuri diferite</small>
            </div>
            <div>
              <span>02</span>
              <strong>Episoade</strong>
              <small>Conținut pentru copii</small>
            </div>
            <div>
              <span>03</span>
              <strong>Vârste</strong>
              <small>Experiențe potrivite</small>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.seriesSection}>
        <div className={styles.shell}>
          <div className={styles.sectionHeading}>
            <div>
              <span>SERII ELDAD KIDS</span>
              <h2>Alege universul de azi.</h2>
            </div>

            <p>
              Fiecare serie are propriul ritm, dar păstrează aceeași direcție
              Eldad Kids: bucurie, sens și povești ușor de urmărit.
            </p>
          </div>

          <div className={styles.seriesGrid}>
            {series.map((item) => (
              <Link href="#episoade" className={styles.seriesCard} key={item.title}>
                <div
                  className={`${styles.seriesVisual} ${
                    styles[`tone${item.tone}`]
                  }`}
                >
                  <span className={styles.seriesBadge}>SERIE</span>
                  <span className={styles.seriesRingOne} />
                  <span className={styles.seriesRingTwo} />
                  <span className={styles.seriesIcon}>
                    <Play size={24} fill="currentColor" />
                  </span>
                </div>

                <div className={styles.seriesCopy}>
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

      <section className={styles.librarySection} id="episoade">
        <div className={styles.shell}>
          <div className={styles.libraryHeading}>
            <div>
              <span className={styles.libraryKicker}>
                <Sparkles size={18} />
                TOATE EPISOADELE
              </span>
              <h2>Ce urmărim astăzi?</h2>
            </div>

            <div className={styles.search}>
              <Search size={20} />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Caută un episod..."
                aria-label="Caută un episod"
              />
            </div>
          </div>

          <div className={styles.filters}>
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={activeFilter === filter ? styles.filterActive : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className={styles.episodesGrid}>
            {visibleEpisodes.map((episode) => (
              <article className={styles.episodeCard} key={episode.id}>
                <div
                  className={`${styles.episodeVisual} ${
                    styles[`tone${episode.tone}`]
                  }`}
                >
                  <span className={styles.episodeNumber}>
                    {String(episode.id).padStart(2, "0")}
                  </span>

                  <button type="button" className={styles.episodePlay}>
                    <Play size={20} fill="currentColor" />
                  </button>

                  <span className={styles.episodeArcOne} />
                  <span className={styles.episodeArcTwo} />
                </div>

                <div className={styles.episodeCopy}>
                  <div>
                    <span>{episode.series}</span>
                    <strong>{episode.title}</strong>
                  </div>

                  <button type="button" className={styles.favorite}>
                    <Heart size={19} />
                  </button>
                </div>

                <div className={styles.episodeMeta}>
                  <span>
                    <Clock3 size={16} />
                    {episode.duration}
                  </span>
                  <span>{episode.age}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.parentsSection}>
        <div className={styles.shell}>
          <div className={styles.parentsCard}>
            <div>
              <span className={styles.parentsKicker}>PENTRU PĂRINȚI</span>
              <h2>Știi mereu ce urmărește copilul tău.</h2>
              <p>
                Fiecare serie și episod va avea vârsta recomandată, descriere
                clară și informații despre conținut.
              </p>
            </div>

            <Link href="/parinti" className={styles.parentsLink}>
              Zona pentru părinți
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
