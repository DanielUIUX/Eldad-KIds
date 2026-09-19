import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Clock3,
  Play,
  ShieldCheck,
  Tv2,
  UsersRound,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ShowEpisodesClient } from "@/components/ShowEpisodesClient";
import { getShowBySlug, shows } from "@/data/shows";
import styles from "./ShowDetail.module.css";

type ShowDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return shows.map((show) => ({ slug: show.slug }));
}

export async function generateMetadata({
  params,
}: ShowDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const show = getShowBySlug(slug);

  if (!show) {
    return {
      title: "Emisiune | Eldad Kids",
    };
  }

  return {
    title: `${show.title} | Eldad Kids`,
    description: show.shortDescription,
  };
}

export default async function ShowDetailPage({
  params,
}: ShowDetailPageProps) {
  const { slug } = await params;
  const show = getShowBySlug(slug);

  if (!show) notFound();

  return (
    <>
      <Header />

      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.shell}>
            <Link href="/emisiuni" className={styles.backLink}>
              <ArrowLeft size={18} />
              Înapoi la emisiuni
            </Link>

            <div className={styles.heroGrid}>
              <div className={styles.media}>
                <img src={show.image} alt="" />
                <span className={styles.mediaShade} />

                <span className={styles.play}>
                  <Play size={27} fill="currentColor" />
                </span>

                {show.badge && (
                  <span className={styles.badge}>{show.badge}</span>
                )}
              </div>

              <div className={styles.copy}>
                <span className={styles.kicker}>
                  <Tv2 size={18} />
                  {show.categoryLabel}
                </span>

                <h1>{show.title}</h1>
                <p>{show.description}</p>

                <div className={styles.meta}>
                  <div>
                    <UsersRound size={20} />
                    <span>
                      <small>VÂRSTĂ</small>
                      <strong>{show.age}</strong>
                    </span>
                  </div>

                  <div>
                    <Clock3 size={20} />
                    <span>
                      <small>DURATĂ EPISOD</small>
                      <strong>{show.format}</strong>
                    </span>
                  </div>
                </div>

                <div className={styles.seriesStrip}>
                  <span>
                    <Tv2 size={18} />
                    <strong>{show.episodes.length} episoade</strong>
                  </span>
                  <span>Serie demo Eldad Kids</span>
                </div>

                <a href="#episoade" className={styles.primaryAction}>
                  Vezi episoadele
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.episodes} id="episoade">
          <div className={styles.shell}>
            <div className={styles.sectionHeading}>
              <span>EPISOADE</span>
              <h2>Alege episodul și vezi ce urmează.</h2>
              <p>
                Selectarea episodului este funcțională. Playerul video real și
                conținutul oficial vor fi conectate ulterior.
              </p>
            </div>

            <ShowEpisodesClient
              episodes={show.episodes}
              showTitle={show.title}
            />
          </div>
        </section>

        <section className={styles.parentsSection}>
          <div className={styles.shell}>
            <div className={styles.parentsCard}>
              <ShieldCheck size={28} />

              <div>
                <span>PENTRU PĂRINȚI</span>
                <h2>
                  Știi ce urmează înainte să pornească episodul.
                </h2>
                <p>
                  Vârsta recomandată, durata și descrierea sunt vizibile înainte
                  de redare, pentru ca părintele să poată alege rapid conținutul
                  potrivit.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
