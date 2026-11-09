import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { events } from "@/data/events";
import styles from "./Inscrieri.module.css";

export const metadata: Metadata = {
  title: "Înscrieri | Eldad Kids",
  description:
    "Înscrie-ți copilul la evenimentele și taberele Eldad Kids. Înscrierea se face de către părinte, fără cont.",
};

export default function InscrieriPage() {
  const open = events.filter((event) => event.status === "open");
  const soon = events.filter((event) => event.status !== "open");

  return (
    <>
      <Header />
      <main className={styles.page} id="main-content">
        <div className={styles.shell}>
          <span className={styles.kicker}>ÎNSCRIERI</span>
          <h1>Alege evenimentul și înscrie copilul.</h1>
          <p className={styles.lead}>
            Înscrierea se face de către părinte sau tutore, în trei pași și fără
            cont. Copiii nu introduc date pe site.
          </p>

          <h2 className={styles.group}>Înscrieri deschise</h2>
          <ul className={styles.list}>
            {open.map((event) => (
              <li key={event.slug}>
                <Link href={`/evenimente/${event.slug}#inscriere`} className={styles.card}>
                  <span className={styles.date}>{event.dateLabel}</span>
                  <span className={styles.body}>
                    <strong>{event.title}</strong>
                    <small>
                      {event.city} · {event.age} · {event.availabilityLabel}
                    </small>
                  </span>
                  <span className={styles.cta}>Înscrie-te</span>
                </Link>
              </li>
            ))}
          </ul>

          {soon.length > 0 && (
            <>
              <h2 className={styles.group}>În curând</h2>
              <ul className={styles.list}>
                {soon.map((event) => (
                  <li key={event.slug}>
                    <Link href={`/evenimente/${event.slug}`} className={`${styles.card} ${styles.muted}`}>
                      <span className={styles.date}>{event.dateLabel}</span>
                      <span className={styles.body}>
                        <strong>{event.title}</strong>
                        <small>
                          {event.city} · {event.age} · {event.statusLabel}
                        </small>
                      </span>
                      <span className={styles.cta}>Detalii</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
