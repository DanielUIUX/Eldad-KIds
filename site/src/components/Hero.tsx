import Link from "next/link";
import { ArrowRight, BookOpen, Headphones, Play, Sparkles } from "lucide-react";

const HERO_PHOTO =
  "https://images.pexels.com/photos/18935689/pexels-photo-18935689.jpeg?auto=compress&cs=tinysrgb&w=1600";

export function Hero() {
  return (
    <section className="hero-wrap">
      <div className="hero section-shell">
        <div className="hero-copy hero-enter">
          <h1>
            Credință care
            <span> prinde viață.</span>
          </h1>

          <p className="hero-lead">Bucurie care se împarte.</p>

          <p className="hero-description">
            Muzică, povești, desene și experiențe create special pentru copii —
            într-un loc în care pot descoperi adevăruri biblice cu bucurie și curiozitate.
          </p>

          <div className="hero-actions">
            <Link href="/inscrieri" className="button-primary">
              Înscrie copilul la un eveniment
              <ArrowRight size={17} />
            </Link>
            <Link href="/muzica" className="button-secondary">
              <Play size={16} fill="currentColor" />
              Ascultă muzică
            </Link>
          </div>

          <div className="hero-trust-row hero-trust-row-restore">
            <span>Conținut pentru copii</span>
            <i />
            <span>Valori creștine</span>
            <i />
            <span>Creat cu grijă</span>
          </div>
        </div>

        <div className="hero-photo-stage hero-enter hero-enter-delay">
          <div className="hero-photo-shape">
            <img
              src={HERO_PHOTO}
              alt="Copii bucuroși la o activitate în aer liber"
              className="hero-photo"
            />
            <div className="hero-photo-overlay" />
            <div className="hero-photo-caption">
              <span className="caption-spark"><Sparkles size={14} /></span>
              <span>Credință · Bucurie · Aventură</span>
            </div>
          </div>

          <Link href="/muzica" className="hero-float-card hero-float-music">
            <span className="hero-float-icon hero-float-icon-cyan"><Headphones size={18} /></span>
            <span><small>Ascultă</small><strong>Muzică</strong></span>
          </Link>

          <Link href="/povesti" className="hero-float-card hero-float-story">
            <span className="hero-float-icon hero-float-icon-yellow"><BookOpen size={18} /></span>
            <span><small>Descoperă</small><strong>Povești</strong></span>
          </Link>
        </div>
      </div>

      <div className="hero-bottom-line section-shell" aria-hidden>
        <span />
        <strong>muzică</strong>
        <span />
        <strong>povești</strong>
        <span />
        <strong>aventuri</strong>
        <span />
      </div>
    </section>
  );
}
