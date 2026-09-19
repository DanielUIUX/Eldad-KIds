import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  HeartHandshake,
  Headphones,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Tv2,
  UsersRound,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import styles from "./AboutPage.module.css";

export const metadata: Metadata = {
  title: "Despre Eldad Kids",
  description:
    "Descoperă direcția Eldad Kids: conținut creștin pentru copii și familie, organizat într-o experiență digitală simplă și clară.",
};

const pillars = [
  {
    title: "Credință pe înțelesul copiilor",
    description:
      "Povești biblice, muzică și episoade prezentate într-un limbaj simplu, potrivit vârstei.",
    icon: BookOpen,
  },
  {
    title: "Experiență pentru familie",
    description:
      "Conținutul este construit astfel încât părintele să poată înțelege rapid ce urmează să vadă sau să asculte copilul.",
    icon: UsersRound,
  },
  {
    title: "Siguranță înainte de complexitate",
    description:
      "Fără conturi publice, chat sau mecanici sociale inutile pentru copii. Acțiunile importante rămân în zona adultului.",
    icon: ShieldCheck,
  },
];

const areas = [
  { label: "Muzică", href: "/muzica", icon: Headphones },
  { label: "Desene", href: "/desene", icon: PlayCircle },
  { label: "Povești", href: "/povesti", icon: BookOpen },
  { label: "Emisiuni", href: "/emisiuni", icon: Tv2 },
];

export default function AboutPage() {
  return (
    <>
      <Header />

      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.shell}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <span className={styles.kicker}>
                  <Sparkles size={18} />
                  DESPRE ELDAD KIDS
                </span>

                <h1>
                  Un loc digital pentru
                  <span> credință, bucurie și familie.</span>
                </h1>

                <p>
                  Eldad Kids adună într-un singur loc conținut creștin pentru
                  copii: muzică, desene, povești biblice, emisiuni și
                  experiențe pentru familie.
                </p>

                <div className={styles.heroActions}>
                  <Link href="/povesti" className={styles.primaryAction}>
                    Descoperă conținutul
                    <ArrowUpRight size={18} />
                  </Link>

                  <Link href="/parinti" className={styles.secondaryAction}>
                    Pentru părinți
                  </Link>
                </div>
              </div>

              <div className={styles.heroPanel}>
                <span className={styles.panelBadge}>ELDAD KIDS</span>

                <div className={styles.panelMark}>
                  <HeartHandshake size={42} />
                </div>

                <h2>Conținut care nu se termină când se închide ecranul.</h2>
                <p>
                  Ideea este simplă: copilul descoperă, iar părintele poate
                  continua conversația acasă.
                </p>

                <div className={styles.panelLine}>
                  <span />
                  <strong>Credință · Bucurie · Aventură</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.missionSection}>
          <div className={styles.shell}>
            <div className={styles.sectionHeading}>
              <div>
                <span>MISIUNEA NOASTRĂ</span>
                <h2>Digital, dar cu sens.</h2>
              </div>

              <p>
                Nu vrem doar să umplem un ecran. Fiecare modul este gândit să
                aibă un scop clar și să fie ușor de folosit atât de copii, cât
                și de părinți.
              </p>
            </div>

            <div className={styles.pillarsGrid}>
              {pillars.map((pillar) => {
                const Icon = pillar.icon;

                return (
                  <article className={styles.pillarCard} key={pillar.title}>
                    <span className={styles.pillarIcon}>
                      <Icon size={24} />
                    </span>

                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className={styles.exploreSection}>
          <div className={styles.shell}>
            <div className={styles.exploreCard}>
              <div className={styles.exploreCopy}>
                <span>CE POȚI DESCOPERI</span>
                <h2>Patru lumi, aceeași identitate.</h2>
                <p>
                  Muzică, serii animate, povești biblice și emisiuni — fiecare
                  are propria experiență, dar toate rămân parte din Eldad Kids.
                </p>
              </div>

              <div className={styles.areaGrid}>
                {areas.map((area) => {
                  const Icon = area.icon;

                  return (
                    <Link href={area.href} key={area.href}>
                      <span>
                        <Icon size={20} />
                      </span>
                      <strong>{area.label}</strong>
                      <ArrowUpRight size={17} />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.familySection}>
          <div className={styles.shell}>
            <div className={styles.familyCard}>
              <div>
                <span>FAMILIA RĂMÂNE ÎN CENTRU</span>
                <h2>Copilul explorează. Părintele păstrează controlul.</h2>
                <p>
                  Evenimentele, cumpărăturile și viitorul cont de familie sunt
                  gândite pentru adult, în timp ce copilul poate rămâne într-o
                  experiență simplă de conținut.
                </p>
              </div>

              <Link href="/parinti">
                Vezi zona pentru părinți
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className={styles.shell}>
            <div className={styles.ctaCard}>
              <div>
                <span>AI O ÎNTREBARE?</span>
                <h2>Hai să păstrăm legătura.</h2>
                <p>
                  Pentru conținut, evenimente, Shop Kids sau colaborări, poți
                  folosi pagina de contact.
                </p>
              </div>

              <Link href="/contact">
                Contact
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
