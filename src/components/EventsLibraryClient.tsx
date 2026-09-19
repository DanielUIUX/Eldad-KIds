"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Music2,
  ShieldCheck,
  Sparkles,
  TentTree,
  TicketCheck,
  UsersRound,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  eventFilters,
  events,
  type EventType,
} from "@/data/events";
import styles from "@/app/evenimente/EventsPage.module.css";

type FilterId = "toate" | EventType;

const validFilters = new Set<FilterId>(
  eventFilters.map((filter) => filter.id),
);

function statusClass(status: "open" | "soon" | "full") {
  if (status === "open") return styles.statusOpen;
  if (status === "full") return styles.statusFull;
  return styles.statusSoon;
}

export function EventsLibraryClient() {
  const [filter, setFilter] = useState<FilterId>("toate");

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("tip");

    if (value && validFilters.has(value as FilterId)) {
      setFilter(value as FilterId);
    }
  }, []);

  const featured = events.find((event) => event.featured) ?? events[0];

  const visibleEvents = useMemo(() => {
    if (filter === "toate") return events;
    return events.filter((event) => event.type === filter);
  }, [filter]);

  const activeFilterLabel =
    eventFilters.find((item) => item.id === filter)?.label ?? "Toate";

  const selectFilter = (nextFilter: FilterId) => {
    setFilter(nextFilter);

    const url = new URL(window.location.href);
    if (nextFilter === "toate") {
      url.searchParams.delete("tip");
    } else {
      url.searchParams.set("tip", nextFilter);
    }
    window.history.replaceState({}, "", `${url.pathname}${url.search}`);

    requestAnimationFrame(() => {
      document
        .getElementById("calendar-evenimente")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.shell}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>
                <CalendarDays size={18} />
                EVENIMENTE ELDAD KIDS
              </span>

              <h1>
                Zile pe care copiii
                <span> le țin minte.</span>
              </h1>

              <p>
                Evenimente, tabere, întâlniri și experiențe Eldad Kids,
                organizate într-un singur loc, cu informațiile importante
                clare pentru copii și părinți.
              </p>

              <div className={styles.heroTrust}>
                <div>
                  <ShieldCheck size={20} />
                  <span>
                    <strong>Înscriere prin părinte</strong>
                    <small>Fără conturi publice pentru copii.</small>
                  </span>
                </div>

                <div>
                  <TentTree size={20} />
                  <span>
                    <strong>Tabere incluse aici</strong>
                    <small>Tabăra este un tip de eveniment.</small>
                  </span>
                </div>
              </div>
            </div>

            <Link
              href={`/evenimente/${featured.slug}`}
              className={styles.featuredCard}
              aria-label={`Vezi detalii pentru ${featured.title}`}
            >
              <div className={styles.featuredMedia}>
                <img src={featured.image} alt="" />
                <span className={styles.featuredShade} />

                <span
                  className={`${styles.status} ${statusClass(featured.status)}`}
                >
                  {featured.statusLabel}
                </span>

                <div className={styles.featuredDate}>
                  <strong>{featured.dateLabel}</strong>
                  <span>{featured.time}</span>
                </div>

                <div className={styles.featuredCopy}>
                  <span>{featured.typeLabel}</span>
                  <h2>{featured.title}</h2>
                  <div className={styles.featuredMeta}>
                    <p>
                      <MapPin size={16} />
                      {featured.city}
                    </p>
                    <p>
                      <TicketCheck size={16} />
                      {featured.availabilityLabel}
                    </p>
                  </div>
                </div>

                <span className={styles.featuredArrow}>
                  <ArrowUpRight size={21} />
                </span>
              </div>
            </Link>
          </div>

          <div className={styles.heroFacts}>
            <div>
              <CalendarDays size={20} />
              <span>
                <strong>Calendar clar</strong>
                <small>Dată, oră și locație la vedere.</small>
              </span>
            </div>

            <div>
              <UsersRound size={20} />
              <span>
                <strong>Vârsta potrivită</strong>
                <small>Știi dinainte cui i se adresează.</small>
              </span>
            </div>

            <div>
              <Music2 size={20} />
              <span>
                <strong>Mai multe formate</strong>
                <small>Evenimente, muzică, tabere și întâlniri.</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.calendarSection}
        id="calendar-evenimente"
      >
        <div className={styles.shell}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionKicker}>CALENDAR</span>
              <h2>Următoarele experiențe Eldad Kids.</h2>
            </div>

            <p>
              Datele de mai jos sunt demonstrative până introducem calendarul
              real Eldad Kids.
            </p>
          </div>

          <div className={styles.filterBar}>
            <div
              className={styles.filters}
              role="group"
              aria-label="Filtrează evenimentele"
            >
              {eventFilters.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={filter === item.id ? styles.filterActive : ""}
                  aria-pressed={filter === item.id}
                  onClick={() => selectFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <p className={styles.resultCount} aria-live="polite">
              <strong>{visibleEvents.length}</strong>{" "}
              {visibleEvents.length === 1 ? "eveniment" : "evenimente"} ·{" "}
              {activeFilterLabel}
            </p>
          </div>

          <div className={styles.eventsGrid}>
            {visibleEvents.map((event) => (
              <Link
                href={`/evenimente/${event.slug}`}
                className={styles.eventCard}
                key={event.slug}
              >
                <div className={styles.cardMedia}>
                  <img src={event.image} alt="" />

                  <span
                    className={`${styles.status} ${statusClass(event.status)}`}
                  >
                    {event.statusLabel}
                  </span>

                  <div className={styles.dateBadge}>
                    <strong>{event.dateLabel}</strong>
                    <span>{event.time}</span>
                  </div>
                </div>

                <div className={styles.cardCopy}>
                  <span className={styles.eventType}>{event.typeLabel}</span>
                  <h3>{event.title}</h3>
                  <p>{event.summary}</p>

                  <div className={styles.cardMeta}>
                    <span>
                      <MapPin size={16} />
                      {event.city}
                    </span>
                    <span>
                      <UsersRound size={16} />
                      {event.age}
                    </span>
                  </div>

                  <div className={styles.cardBottom}>
                    <span className={styles.availability}>
                      <TicketCheck size={17} />
                      {event.availabilityLabel}
                    </span>

                    <span className={styles.cardLink}>
                      Detalii
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {visibleEvents.length === 0 && (
            <div className={styles.emptyState}>
              <Sparkles size={22} />
              <strong>Nu avem încă evenimente în această categorie.</strong>
              <span>Revino la toate evenimentele pentru calendarul complet.</span>
            </div>
          )}
        </div>
      </section>

      <section className={styles.campsSection}>
        <div className={styles.shell}>
          <div className={styles.campsCard}>
            <div className={styles.campsIcon}>
              <TentTree size={34} />
            </div>

            <div className={styles.campsCopy}>
              <span>TABERE ELDAD KIDS</span>
              <h2>Taberele rămân parte din Evenimente.</h2>
              <p>
                Au aceeași structură de bază, dar adăugăm informațiile care
                contează pentru o tabără: perioadă, nopți, cazare, masă,
                capacitate și detalii pentru părinți.
              </p>
            </div>

            <button
              type="button"
              className={styles.campsButton}
              onClick={() => selectFilter("tabere")}
            >
              Vezi taberele
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <section className={styles.parentsSection}>
        <div className={styles.shell}>
          <div className={styles.parentsCard}>
            <div>
              <span className={styles.parentsKicker}>
                <ShieldCheck size={18} />
                PENTRU PĂRINȚI
              </span>
              <h2>Informația importantă trebuie să fie ușor de găsit.</h2>
              <p>
                Pentru fiecare eveniment păstrăm separat programul, vârsta,
                locația, regulile de participare și informațiile necesare
                înainte de înscriere.
              </p>
            </div>

            <Link href="/parinti" className={styles.parentsLink}>
              Siguranță & părinți
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
