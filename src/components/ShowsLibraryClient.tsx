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
  showCategories,
  shows,
  type ShowCategory,
} from "@/data/shows";
import styles from "@/app/emisiuni/ShowsPage.module.css";

export function ShowsLibraryClient() {
  const [category, setCategory] = useState<ShowCategory>("toate");
  const [query, setQuery] = useState("");

  const featured = shows.find((show) => show.featured) ?? shows[0];

  const visibleShows = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("ro-RO");

    return shows.filter((show) => {
      const categoryMatches =
        category === "toate" || show.category === category;

      const searchMatches =
        !normalizedQuery ||
        `${show.title} ${show.categoryLabel} ${show.shortDescription}`
          .toLocaleLowerCase("ro-RO")
          .includes(normalizedQuery);

      return categoryMatches && searchMatches;
    });
  }, [category, query]);

  const activeCategory =
    showCategories.find((item) => item.id === category)?.label ?? "Toate";

  const resetFilters = () => {
    setQuery("");
    setCategory("toate");
  };

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.shell}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>
                <Tv2 size={18} />
                EMISIUNI ELDAD KIDS
              </span>

              <h1>
                Episoade care
                <span> cresc odată cu ei.</span>
              </h1>

              <p>
                Emisiuni pentru copii și familie, organizate pe teme clare,
                vârste și formate ușor de urmărit.
              </p>

              <div className={styles.heroNotes}>
                <div>
                  <ShieldCheck size={20} />
                  <span>
                    <strong>Conținut pentru familie</strong>
                    <small>
                      Fără conturi sau interacțiuni publice pentru copii.
                    </small>
                  </span>
                </div>

                <div>
                  <Sparkles size={20} />
                  <span>
                    <strong>Episoade demonstrative</strong>
                    <small>
                      Structura este pregătită pentru conținut real.
                    </small>
                  </span>
                </div>
              </div>
            </div>

            <Link
              href={`/emisiuni/${featured.slug}`}
              className={styles.featuredCard}
              aria-label={`Vezi ${featured.title}`}
            >
              <div className={styles.featuredMedia}>
                <img src={featured.image} alt="" />
                <span className={styles.featuredShade} />

                {featured.badge && (
                  <span className={styles.featuredBadge}>
                    {featured.badge}
                  </span>
                )}

                <span className={styles.playButton}>
                  <Play size={24} fill="currentColor" />
                </span>

                <div className={styles.featuredCopy}>
                  <span>{featured.categoryLabel}</span>
                  <h2>{featured.title}</h2>

                  <div className={styles.featuredMeta}>
                    <span>
                      <UsersRound size={16} />
                      {featured.age}
                    </span>
                    <span>
                      <Clock3 size={16} />
                      {featured.format}
                    </span>
                    <span>
                      <Tv2 size={16} />
                      {featured.episodes.length} episoade
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.library}>
        <div className={styles.shell}>
          <div className={styles.libraryHeading}>
            <div>
              <span className={styles.sectionKicker}>BIBLIOTECĂ</span>
              <h2>Alege emisiunea potrivită.</h2>
            </div>

            <p>
              Caută după titlu sau filtrează după tipul de conținut.
            </p>
          </div>

          <div className={styles.toolbar}>
            <label className={styles.search}>
              <Search size={19} />

              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Caută o emisiune"
                aria-label="Caută emisiuni"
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
                aria-label="Filtrează emisiunile"
              >
                {showCategories.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={
                      category === item.id ? styles.filterActive : ""
                    }
                    aria-pressed={category === item.id}
                    onClick={() => setCategory(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className={styles.resultLine} aria-live="polite">
                <strong>{visibleShows.length}</strong>{" "}
                {visibleShows.length === 1 ? "emisiune" : "emisiuni"} ·{" "}
                {activeCategory}
              </div>
            </div>
          </div>

          <div className={styles.showGrid}>
            {visibleShows.map((show) => (
              <article className={styles.showCard} key={show.slug}>
                <Link
                  href={`/emisiuni/${show.slug}`}
                  className={styles.cardMedia}
                  aria-label={`Vezi ${show.title}`}
                >
                  <img src={show.image} alt="" />

                  {show.badge && (
                    <span className={styles.cardBadge}>
                      {show.badge}
                    </span>
                  )}

                  <span className={styles.cardPlay}>
                    <Play size={20} fill="currentColor" />
                  </span>

                  <span className={styles.episodeCount}>
                    {show.episodes.length} episoade
                  </span>
                </Link>

                <div className={styles.cardCopy}>
                  <span className={styles.categoryLabel}>
                    {show.categoryLabel}
                  </span>

                  <Link
                    href={`/emisiuni/${show.slug}`}
                    className={styles.cardTitle}
                  >
                    {show.title}
                  </Link>

                  <p>{show.shortDescription}</p>

                  <div className={styles.cardMeta}>
                    <span>
                      <UsersRound size={16} />
                      {show.age}
                    </span>

                    <span>
                      <Clock3 size={16} />
                      {show.format}
                    </span>
                  </div>

                  <div className={styles.cardFooter}>
                    <span>
                      Primul episod: {show.episodes[0]?.title}
                    </span>

                    <Link
                      href={`/emisiuni/${show.slug}`}
                      className={styles.cardLink}
                    >
                      Detalii
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {visibleShows.length === 0 && (
            <div className={styles.empty}>
              <Search size={24} />
              <strong>Nu am găsit emisiuni.</strong>
              <p>
                Încearcă alt termen sau revino la toate categoriile.
              </p>
              <button type="button" onClick={resetFilters}>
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

              <h2>Conținutul rămâne simplu de verificat înainte.</h2>

              <p>
                Fiecare emisiune are categorie, vârstă recomandată, durată și
                descriere, astfel încât părintele să știe rapid ce urmează să
                vadă copilul.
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
