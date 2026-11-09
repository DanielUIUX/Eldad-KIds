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
import { CartoonEpisodesClient } from "@/components/CartoonEpisodesClient";
import {
  cartoonSeries,
  getCartoonSeries,
} from "@/data/cartoons";
import styles from "./CartoonSeries.module.css";

type CartoonSeriesPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return cartoonSeries.map((series) => ({ slug: series.slug }));
}

export async function generateMetadata({
  params,
}: CartoonSeriesPageProps): Promise<Metadata> {
  const { slug } = await params;
  const series = getCartoonSeries(slug);

  if (!series) {
    return { title: "Serie de desene | Eldad Kids" };
  }

  return {
    title: `${series.title} | Desene animate Eldad Kids`,
    description: series.shortDescription,
  };
}

export default async function CartoonSeriesPage({
  params,
}: CartoonSeriesPageProps) {
  const { slug } = await params;
  const series = getCartoonSeries(slug);

  if (!series) notFound();

  return (
    <>
      <Header />

      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.shell}>
            <Link href="/desene" className={styles.backLink}>
              <ArrowLeft size={18} />
              Înapoi la serii
            </Link>

            <div className={styles.heroGrid}>
              <div className={styles.media}>
                <img src={series.image} alt="" />
                <span className={styles.mediaShade} />

                <span className={styles.mainPlay}>
                  <Play size={27} fill="currentColor" />
                </span>

                {series.badge && (
                  <span className={styles.badge}>{series.badge}</span>
                )}
              </div>

              <div className={styles.copy}>
                <span className={styles.kicker}>
                  <Tv2 size={18} />
                  {series.category}
                </span>

                <h1>{series.title}</h1>
                <p>{series.description}</p>

                <div className={styles.meta}>
                  <div>
                    <UsersRound size={20} />
                    <span>
                      <small>VÂRSTĂ</small>
                      <strong>{series.age}</strong>
                    </span>
                  </div>

                  <div>
                    <Tv2 size={20} />
                    <span>
                      <small>SERIE</small>
                      <strong>{series.episodes.length} episoade</strong>
                    </span>
                  </div>
                </div>

                <div className={styles.seriesStrip}>
                  <span>
                    <Clock3 size={18} />
                    <strong>
                      {series.episodes[0]?.duration}
                    </strong>
                    primul episod
                  </span>

                  <span>Episoade în curând</span>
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
              <span>EPISOADELE SERIEI</span>
              <h2>Alege episodul.</h2>
              <p>
                Selectarea episodului este funcțională. Video-ul oficial va fi
                conectat ulterior, fără să simulăm conținut care nu există.
              </p>
            </div>

            <CartoonEpisodesClient
              episodes={series.episodes}
              seriesTitle={series.title}
              image={series.image}
            />
          </div>
        </section>

        <section className={styles.parentsSection}>
          <div className={styles.shell}>
            <div className={styles.parentsCard}>
              <ShieldCheck size={28} />
              <div>
                <span>PENTRU PĂRINȚI</span>
                <h2>Fiecare episod are context înainte de redare.</h2>
                <p>
                  Vârsta, durata, descrierea și ideea principală a episodului
                  sunt vizibile înainte ca cel mic să înceapă vizionarea.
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
