import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Headphones,
  Mic2,
  Play,
  PlayCircle,
  Sparkles,
} from "lucide-react";

export function ExploreGrid() {
  return (
    <section id="descopera" className="discover-section content-section">
      <div className="section-shell">
        <div className="discover-intro">
          <div>
            <span className="section-kicker">DESCOPERĂ ELDAD KIDS</span>
            <h2>Ce găsești la Eldad Kids.</h2>
          </div>
          <div className="discover-intro-copy">
            <p>
              Muzică, desene, povești și emisiuni pentru copii, organizate clar
              și ușor de descoperit.
            </p>
            <span className="discover-mini-pill">
              <Sparkles size={14} /> Conținut pentru copii de toate vârstele
            </span>
          </div>
        </div>

        <div className="discover-grid">
          <Link href="/muzica" className="discover-card discover-music">
            <div className="discover-card-copy">
              <span className="discover-card-kicker">
                <Headphones size={15} /> ASCULTĂ
              </span>
              <h3>Muzică</h3>
              <p>
                Cântece pentru copii, albume și playlisturi Eldad Kids,
                într-un singur loc.
              </p>
              <span className="discover-cta">
                Ascultă acum <ArrowUpRight size={17} />
              </span>
            </div>

            <div className="discover-art music-art" aria-hidden="true">
              <div className="music-orbit music-orbit-one" />
              <div className="music-orbit music-orbit-two" />
              <div className="music-album">
                <span className="music-album-label">ELDAD KIDS</span>
                <strong>Cântăm<br />împreună</strong>
                <span className="music-album-note">♪</span>
              </div>
              <div className="music-wave">
                <i /><i /><i /><i /><i /><i /><i /><i />
              </div>
              <span className="discover-play"><Play size={18} fill="currentColor" /></span>
            </div>
          </Link>

          <Link href="/desene" className="discover-card discover-cartoons">
            <div className="discover-card-copy">
              <span className="discover-card-kicker">
                <PlayCircle size={15} /> PRIVEȘTE
              </span>
              <h3>Desene animate</h3>
              <p>
                Povești biblice și episoade Eldad Kids, create pe înțelesul
                copiilor.
              </p>
              <span className="discover-cta">
                Vezi episoadele <ArrowUpRight size={17} />
              </span>
            </div>

            <div className="discover-art cartoon-art" aria-hidden="true">
              <div className="cartoon-screen">
                <span className="cartoon-sun" />
                <span className="cartoon-hill cartoon-hill-one" />
                <span className="cartoon-hill cartoon-hill-two" />
                <span className="cartoon-star">★</span>
                <span className="cartoon-play"><Play size={25} fill="currentColor" /></span>
              </div>
            </div>
          </Link>

          <Link href="/povesti" className="discover-card discover-stories">
            <div className="discover-card-copy">
              <span className="discover-card-kicker">
                <BookOpen size={15} /> CITEȘTE SAU ASCULTĂ
              </span>
              <h3>Povești</h3>
              <p>
                Povești biblice de citit sau ascultat, cu idei simple și
                adevăruri care rămân.
              </p>
              <span className="discover-cta">
                Descoperă poveștile <ArrowUpRight size={17} />
              </span>
            </div>

            <div className="discover-art story-art" aria-hidden="true">
              <div className="mini-book">
                <div className="mini-book-page mini-book-left">
                  <span className="mini-book-hill" />
                  <span className="mini-book-star">★</span>
                </div>
                <div className="mini-book-page mini-book-right">
                  <span />
                  <span />
                  <span />
                  <strong>O poveste<br />pentru tine</strong>
                </div>
              </div>
            </div>
          </Link>

          <Link href="/emisiuni" className="discover-card discover-shows">
            <div className="discover-card-copy">
              <span className="discover-card-kicker">
                <Mic2 size={15} /> DESCOPERĂ
              </span>
              <h3>Emisiuni</h3>
              <p>
                Jocuri, invitați, întrebări și formate originale pentru copii
                curioși.
              </p>
              <span className="discover-cta">
                Vezi emisiunile <ArrowUpRight size={17} />
              </span>
            </div>

            <div className="discover-art shows-art" aria-hidden="true">
              <span className="shows-ring shows-ring-one" />
              <span className="shows-ring shows-ring-two" />
              <span className="shows-ring shows-ring-three" />
              <span className="shows-mic"><Mic2 size={44} /></span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
