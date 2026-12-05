"use client";

import { FormEvent, useRef, useState } from "react";
import { CheckCircle2, LockKeyhole, Plus, TicketCheck, Trash2 } from "lucide-react";
import styles from "@/app/evenimente/[slug]/EventDetail.module.css";

type EventRegistrationFormProps = {
  eventTitle: string;
  registrationOpen: boolean;
  availabilityLabel: string;
  ageMin?: number;
  ageMax?: number;
  seatsLeft?: number;
};

type Parent = { name: string; phone: string; email: string };
type Child = { name: string; age: string; health: string; note: string };
type Errors = Record<string, string>;

const STEPS = ["Părinte", "Copii", "Confirmare"] as const;
const emptyChild = (): Child => ({ name: "", age: "", health: "", note: "" });

function validParent(p: Parent): Errors {
  const e: Errors = {};
  if (p.name.trim().split(/\s+/).filter(Boolean).length < 2) {
    e.name = "Scrie numele și prenumele.";
  }
  if (!/^(\+?40|0)7\d{8}$/.test(p.phone.replace(/[\s.-]/g, ""))) {
    e.phone = "Scrie un număr de mobil valid, de exemplu 07xx xxx xxx.";
  }
  if (!/^\S+@\S+\.\S+$/.test(p.email.trim())) {
    e.email = "Scrie o adresă de email completă.";
  }
  return e;
}

function validChild(c: Child, ageMin: number, ageMax: number): Errors {
  const e: Errors = {};
  if (c.name.trim().length < 3) e.name = "Scrie numele copilului.";
  const age = Number(c.age);
  if (!c.age || Number.isNaN(age) || age < ageMin || age > ageMax) {
    e.age = `Vârsta trebuie să fie între ${ageMin} și ${ageMax} ani.`;
  }
  if (!c.health.trim()) {
    e.health = "Scrie „nu” dacă nu are alergii sau medicamente.";
  }
  return e;
}

export function EventRegistrationForm({
  eventTitle,
  registrationOpen,
  availabilityLabel,
  ageMin = 3,
  ageMax = 17,
  seatsLeft,
}: EventRegistrationFormProps) {
  const [step, setStep] = useState(0);
  const [parent, setParent] = useState<Parent>({ name: "", phone: "", email: "" });
  const [children, setChildren] = useState<Child[]>([emptyChild()]);
  const [errors, setErrors] = useState<Errors>({});
  const [childErrors, setChildErrors] = useState<Errors[]>([]);
  const [agree, setAgree] = useState(false);
  const [data, setData] = useState(false);
  const [consentError, setConsentError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const topRef = useRef<HTMLDivElement | null>(null);

  const waitlist = seatsLeft !== undefined && children.length > seatsLeft;

  const go = (next: number) => {
    setStep(next);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!registrationOpen) {
    return (
      <div className={styles.registrationCard}>
        <span className={styles.registrationKicker}>ÎNSCRIERE</span>
        <h2>Înscrierile nu sunt încă deschise.</h2>
        <p>
          Când evenimentul se deschide, aici vor apărea formularul și starea
          locurilor.
        </p>

        <div className={styles.registrationInfo}>
          <LockKeyhole size={19} />
          <span>Înscrierea se face de către părinte sau tutore.</span>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className={styles.registrationCard} role="status" aria-live="polite">
        <span className={styles.demoBadge}>ÎN CURÂND</span>
        <CheckCircle2 className={styles.successIcon} size={38} />
        <h2>
          {waitlist
            ? "Lista de așteptare se deschide în curând."
            : "Formularul se activează în curând."}
        </h2>
        <p>
          Înscrierea la {eventTitle} nu a fost trimisă. Formularul se
          activează în curând, iar datele de mai sus nu au fost salvate.
        </p>

        <button
          type="button"
          className={styles.resetButton}
          onClick={() => {
            setParent({ name: "", phone: "", email: "" });
            setChildren([emptyChild()]);
            setAgree(false);
            setData(false);
            setSubmitted(false);
            setStep(0);
          }}
        >
          Începe o altă înscriere
        </button>
      </div>
    );
  }

  const onParent = (event: FormEvent) => {
    event.preventDefault();
    const e = validParent(parent);
    setErrors(e);
    if (Object.keys(e).length === 0) go(1);
  };

  const onChildren = (event: FormEvent) => {
    event.preventDefault();
    const all = children.map((c) => validChild(c, ageMin, ageMax));
    setChildErrors(all);
    if (all.every((e) => Object.keys(e).length === 0)) go(2);
  };

  const onConfirm = (event: FormEvent) => {
    event.preventDefault();
    if (!agree || !data) {
      setConsentError(
        "Bifează acordul părintelui și prelucrarea datelor ca să trimiți înscrierea.",
      );
      return;
    }
    setConsentError("");
    setSubmitted(true);
  };

  const setChild = (index: number, patch: Partial<Child>) =>
    setChildren((list) => list.map((c, i) => (i === index ? { ...c, ...patch } : c)));

  const field = (
    id: string,
    label: string,
    value: string,
    onChange: (v: string) => void,
    error: string | undefined,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
    hint?: string,
  ) => (
    <label htmlFor={id}>
      <span>{label}</span>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        {...props}
      />
      {hint && <small className={styles.fieldHint}>{hint}</small>}
      {error && (
        <small id={`${id}-err`} className={styles.fieldError}>
          {error}
        </small>
      )}
    </label>
  );

  return (
    <div className={styles.registrationCard} ref={topRef}>
      <div className={styles.registrationTopline}>
        <span className={styles.availabilityInline}>
          <TicketCheck size={16} />
          {availabilityLabel}
        </span>
      </div>

      <ol className={styles.steps} aria-label="Pașii înscrierii">
        {STEPS.map((label, i) => (
          <li
            key={label}
            className={i === step ? styles.stepOn : i < step ? styles.stepDone : ""}
            aria-current={i === step ? "step" : undefined}
          >
            <i>{i < step ? "✓" : i + 1}</i>
            {label}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <form className={styles.form} onSubmit={onParent} noValidate>
          <h2>Datele părintelui.</h2>
          {field("p-name", "Nume și prenume", parent.name, (v) => setParent({ ...parent, name: v }), errors.name, { autoComplete: "name" })}
          <div className={styles.formRow}>
            {field("p-phone", "Telefon", parent.phone, (v) => setParent({ ...parent, phone: v }), errors.phone, { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "07xx xxx xxx" })}
            {field("p-email", "Email", parent.email, (v) => setParent({ ...parent, email: v }), errors.email, { type: "email", autoComplete: "email" })}
          </div>
          <button type="submit" className={styles.submitButton}>
            Continuă
          </button>
        </form>
      )}

      {step === 1 && (
        <form className={styles.form} onSubmit={onChildren} noValidate>
          <h2>Datele copiilor.</h2>
          {children.map((child, i) => {
            const e = childErrors[i] ?? {};
            return (
              <fieldset className={styles.child} key={i}>
                <legend>Copilul {i + 1}</legend>
                {field(`c${i}-name`, "Nume și prenume", child.name, (v) => setChild(i, { name: v }), e.name)}
                {field(`c${i}-age`, "Vârsta", child.age, (v) => setChild(i, { age: v }), e.age, { type: "number", inputMode: "numeric", min: ageMin, max: ageMax }, `Evenimentul este pentru ${ageMin}–${ageMax} ani.`)}
                {field(`c${i}-health`, "Alergii sau medicamente", child.health, (v) => setChild(i, { health: v }), e.health, { placeholder: "Scrie „nu” dacă nu are" })}
                {field(`c${i}-note`, "Altceva ce trebuie să știm (opțional)", child.note, (v) => setChild(i, { note: v }), undefined)}
                {children.length > 1 && (
                  <button
                    type="button"
                    className={styles.ghostButton}
                    onClick={() => setChildren((l) => l.filter((_, j) => j !== i))}
                  >
                    <Trash2 size={16} /> Șterge copilul {i + 1}
                  </button>
                )}
              </fieldset>
            );
          })}
          <button
            type="button"
            className={styles.ghostButton}
            onClick={() => setChildren((l) => [...l, emptyChild()])}
          >
            <Plus size={16} /> Adaugă un alt copil
          </button>
          {waitlist && (
            <p className={styles.waitNote}>
              Au mai rămas {seatsLeft} locuri. Dacă trimiți această înscriere,
              ajungi pe lista de așteptare.
            </p>
          )}
          <div className={styles.btnRow}>
            <button type="button" className={styles.ghostButton} onClick={() => go(0)}>
              Înapoi
            </button>
            <button type="submit" className={styles.submitButton}>
              Continuă
            </button>
          </div>
        </form>
      )}

      {step === 2 && (
        <form className={styles.form} onSubmit={onConfirm} noValidate>
          <h2>Verifică și trimite.</h2>
          <div className={styles.review}>
            <strong>{parent.name}</strong>
            <span>
              {parent.phone} · {parent.email}
            </span>
          </div>
          {children.map((c, i) => (
            <div className={styles.review} key={i}>
              <strong>
                {c.name}, {c.age} ani
              </strong>
              <span>Alergii / medicamente: {c.health}</span>
              {c.note && <span>{c.note}</span>}
            </div>
          ))}

          <label className={styles.consent}>
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            <span>
              Sunt părintele sau tutorele legal și sunt de acord ca fiecare
              copil de mai sus să participe.
            </span>
          </label>
          <label className={styles.consent}>
            <input type="checkbox" checked={data} onChange={(e) => setData(e.target.checked)} />
            <span>
              Sunt de acord ca datele să fie folosite doar pentru organizarea
              acestui eveniment.
            </span>
          </label>
          {consentError && (
            <small className={styles.fieldError} role="alert">
              {consentError}
            </small>
          )}
          <div className={styles.btnRow}>
            <button type="button" className={styles.ghostButton} onClick={() => go(1)}>
              Înapoi
            </button>
            <button type="submit" className={styles.submitButton}>
              {waitlist ? "Intră pe lista de așteptare" : "Trimite înscrierea"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
