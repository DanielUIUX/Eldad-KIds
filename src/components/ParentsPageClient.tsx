"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  Headphones,
  HeartHandshake,
  LockKeyhole,
  MessageCircleQuestion,
  PlayCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tv2,
  UserRoundCheck,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import styles from "@/app/parinti/ParentsPage.module.css";

const contentAreas = [
  {
    title: "Muzică",
    note: "Cântece și playlisturi Eldad Kids.",
    href: "/muzica",
    icon: Headphones,
  },
  {
    title: "Desene animate",
    note: "Serii cu mai multe episoade și vârstă recomandată.",
    href: "/desene",
    icon: PlayCircle,
  },
  {
    title: "Povești",
    note: "Povești biblice de citit sau ascultat.",
    href: "/povesti",
    icon: BookOpen,
  },
  {
    title: "Emisiuni",
    note: "Serii și episoade organizate pe teme și vârste.",
    href: "/emisiuni",
    icon: Tv2,
  },
];

const safetyPoints = [
  {
    title: "Fără conturi publice pentru copii",
    description:
      "Versiunea actuală Eldad Kids nu este construită în jurul profilurilor publice, comentariilor sau chat-ului pentru copii.",
    icon: LockKeyhole,
  },
  {
    title: "Părintele gestionează acțiunile importante",
    description:
      "Înscrierile la evenimente, contactul și cumpărăturile sunt gândite ca fluxuri pentru părinte sau tutore.",
    icon: UserRoundCheck,
  },
  {
    title: "Informația apare înainte de conținut",
    description:
      "Unde este relevant, afișăm vârsta recomandată, durata, tema și descrierea înainte ca episodul sau povestea să fie deschisă.",
    icon: ShieldCheck,
  },
];

const faqItems = [
  {
    question: "Copilul are nevoie de cont pentru a folosi Eldad Kids?",
    answer:
      "Nu. În versiunea actuală, zonele de conținut sunt gândite pentru explorare fără cont public de copil.",
  },
  {
    question: "Pot vedea înainte ce urmărește sau ascultă copilul?",
    answer:
      "Da. Desenele, emisiunile și poveștile sunt organizate cu titlu, descriere, vârstă recomandată și durată acolo unde informația este disponibilă.",
  },
  {
    question: "Cum funcționează înscrierea la evenimente?",
    answer:
      "Fluxul este gândit pentru părinte sau tutore. În etapa actuală unele formulare sunt demonstrative; conectarea la backend va face înscrierile reale.",
  },
  {
    question: "Shop Kids este același lucru cu Eldad Shop?",
    answer:
      "Nu. Shop Kids este modulul comercial al Eldad Kids și este construit separat. Eldad Shop rămâne un produs soră din ecosistemul Eldad.",
  },
  {
    question: "Copiii pot comenta sau discuta între ei pe platformă?",
    answer:
      "Nu în versiunea curentă. Nu avem comentarii publice, chat între copii sau profiluri publice.",
  },
  {
    question: "Poveștile sunt originale sau din Biblie?",
    answer:
      "În modulul actual, poveștile sunt întâmplări biblice repovestite pe înțelesul copiilor și includ referința biblică, morala și întrebări pentru familie.",
  },
];

export function ParentsPageClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.shell}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>
                <ShieldCheck size={18} />
                PENTRU PĂRINȚI
              </span>

              <h1>
                Copiii descoperă.
                <span> Părinții rămân aproape.</span>
              </h1>

              <p>
                Eldad Kids este construit ca un spațiu de conținut pentru copii
                și familie, cu informații clare înainte de redare și cu
                acțiunile importante păstrate în zona adultului.
              </p>

              <div className={styles.heroActions}>
                <a href="#siguranta" className={styles.primaryAction}>
                  <ShieldCheck size={19} />
                  Cum gândim siguranța
                </a>

                <a href="#faq" className={styles.secondaryAction}>
                  Întrebări frecvente
                </a>
              </div>
            </div>

            <div className={styles.heroPanel}>
              <div className={styles.panelIcon}>
                <UsersRound size={32} />
              </div>

              <span className={styles.panelKicker}>PE SCURT</span>
              <h2>O experiență pentru copii, controlată de adulți.</h2>

              <div className={styles.panelChecks}>
                <div>
                  <span><Check size={17} /></span>
                  <p>Conținut organizat pe teme, serii și vârste.</p>
                </div>
                <div>
                  <span><Check size={17} /></span>
                  <p>Fără conturi publice, chat sau comentarii pentru copii.</p>
                </div>
                <div>
                  <span><Check size={17} /></span>
                  <p>Evenimentele și cumpărăturile sunt gestionate de părinte.</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.heroStrip}>
            <div>
              <ShieldCheck size={20} />
              <span>
                <strong>Mai mult context</strong>
                <small>Vârstă, durată și descriere acolo unde este relevant.</small>
              </span>
            </div>

            <div>
              <UserRoundCheck size={20} />
              <span>
                <strong>Decizii la adult</strong>
                <small>Înscrieri, contact și cumpărături prin părinte.</small>
              </span>
            </div>

            <div>
              <HeartHandshake size={20} />
              <span>
                <strong>Pentru familie</strong>
                <small>Conținut care poate continua într-o conversație acasă.</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.shell}>
          <div className={styles.sectionHeading}>
            <div>
              <span>CE GĂSEȘTE COPILUL</span>
              <h2>Patru moduri de a descoperi.</h2>
            </div>

            <p>
              Fiecare zonă are un rol clar și o experiență separată, fără să
              amestecăm toate tipurile de conținut într-un singur flux.
            </p>
          </div>

          <div className={styles.contentGrid}>
            {contentAreas.map((item) => {
              const Icon = item.icon;

              return (
                <Link href={item.href} className={styles.contentCard} key={item.href}>
                  <span className={styles.contentIcon}>
                    <Icon size={23} />
                  </span>

                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.note}</p>
                  </div>

                  <ArrowUpRight size={19} />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.safetySection} id="siguranta">
        <div className={styles.shell}>
          <div className={styles.sectionHeading}>
            <div>
              <span>SIGURANȚĂ & CONTROL</span>
              <h2>Am eliminat lucrurile care nu sunt necesare.</h2>
            </div>

            <p>
              Eldad Kids nu are nevoie de mecanici sociale complicate pentru a
              fi util copiilor. Prioritatea este accesul simplu la conținut și
              implicarea părintelui când apare o acțiune importantă.
            </p>
          </div>

          <div className={styles.safetyGrid}>
            {safetyPoints.map((item) => {
              const Icon = item.icon;

              return (
                <article className={styles.safetyCard} key={item.title}>
                  <span className={styles.safetyIcon}>
                    <Icon size={23} />
                  </span>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>

          <div className={styles.safetyNote}>
            <Sparkles size={21} />
            <p>
              Pe măsură ce platforma crește, funcțiile noi vor trebui să
              păstreze aceeași regulă: mai întâi claritate și siguranță, apoi
              complexitate.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.parentFlows}>
        <div className={styles.shell}>
          <div className={styles.flowGrid}>
            <article className={styles.flowCard}>
              <span className={styles.flowIcon}>
                <CalendarDays size={24} />
              </span>

              <span className={styles.flowKicker}>EVENIMENTE</span>
              <h2>Înscrierea începe de la părinte.</h2>
              <p>
                Evenimentele pot fi descoperite de toată familia, dar datele de
                contact și înscrierea sunt gândite pentru adult.
              </p>

              <Link href="/evenimente">
                Vezi evenimentele
                <ArrowUpRight size={18} />
              </Link>
            </article>

            <article className={`${styles.flowCard} ${styles.flowCardDark}`}>
              <span className={styles.flowIcon}>
                <ShoppingBag size={24} />
              </span>

              <span className={styles.flowKicker}>SHOP KIDS</span>
              <h2>Copilul poate descoperi. Părintele cumpără.</h2>
              <p>
                Coșul și checkout-ul aparțin fluxului adultului. În etapa
                actuală, checkout-ul este încă demonstrativ până la conectarea
                backend-ului.
              </p>

              <Link href="/shop">
                Intră în Shop Kids
                <ArrowUpRight size={18} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.familySection}>
        <div className={styles.shell}>
          <div className={styles.familyCard}>
            <div>
              <span>
                <MessageCircleQuestion size={18} />
                DUPĂ EPISOD SAU POVESTE
              </span>

              <h2>Conținutul poate continua printr-o conversație.</h2>

              <p>
                Poveștile biblice includ deja întrebări pentru familie. Pe
                termen lung putem extinde aceeași idee și la desene sau
                emisiuni: un singur gând simplu pe care părintele îl poate
                discuta cu copilul.
              </p>
            </div>

            <Link href="/povesti">
              Vezi poveștile biblice
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.faqSection} id="faq">
        <div className={styles.shellNarrow}>
          <div className={styles.faqHeading}>
            <span>ÎNTREBĂRI FRECVENTE</span>
            <h2>Lucrurile importante, explicate simplu.</h2>
          </div>

          <div className={styles.faqList}>
            {faqItems.map((item, index) => {
              const open = openFaq === index;

              return (
                <article className={styles.faqItem} key={item.question}>
                  <button
                    type="button"
                    className={styles.faqButton}
                    onClick={() => setOpenFaq(open ? null : index)}
                    aria-expanded={open}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={21}
                      className={open ? styles.chevronOpen : ""}
                    />
                  </button>

                  <div
                    className={`${styles.faqAnswer} ${
                      open ? styles.faqAnswerOpen : ""
                    }`}
                  >
                    <p>{item.answer}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.shell}>
          <div className={styles.contactCard}>
            <div>
              <span>MAI AI O ÎNTREBARE?</span>
              <h2>Poți vorbi direct cu echipa Eldad.</h2>
              <p>
                Pentru întrebări despre conținut, evenimente sau experiența
                copilului pe platformă, folosește pagina de contact.
              </p>
            </div>

            <Link href="/contact">
              Contactează-ne
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
