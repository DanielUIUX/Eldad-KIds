import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck2,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";

const parentPoints = [
  {
    icon: ShieldCheck,
    title: "Conținut ales cu grijă",
    text: "O experiență simplă, potrivită copiilor și ușor de înțeles de către părinți.",
  },
  {
    icon: CalendarCheck2,
    title: "Înscrieri gestionate de adulți",
    text: "Evenimentele, inclusiv taberele, vor avea informații și pași clari pentru părinte sau tutore.",
  },
  {
    icon: HeartHandshake,
    title: "Valori creștine",
    text: "Muzică, povești și experiențe construite în jurul mesajului și misiunii Eldad Kids.",
  },
];

export function ParentsSection() {
  return (
    <section className="parents-v129-section">
      <div className="section-shell">
        <div className="parents-v129-shell">
          <div className="parents-v129-copy">
            <span className="parents-v129-kicker">
              <UsersRound size={15} />
              PENTRU PĂRINȚI
            </span>

            <h2>
              Copiii descoperă.
              <span> Părinții rămân informați.</span>
            </h2>

            <p className="parents-v129-lead">
              Eldad Kids este construit ca o experiență pentru copii, dar cu
              informațiile importante, înscrierile și deciziile gestionate clar
              de către adulți.
            </p>

            <div className="parents-v129-actions">
              <Link href="/parinti" className="parents-v129-primary">
                Zona pentru părinți
                <ArrowUpRight size={16} />
              </Link>

              <Link href="/despre" className="parents-v129-secondary">
                Cum lucrăm
              </Link>
            </div>
          </div>

          <div className="parents-v129-visual">
            <div className="parents-v129-main-card">
              <span className="parents-v129-main-icon">
                <UsersRound size={30} />
              </span>

              <span className="parents-v129-main-label">ELDAD KIDS · FAMILII</span>

              <strong>
                Experiențe cu sens.
                <br />
                Informație clară.
              </strong>

              <div className="parents-v129-main-meta">
                <span>
                  <ShieldCheck size={15} />
                  Gândit cu grijă
                </span>
                <span>
                  <Sparkles size={15} />
                  Pentru fiecare vârstă
                </span>
              </div>
            </div>

            <div className="parents-v129-float parents-v129-float-safe">
              <ShieldCheck size={18} />
              <span>
                <small>SIGURANȚĂ</small>
                <strong>În primul rând</strong>
              </span>
            </div>

            <div className="parents-v129-float parents-v129-float-events">
              <CalendarCheck2 size={18} />
              <span>
                <small>EVENIMENTE</small>
                <strong>Detalii pentru părinți</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="parents-v129-grid">
          {parentPoints.map((item) => {
            const Icon = item.icon;

            return (
              <div className="parents-v129-info" key={item.title}>
                <span className="parents-v129-info-icon">
                  <Icon size={19} />
                </span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
