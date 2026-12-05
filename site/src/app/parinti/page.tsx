// Pagina pentru părinți: cum avem grijă de copii, comunitatea părinților de pe WhatsApp
// (aceeași ca în aplicație) și întrebările frecvente.
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import styles from "./ParentsPage.module.css";

export const metadata: Metadata = {
  title: "Pentru părinți | Eldad Kids",
  description: "Cum avem grijă de copii pe Eldad Kids, comunitatea părinților și răspunsuri la întrebările frecvente.",
};

/** Linkul de invitație în comunitatea WhatsApp (încă nefurnizat). Când îl avem, îl punem aici. */
const WHATSAPP_INVITE = "";

const CARE = [
  {
    title: "Fără conturi publice pentru copii",
    text: "Copiii ascultă, citesc și se uită fără cont. Nu există profiluri publice, comentarii sau chat între copii.",
  },
  {
    title: "Deciziile rămân la părinte",
    text: "Înscrierile la evenimente, contactul și cumpărăturile le face părintele sau tutorele.",
  },
  {
    title: "Vezi înainte ce primește copilul",
    text: "Fiecare cântec, desen și poveste are titlu, descriere și durată. Poveștile au și referința din Biblie.",
  },
];

// Aceleași trei lucruri ca pe ecranul „Părinți” din aplicație.
const BENEFITS = [
  { title: "Sfaturi și resurse pentru acasă", text: "Idei pentru a vorbi cu copilul despre credință.", tone: "pink" },
  { title: "Afli primul de evenimente și tabere", text: "Anunțuri și locuri disponibile.", tone: "yellow" },
  { title: "La curent cu tot ce se întâmplă", text: "Noutăți Eldad Kids, direct pe WhatsApp.", tone: "cyan" },
];

const FAQ = [
  {
    q: "Copilul are nevoie de cont pentru a folosi Eldad Kids?",
    a: "Nu. Pe site, copiii ascultă, citesc și se uită fără cont.",
  },
  {
    q: "Pot vedea înainte ce urmărește sau ascultă copilul?",
    a: "Da. Cântecele, desenele și poveștile au titlu, descriere și durată, acolo unde informația este disponibilă.",
  },
  {
    q: "Cum funcționează înscrierea la evenimente?",
    a: "Înscrierea o face părintele sau tutorele, în câțiva pași și fără cont. Formularul se activează odată cu deschiderea fiecărui eveniment.",
  },
  {
    q: "Shop Kids este același lucru cu Eldad Shop?",
    a: "Shop Kids arată cărțile pentru copii din Eldad Shop. Comanda și plata se fac pe eldadshop.ro, de către adult.",
  },
  {
    q: "Copiii pot comenta sau discuta între ei?",
    a: "Nu. Nu avem comentarii publice, chat între copii sau profiluri publice. Comunitatea WhatsApp e doar pentru adulți.",
  },
  {
    q: "Poveștile sunt din Biblie?",
    a: "Da. Sunt întâmplări biblice repovestite pe înțelesul copiilor, cu referința biblică, ce învățăm din ele și întrebări pentru familie.",
  },
];

export default function ParentsPage() {
  return (
    <>
      <Header />

      <main className={styles.page} id="main-content">
        <section className={styles.top}>
          <header className={styles.intro}>
            <h1>Pentru părinți</h1>
            <p>Eldad Kids e făcut pentru copii, dar înscrierile și deciziile rămân la părinte.</p>
            <div className={styles.actions}>
              <a href="#comunitate" className={styles.buttonInk}>
                Comunitatea părinților
              </a>
              <a href="#intrebari" className={styles.buttonLine}>
                Întrebări frecvente
              </a>
            </div>
          </header>

          {/* Clipboardul de lemn, cu foaia „Cum avem grijă”. */}
          <div className={styles.clipboard}>
            <span className={styles.clip} aria-hidden />
            <div className={styles.sheet}>
              <h2>Cum avem grijă</h2>
              <ul className={styles.care}>
                {CARE.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.community} id="comunitate" aria-labelledby="comunitate-titlu">
          <div className={styles.communityCopy}>
            <h2 id="comunitate-titlu">Comunitatea părinților</h2>
            <p>O comunitate WhatsApp doar pentru părinți: sfaturi, evenimente și tabere.</p>
            {WHATSAPP_INVITE ? (
              <a href={WHATSAPP_INVITE} target="_blank" rel="noopener noreferrer" className={styles.buttonInk}>
                Intră în comunitate
              </a>
            ) : (
              <p className={styles.soon}>Linkul de invitație apare aici în curând.</p>
            )}
            <ul className={styles.rules}>
              <li>Comunitatea e doar pentru adulți.</li>
              <li>
                Nu e un grup obișnuit, ci o comunitate de anunțuri: numărul tău de telefon nu e vizibil celorlalți
                părinți.
              </li>
            </ul>
          </div>

          <ul className={styles.notes} aria-label="Ce primești">
            {BENEFITS.map((item) => (
              <li key={item.title} data-tone={item.tone}>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.faq} id="intrebari" aria-labelledby="intrebari-titlu">
          <h2 id="intrebari-titlu">Întrebări frecvente</h2>
          <div className={styles.questions}>
            {FAQ.map((item, index) => (
              <details key={item.q} open={index === 0}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <p className={styles.contact}>
            Mai ai o întrebare? <Link href="/contact">Scrie-ne</Link>
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}
