"use client";

// Pagina Evenimente: un panou de plută cu ramă de lemn. Fiecare eveniment e un bilet
// de hârtie prins cu o pioneză: data pe cotor, apoi ce, când, unde și câte locuri mai sunt.
import Link from "next/link";
import { useState } from "react";
import { Chip } from "@/components/ui";
import styles from "@/app/evenimente/EventsPage.module.css";

export type BoardEvent = {
  slug: string;
  title: string;
  type: string;
  kind: string;
  summary: string;
  day: string;
  month: string;
  when: string;
  place: string;
  age: string;
  seats: string;
  full: boolean;
};

export type BoardFilter = { id: string; label: string };

const TONES: Record<string, string> = {
  copii: "pink",
  tabere: "cyan",
  muzica: "violet",
  evanghelizare: "yellow",
};

export function EventBoard({ events, filters }: { events: BoardEvent[]; filters: BoardFilter[] }) {
  const [filter, setFilter] = useState("toate");
  const list = filter === "toate" ? events : events.filter((event) => event.type === filter);

  return (
    <main className={styles.page} id="main-content">
      <section className={styles.stage}>
        <header className={styles.intro}>
          <h1>Evenimente</h1>
          <p>Ateliere, seri de colinde și tabere Eldad Kids. Alege un bilet de pe panou; înscrierea o face un părinte.</p>
          <div className={styles.chips} role="group" aria-label="Alege felul evenimentelor">
            {filters.map((item) => (
              <Chip key={item.id} active={item.id === filter} onClick={() => setFilter(item.id)}>
                {item.label}
              </Chip>
            ))}
          </div>
        </header>

        <div className={styles.frame}>
          <div className={styles.cork}>
            {list.length === 0 ? (
              <p className={styles.empty}>
                Deocamdată nu e niciun eveniment de acest fel pe panou. Alege „Toate” ca să le vezi pe celelalte.
              </p>
            ) : (
              <ul className={styles.tickets} aria-label="Evenimentele care urmează">
                {list.map((event, index) => (
                  <li key={event.slug} className={index === 0 && filter === "toate" ? styles.first : undefined}>
                    <Link href={`/evenimente/${event.slug}`} className={styles.ticket} data-tone={TONES[event.type]}>
                      <span className={styles.pin} aria-hidden />
                      <span className={styles.stub}>
                        <strong className={event.day.length > 2 ? styles.dayLong : undefined}>{event.day}</strong>
                        <span>{event.month}</span>
                      </span>
                      <span className={styles.body}>
                        <span className={styles.kind}>{event.kind}</span>
                        <strong className={styles.title}>{event.title}</strong>
                        {index === 0 && filter === "toate" && <span className={styles.summary}>{event.summary}</span>}
                        <span className={styles.facts}>
                          <span>{event.when}</span>
                          <span>{event.place}</span>
                          <span>{event.age}</span>
                        </span>
                        <span className={styles.foot}>
                          <span className={styles.seats} data-full={event.full}>
                            {event.seats}
                          </span>
                          <span className={styles.more}>Detalii și înscriere</span>
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
