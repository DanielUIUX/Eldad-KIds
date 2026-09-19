"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Clock3,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Tv2,
  UsersRound,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  cartoonAgeFilters,
  cartoonSeries,
  type CartoonAge,
} from "@/data/cartoons";
import styles from "@/app/desene/CartoonsPage.module.css";

export function CartoonsLibraryClient() {
  const [age, setAge] = useState<CartoonAge>("toate");
  const [query, setQuery] = useState("");

  const featured =
    cartoonSeries.find((series) => series.featured) ?? cartoonSeries[0];

  const visibleSeries = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("ro-RO");

    return cartoonSeries.filter((series) => {
      const matchesAge = age === "toate" || series.age === age;
      const matchesQuery =
        !normalized ||
        `${series.title} ${series.category} ${series.shortDescription}`
          .toLocaleLowerCase("ro-RO")
          .includes(normalized);

      return matchesAge && matchesQuery;
    });
  }, [age, query]);

  const activeAge =
    cartoonAgeFilters.find((item) => item.id === age)?.label ??
    "Toate vârstele";

  const totalEpisodes = cartoonSeries.reduce(
    (total, series) => total + series.episodes.length,
    0,
  );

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
                Serii care au
                <span> mai multe povești.</span>
              </h1>

              <p>
                Desenele Eldad Kids sunt organizate pe serii. Fiecare serie
                are propriul univers, propria vârstă recomandată și mai multe
                episoade.
              </p>

              <div className={styles.heroFacts}>
                <div>
                  <strong>{cartoonSeries.length}</strong>
                  <span>serii demo</span>
                </div>
                <div>
                  <strong>{totalEpisodes}</strong>
                  <span>episoade demo</span>
                </div>
                <div>
                  <strong>3–10</strong>
                  <span>ani</span>
                </div>
              </div>
            </div>

            <Link
              href={`/desene/${featured.slug}`}
              className={styles.featuredCard}
              aria-label={`Vezi seria ${featured.title}`}
            >
              <div className={styles.featuredMedia}>
                <img src={featured.image} alt="" />
                <span className={styles.featuredShade} />

                {featured.badge && (
                  <span className={styles.badge}>{featured.badge}</span>
                )}

                <span className={styles.mainPlay}>
                  <Play size={25} fill="currentColor" />
                </span>

                <div className={styles.featuredCopy}>
                  <span>{featured.category}</span>
                  <h2>{featured.title}</h2>

                  <div className={styles.featuredMeta}>
                    <span>
                      <UsersRound size={16} />
                      {featured.age}
                    </span>
                    <span>
                      <Tv2 size={16} />
                      {featured.episodes.length} episoade
                    </span>
                    <span>
                      <Clock3 size={16} />
                      {featured.episodes[0]?.duration}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.library} id="serii">
        <div className={styles.shell}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionKicker}>
                <Sparkles size={18} />
                SERII ELDAD KIDS
              </span>
              <h2>Alege seria de azi.</h2>
            </div>

            <p>
              Intră într-o serie pentru a vedea toate episoadele și informațiile
              despre fiecare poveste.
            </p>
          </div>

          <div className={styles.toolbar}>
            <label className={styles.search}>
              <Search size={19} />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Caută o serie..."
                aria-label="Caută o serie de desene animate"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Șterge căutarea"
                >
                  <X size={18} />
                </button>
              )}
            </label>

            <div className={styles.toolbarLower}>
              <div
                className={styles.filters}
                role="group"
                aria-label="Filtrează seriile după vârstă"
              >
                {cartoonAgeFilters.map((filter) => (
                  <button
                    type="button"
                    key={filter.id}
                    className={
                      age === filter.id ? styles.filterActive : ""
                    }
                    aria-pressed={age === filter.id}
                    onClick={() => setAge(filter.id)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              <div className={styles.resultLine} aria-live="polite">
                <strong>{visibleSeries.length}</strong>{" "}
                {visibleSeries.length === 1 ? "serie" : "serii"} ·{" "}
                {activeAge}
              </div>
            </div>
          </div>

          <div className={styles.seriesGrid}>
            {visibleSeries.map((series) => (
              <article className={styles.seriesCard} key={series.slug}>
                <Link
                  href={`/desene/${series.slug}`}
                  className={styles.seriesMedia}
                  aria-label={`Vezi seria ${series.title}`}
                >
                  <img src={series.image} alt="" />

                  {series.badge && (
                    <span className={styles.cardBadge}>
                      {series.badge}
                    </span>
                  )}

                  <span className={styles.cardPlay}>
                    <Play size={20} fill="currentColor" />
                  </span>

                  <span className={styles.episodeCount}>
                    {series.episodes.length} episoade
                  </span>
                </Link>

                <div className={styles.seriesCopy}>
                  <span className={styles.categoryLabel}>
                    {series.category}
                  </span>

                  <Link
                    href={`/desene/${series.slug}`}
                    className={styles.seriesTitle}
                  >
                    {series.title}
                  </Link>

                  <p>{series.shortDescription}</p>

                  <div className={styles.seriesMeta}>
                    <span>
                      <UsersRound size={16} />
                      {series.age}
                    </span>
                    <span>
                      <Clock3 size={16} />
                      {series.episodes[0]?.duration} primul episod
                    </span>
                  </div>

                  <div className={styles.seriesFooter}>
                    <span>{series.episodes[0]?.title}</span>
                    <Link href={`/desene/${series.slug}`}>
                      Vezi seria
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {visibleSeries.length === 0 && (
            <div className={styles.empty}>
              <Search size={24} />
              <strong>Nu am găsit seria.</strong>
              <p>Încearcă alt termen sau altă categorie de vârstă.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setAge("toate");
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
              <span>
                <ShieldCheck size={18} />
                PENTRU PĂRINȚI
              </span>
              <h2>Seria, vârsta și episodul sunt clare înainte de redare.</h2>
              <p>
                Structura este construită pentru ca părintele să poată vedea
                rapid ce serie urmărește copilul, câte episoade are și care este
                tema fiecăruia.
              </p>
            </div>

            <Link href="/parinti">
              Siguranță & părinți
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
