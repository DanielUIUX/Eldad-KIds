"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  HelpCircle,
  Mail,
  MessageSquareText,
  Send,
  ShieldCheck,
} from "lucide-react";
import { FormEvent, useState } from "react";
import styles from "@/app/contact/ContactPage.module.css";

const reasons = [
  "Întrebare generală",
  "Conținut Eldad Kids",
  "Evenimente",
  "Shop Kids",
  "Colaborare",
];

export function ContactPageClient() {
  const [submitted, setSubmitted] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.shell}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>
                <Mail size={18} />
                CONTACT ELDAD KIDS
              </span>

              <h1>
                Ai o întrebare?
                <span> Suntem aici.</span>
              </h1>

              <p>
                Pentru întrebări despre conținut, evenimente, Shop Kids sau
                colaborări, poți folosi formularul de mai jos.
              </p>

              <div className={styles.heroNotes}>
                <div>
                  <ShieldCheck size={20} />
                  <span>
                    <strong>Mesaj pentru adulți</strong>
                    <small>
                      Formularul este destinat părintelui, tutorelui sau
                      colaboratorului.
                    </small>
                  </span>
                </div>

                <div>
                  <MessageSquareText size={20} />
                  <span>
                    <strong>Spune-ne contextul</strong>
                    <small>
                      Alege subiectul potrivit pentru ca mesajul să fie mai ușor
                      de direcționat ulterior.
                    </small>
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.heroCard}>
              <span>ÎNAINTE SĂ SCRII</span>
              <h2>Poate răspunsul este deja pe site.</h2>

              <Link href="/parinti">
                Pentru părinți
                <ArrowUpRight size={18} />
              </Link>

              <Link href="/evenimente">
                Evenimente
                <ArrowUpRight size={18} />
              </Link>

              <Link href="/shop">
                Shop Kids
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.formSection}>
        <div className={styles.shell}>
          <div className={styles.formGrid}>
            <div className={styles.formIntro}>
              <span>SCRIE-NE</span>
              <h2>Mesaj simplu, fără pași inutili.</h2>
              <p>
                În această etapă formularul validează doar experiența UI.
                Trimiterea reală va fi conectată odată cu backend-ul.
              </p>

              <div className={styles.demoNote}>
                <HelpCircle size={20} />
                <p>
                  Nu introducem încă adrese sau telefoane fictive. Când avem
                  datele oficiale Eldad, le adăugăm aici.
                </p>
              </div>
            </div>

            {submitted ? (
              <div className={styles.successCard} role="status" aria-live="polite">
                <CheckCircle2 size={46} />
                <span>FORMULAR DEMO</span>
                <h2>Interfața funcționează.</h2>
                <p>
                  Mesajul nu a fost trimis și nu a fost salvat. Următorul pas
                  tehnic va conecta formularul la backend și la destinația
                  oficială de contact.
                </p>

                <button type="button" onClick={() => setSubmitted(false)}>
                  Trimite alt mesaj
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={submit} aria-describedby="contact-demo-disclaimer">
                <div className={styles.formRow}>
                  <label>
                    <span>Nume</span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                    />
                  </label>

                  <label>
                    <span>Email</span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                    />
                  </label>
                </div>

                <label>
                  <span>Subiect</span>
                  <select name="reason" defaultValue={reasons[0]}>
                    {reasons.map((reason) => (
                      <option value={reason} key={reason}>
                        {reason}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  <span>Mesaj</span>
                  <textarea
                    name="message"
                    rows={7}
                    placeholder="Scrie-ne pe scurt cu ce te putem ajuta..."
                    required
                  />
                </label>

                <label className={styles.consent}>
                  <input type="checkbox" required />
                  <span>
                    Confirm că sunt adult și trimit acest mesaj în nume propriu
                    sau ca părinte/tutore.
                  </span>
                </label>

                <button type="submit" className={styles.submitButton}>
                  <Send size={18} />
                  Trimite mesajul
                </button>

                <p id="contact-demo-disclaimer" className={styles.formDisclaimer}>
                  Formular demonstrativ: datele nu sunt încă transmise sau
                  salvate.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className={styles.bottomSection}>
        <div className={styles.shell}>
          <div className={styles.bottomCard}>
            <div>
              <span>ELDAD KIDS</span>
              <h2>Vrei să afli mai întâi cine suntem?</h2>
              <p>
                Vezi direcția, principiile și modul în care este construit
                proiectul.
              </p>
            </div>

            <Link href="/despre">
              Despre Eldad Kids
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
