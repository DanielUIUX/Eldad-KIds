"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, LockKeyhole, TicketCheck } from "lucide-react";
import styles from "@/app/evenimente/[slug]/EventDetail.module.css";

type EventRegistrationFormProps = {
  eventTitle: string;
  registrationOpen: boolean;
  availabilityLabel: string;
};

export function EventRegistrationForm({
  eventTitle,
  registrationOpen,
  availabilityLabel,
}: EventRegistrationFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const submitDemo = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (!registrationOpen) {
    return (
      <div className={styles.registrationCard}>
        <span className={styles.registrationKicker}>ÎNSCRIERE</span>
        <h2>Înscrierile nu sunt încă deschise.</h2>
        <p>
          Când calendarul real este conectat, aici vor apărea formularul,
          capacitatea și starea locurilor.
        </p>

        <div className={styles.registrationInfo}>
          <LockKeyhole size={19} />
          <span>Înscrierea va fi gestionată prin părinte sau tutore.</span>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div
        className={styles.registrationCard}
        role="status"
        aria-live="polite"
      >
        <span className={styles.demoBadge}>DEMO UI</span>
        <CheckCircle2 className={styles.successIcon} size={38} />
        <h2>Fluxul de înscriere este pregătit vizual.</h2>
        <p>
          Aceasta este demonstrația pentru {eventTitle}. Datele nu au fost
          trimise sau salvate. Conectarea reală la baza de date vine în etapa
          de backend.
        </p>

        <button
          type="button"
          className={styles.resetButton}
          onClick={() => setSubmitted(false)}
        >
          Vezi din nou formularul
        </button>
      </div>
    );
  }

  return (
    <div className={styles.registrationCard}>
      <div className={styles.registrationTopline}>
        <span className={styles.demoBadge}>FORMULAR DEMO</span>
        <span className={styles.availabilityInline}>
          <TicketCheck size={16} />
          {availabilityLabel}
        </span>
      </div>

      <h2>Înscriere prin părinte.</h2>
      <p>
        Structura este pregătită pentru backend. În această versiune datele nu
        se salvează.
      </p>

      <form className={styles.form} onSubmit={submitDemo}>
        <label>
          <span>Numele părintelui</span>
          <input name="parentName" type="text" autoComplete="name" required />
        </label>

        <div className={styles.formRow}>
          <label>
            <span>Telefon</span>
            <input name="phone" type="tel" autoComplete="tel" required />
          </label>

          <label>
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
        </div>

        <div className={styles.formRow}>
          <label>
            <span>Numele copilului</span>
            <input name="childName" type="text" required />
          </label>

          <label>
            <span>Vârsta</span>
            <input name="childAge" type="number" min="1" max="17" required />
          </label>
        </div>

        <label className={styles.consent}>
          <input name="consent" type="checkbox" required />
          <span>
            Confirm că sunt părinte/tutore și că informațiile pot fi folosite
            pentru gestionarea înscrierii.
          </span>
        </label>

        <button type="submit" className={styles.submitButton}>
          Simulează înscrierea
        </button>
      </form>
    </div>
  );
}
