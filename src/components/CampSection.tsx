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

const campBenefits = [
  "Activități pentru copii",
  "Muzică & povești",
  "Jocuri și aventură",
];

export function CampSection() {
  return (
    <section className="camp-v127-section">
      <div className="section-shell">
        <div className="camp-v127-heading">
          <div>
            <span className="section-kicker">TABERE</span>
            <h2>
              Aventuri care se transformă
              <span> în amintiri.</span>
            </h2>
          </div>

          <div className="camp-v127-heading-aside">
            <p>
              Tabere Eldad Kids pregătite pentru copii, cu activități,
              prietenie, muzică, jocuri și timp petrecut împreună.
            </p>

            <Link href="/tabere" className="camp-v127-heading-link">
              Descoperă taberele
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="camp-v127-feature">
          <div className="camp-v127-visual">
            <span className="camp-v127-badge">
              <Sparkles size={14} />
              TABĂRĂ FEATURED
            </span>

            <div className="camp-v127-sky">
              <span className="camp-v127-sun" />
              <span className="camp-v127-cloud camp-v127-cloud-one" />
              <span className="camp-v127-cloud camp-v127-cloud-two" />
            </div>

            <span className="camp-v127-mountain camp-v127-mountain-back" />
            <span className="camp-v127-mountain camp-v127-mountain-mid" />
            <span className="camp-v127-mountain camp-v127-mountain-front" />

            <div className="camp-v127-tree camp-v127-tree-one">
              <span />
              <span />
              <i />
            </div>
            <div className="camp-v127-tree camp-v127-tree-two">
              <span />
              <span />
              <i />
            </div>
            <div className="camp-v127-tree camp-v127-tree-three">
              <span />
              <span />
              <i />
            </div>

            <div className="camp-v127-tent">
              <span className="camp-v127-tent-body" />
              <span className="camp-v127-tent-door" />
              <span className="camp-v127-tent-line camp-v127-tent-line-left" />
              <span className="camp-v127-tent-line camp-v127-tent-line-right" />
            </div>

            <span className="camp-v127-fire">
              <i />
              <i />
              <i />
            </span>

            <div className="camp-v127-date-card">
              <strong>20–25</strong>
              <span>IULIE</span>
            </div>

            <span className="camp-v127-demo">CONȚINUT DEMONSTRATIV</span>
          </div>

          <div className="camp-v127-copy">
            <span className="camp-v127-label">ELDAD KIDS CAMP</span>

            <h3>Prietenie. Aventură. Credință.</h3>

            <p>
              O experiență creată pentru copii, într-un cadru sigur, activ și
              plin de momente care pot rămâne mult timp după întoarcerea acasă.
            </p>

            <div className="camp-v127-meta">
              <span>
                <CalendarDays size={15} />
                20–25 iulie
              </span>
              <span>
                <MapPin size={15} />
                Vatra Dornei
              </span>
              <span>
                <Users size={15} />
                7–12 ani
              </span>
              <span>
                <TentTree size={15} />
                5 nopți
              </span>
            </div>

            <div className="camp-v127-benefits">
              {campBenefits.map((benefit) => (
                <span key={benefit}>
                  <CheckCircle2 size={15} />
                  {benefit}
                </span>
              ))}
            </div>

            <div className="camp-v127-status">
              <span className="camp-v127-status-dot" />
              Înscrierile se deschid în curând
            </div>

            <div className="camp-v127-actions">
              <Link href="/tabere" className="camp-v127-primary">
                Vezi tabăra
                <ArrowUpRight size={16} />
              </Link>

              <Link href="/tabere" className="camp-v127-secondary">
                Cum funcționează înscrierea
              </Link>
            </div>
          </div>
        </div>

        <div className="camp-v127-bottom-grid">
          <div className="camp-v127-info-card camp-v127-info-dark">
            <span className="camp-v127-info-kicker">PENTRU PĂRINȚI</span>
            <h3>Înscriere simplă și clară.</h3>
            <p>
              Formularul va fi completat de părinte sau tutore, iar toate
              informațiile importante despre copil vor fi centralizate într-un
              singur loc.
            </p>
            <Link href="/tabere" className="camp-v127-info-link">
              Vezi pașii înscrierii
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="camp-v127-info-card camp-v127-info-light">
            <span className="camp-v127-info-kicker">ÎN TABĂRĂ</span>
            <h3>Mai mult decât activități.</h3>

            <div className="camp-v127-mini-list">
              <span>01 <strong>Prietenii noi</strong></span>
              <span>02 <strong>Jocuri & provocări</strong></span>
              <span>03 <strong>Muzică & povești</strong></span>
              <span>04 <strong>Momente cu sens</strong></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
