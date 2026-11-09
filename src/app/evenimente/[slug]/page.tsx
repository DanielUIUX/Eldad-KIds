import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  ShieldCheck,
  TicketCheck,
  UsersRound,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EventRegistrationForm } from "@/components/EventRegistrationForm";
import { events, getEventBySlug } from "@/data/events";
import styles from "./EventDetail.module.css";

type EventDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    return {
      title: "Eveniment | Eldad Kids",
    };
  }

  return {
    title: `${event.title} | Eldad Kids`,
    description: event.summary,
  };
}

export default async function EventDetailPage({
  params,
}: EventDetailPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) notFound();

  return (
    <>
      <Header />

      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.shell}>
            <Link href="/evenimente" className={styles.backLink}>
              <ArrowLeft size={18} />
              Înapoi la evenimente
            </Link>

            <div className={styles.heroGrid}>
              <div className={styles.media}>
                <img src={event.image} alt="" />
                <span className={styles.mediaShade} />
                <span className={styles.typeBadge}>{event.typeLabel}</span>
              </div>

              <div className={styles.heroCopy}>
                <span className={styles.status}>{event.statusLabel}</span>

                <h1>{event.title}</h1>
                <p>{event.summary}</p>

                <div className={styles.infoGrid}>
                  <div>
                    <CalendarDays size={20} />
                    <span>
                      <small>DATA</small>
                      <strong>{event.dateLong}</strong>
                    </span>
                  </div>

                  <div>
                    <Clock3 size={20} />
                    <span>
                      <small>ORA / DURATA</small>
                      <strong>{event.time}</strong>
                    </span>
                  </div>

                  <div>
                    <MapPin size={20} />
                    <span>
                      <small>LOCAȚIA</small>
                      <strong>{event.city}</strong>
                    </span>
                  </div>

                  <div>
                    <UsersRound size={20} />
                    <span>
                      <small>VÂRSTA</small>
                      <strong>{event.age}</strong>
                    </span>
                  </div>
                </div>

                <div className={styles.capacityStrip}>
                  <span>
                    <TicketCheck size={19} />
                    <strong>{event.capacityLabel}</strong>
                  </span>
                  <span>{event.availabilityLabel}</span>
                </div>

                <a href="#inscriere" className={styles.primaryAction}>
                  Înscriere prin părinte
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.contentSection}>
          <div className={styles.shell}>
            <div className={styles.contentGrid}>
              <article className={styles.article}>
                <span className={styles.kicker}>DESPRE EVENIMENT</span>
                <h2>O experiență clară pentru copii și părinți.</h2>
                <p>{event.description}</p>

                <div className={styles.highlights}>
                  {event.highlights.map((item) => (
                    <div key={item}>
                      <span className={styles.check}>
                        <Check size={17} />
                      </span>
                      <strong>{item}</strong>
                    </div>
                  ))}
                </div>

                <section className={styles.scheduleSection}>
                  <div className={styles.scheduleHeading}>
                    <span className={styles.kicker}>PROGRAM</span>
                    <h2>Cum arată ziua.</h2>
                    <p>
                      Program orientativ pentru demonstrația UI. În versiunea
                      reală va fi administrat din backend.
                    </p>
                  </div>

                  <div className={styles.timeline}>
                    {event.schedule.map((item, index) => (
                      <div className={styles.timelineItem} key={`${item.time}-${item.title}`}>
                        <div className={styles.timelineRail}>
                          <span className={styles.timelineDot}>{index + 1}</span>
                          {index < event.schedule.length - 1 && (
                            <span className={styles.timelineLine} />
                          )}
                        </div>

                        <div className={styles.timelineCopy}>
                          <span>{item.time}</span>
                          <strong>{item.title}</strong>
                          <p>{item.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <div className={styles.parentNote}>
                  <ShieldCheck size={24} />
                  <div>
                    <span>PENTRU PĂRINȚI</span>
                    <p>{event.parentNote}</p>
                  </div>
                </div>
              </article>

              <aside className={styles.registration} id="inscriere">
                <EventRegistrationForm
                  eventTitle={event.title}
                  registrationOpen={event.status === "open"}
                  availabilityLabel={event.availabilityLabel}
                  ageMin={event.ageMin}
                  ageMax={event.ageMax}
                  seatsLeft={event.seatsLeft}
                />
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
