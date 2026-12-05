// Pagina unui eveniment: biletul lui, mare, prins pe panoul de plută; dedesubt detaliile
// și formularul de înscriere, pe foi albe.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EventRegistrationForm } from "@/components/EventRegistrationForm";
import { events, getEventBySlug } from "@/data/events";
import { seatsLabel, timeLabel, weekday } from "@/lib/events";
import styles from "./EventDetail.module.css";

type EventDetailPageProps = {
  params: Promise<{ slug: string }>;
};

// Aceleași culori ca pe panou, după felul evenimentului.
const TONES = { copii: "pink", tabere: "cyan", muzica: "violet", evanghelizare: "yellow" } as const;

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    return { title: "Eveniment | Eldad Kids" };
  }

  return {
    title: `${event.title} | Eldad Kids`,
    description: event.summary,
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) notFound();

  // „28–30 DEC” → „28–30” și „dec”.
  const [day, month] = event.dateLabel.split(" ");
  const open = event.status === "open";

  return (
    <>
      <Header />

      <main className={styles.page} data-tone={TONES[event.type]}>
        <Link href="/evenimente" className={styles.back}>
          Înapoi la panou
        </Link>

        <div className={styles.frame}>
          <div className={styles.cork}>
            <div className={styles.ticket}>
              <span className={styles.pin} aria-hidden />
              <div className={styles.stub}>
                <strong className={day.length > 2 ? styles.dayLong : undefined}>{day}</strong>
                <span>{month.toLowerCase()}</span>
              </div>
              <div className={styles.body}>
                <p className={styles.kind}>{event.typeLabel}</p>
                <h1>{event.title}</h1>
                <p className={styles.summary}>{event.summary}</p>

                <dl className={styles.facts}>
                  <div>
                    <dt>Când</dt>
                    <dd>
                      {weekday(event)}, {event.dateLong}, {timeLabel(event)}
                    </dd>
                  </div>
                  <div>
                    <dt>Unde</dt>
                    <dd>
                      {event.location}, {event.city}
                    </dd>
                  </div>
                  <div>
                    <dt>Pentru cine</dt>
                    <dd>{event.age}</dd>
                  </div>
                  <div>
                    <dt>Locuri</dt>
                    <dd>
                      {event.capacityLabel}. {seatsLabel(event)}
                    </dd>
                  </div>
                </dl>

                <a href="#inscriere" className={styles.cta}>
                  {open ? "Înscrie copilul" : "Vezi când se deschid înscrierile"}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.columns}>
          <div className={styles.sheets}>
            <section className={styles.sheet}>
              <h2>Despre eveniment</h2>
              <p>{event.description}</p>
              <ul className={styles.list}>
                {event.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className={styles.sheet}>
              <h2>Programul</h2>
              <ol className={styles.schedule}>
                {event.schedule.map((item) => (
                  <li key={`${item.time}-${item.title}`}>
                    <span className={styles.hour}>{item.time}</span>
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.detail}</small>
                    </span>
                  </li>
                ))}
              </ol>
              <p className={styles.small}>Program orientativ. Părinții primesc programul final înainte de eveniment.</p>
            </section>

            <section className={styles.sheet}>
              <h2>Pentru părinți</h2>
              <p>{event.parentNote}</p>
            </section>
          </div>

          <aside className={styles.registration} id="inscriere">
            <EventRegistrationForm
              eventTitle={event.title}
              registrationOpen={open}
              availabilityLabel={seatsLabel(event)}
              ageMin={event.ageMin}
              ageMax={event.ageMax}
              seatsLeft={event.seatsLeft}
            />
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}
