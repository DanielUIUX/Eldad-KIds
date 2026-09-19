import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Sparkles,
  TentTree,
  Users,
} from "lucide-react";

const eventTypes = [
  "Tabere",
  "Evenimente copii",
  "Evanghelizări",
  "Muzică & concerte",
];

const FEATURED_EVENT_IMAGE =
  "https://images.pexels.com/photos/8612994/pexels-photo-8612994.jpeg?auto=compress&cs=tinysrgb&w=1600";

const upcoming = [
  {
    type: "Eveniment copii",
    title: "Zi de bucurie Eldad Kids",
    meta: "Suceava · 4–14 ani",
    image: "/eldad-kids/events/zi-de-bucurie.svg",
  },
  {
    type: "Muzică & familie",
    title: "Cântăm împreună LIVE",
    meta: "Câmpulung Moldovenesc · Toată familia",
    image: "/eldad-kids/events/cantam-impreuna-live.svg",
  },
  {
    type: "Evanghelizare",
    title: "O zi cu sens",
    meta: "Bistrița · Copii & familii",
    image: "/eldad-kids/events/o-zi-cu-sens.svg",
  },
];

export function EventsSection() {
  return (
    <section className="events-v13-section">
      <div className="section-shell">
        <div className="events-v13-heading">
          <div>
            <span className="section-kicker">EVENIMENTE & EXPERIENȚE</span>
            <h2>
              Aventuri care se transformă
              <span> în amintiri.</span>
            </h2>
          </div>

          <div className="events-v13-heading-aside">
            <p>
              Tabere, întâlniri pentru copii, muzică, evanghelizări și alte
              experiențe Eldad Kids — toate într-un singur calendar.
            </p>

            <Link href="/evenimente" className="events-v13-heading-link">
              Vezi toate evenimentele
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        <div className="events-v13-filter-row" aria-label="Tipuri de evenimente">
          {eventTypes.map((type) => (
            <span key={type}>{type}</span>
          ))}
        </div>

        <div className="events-v13-feature">
          <div className="events-v13-visual events-v13-visual-photo">
            <img
              src={FEATURED_EVENT_IMAGE}
              alt="Copii într-o tabără sau într-o activitate de grup"
              className="events-v13-visual-image"
            />
            <span className="events-v13-visual-overlay" />
            <span className="events-v13-badge">
              <Sparkles size={16} />
              EVENIMENT FEATURED · TABĂRĂ
            </span>

            <div className="events-v13-date-card">
              <strong>20–25</strong>
              <span>IULIE</span>
            </div>
          </div>

          <div className="events-v13-copy">
            <span className="events-v13-label">ELDAD KIDS CAMP · DEMO</span>

            <h3>Prietenie. Aventură. Credință.</h3>

            <p>
              O tabără Eldad Kids este doar unul dintre tipurile de experiențe
              pe care le vom publica în modulul Evenimente.
            </p>

            <div className="events-v13-meta">
              <span>
                <CalendarDays size={17} />
                20–25 iulie
              </span>
              <span>
                <MapPin size={17} />
                Vatra Dornei
              </span>
              <span>
                <Users size={17} />
                7–12 ani
              </span>
              <span>
                <TentTree size={17} />
                Tabără · 5 nopți
              </span>
            </div>

            <div className="events-v13-benefits">
              <span>
                <CheckCircle2 size={17} />
                Activități pentru copii
              </span>
              <span>
                <CheckCircle2 size={17} />
                Muzică, povești și jocuri
              </span>
              <span>
                <CheckCircle2 size={17} />
                Înscriere gestionată de părinte
              </span>
            </div>

            <div className="events-v13-actions">
              <Link href="/evenimente" className="events-v13-primary">
                Vezi evenimentul
                <ArrowUpRight size={18} />
              </Link>

              <Link href="/evenimente" className="events-v13-secondary">
                Calendar evenimente
              </Link>
            </div>
          </div>
        </div>

        <div className="events-v13-upcoming">
          <div className="events-v13-upcoming-head">
            <div>
              <span>URMEAZĂ</span>
              <h3>Mai multe feluri de a ne întâlni.</h3>
            </div>

            <p>
              În pagina Evenimente vom putea filtra rapid după tip, dată,
              locație și vârstă.
            </p>
          </div>

          <div className="events-v13-mini-grid">
            {upcoming.map((event) => (
              <Link
                href="/evenimente"
                className="events-v13-mini-card"
                key={event.title}
              >
                <div className="events-v13-mini-art events-v13-mini-photo">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="events-v13-mini-image"
                  />
                  <span className="events-v13-mini-overlay" />
                  <span>{event.type}</span>
                </div>

                <div className="events-v13-mini-copy">
                  <div>
                    <strong>{event.title}</strong>
                    <span>{event.meta}</span>
                  </div>

                  <span className="events-v13-mini-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
