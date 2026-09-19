import Link from "next/link";
import {
  ArrowUpRight,
  Headphones,
  Pause,
  Play,
  Volume2,
} from "lucide-react";

const tracks = [
  {
    index: "01",
    title: "Cântăm împreună",
    category: "Eldad Kids",
    duration: "03:24",
    tone: "music-v124-track-cyan",
  },
  {
    index: "02",
    title: "Bucuria mea",
    category: "Laudă",
    duration: "02:48",
    tone: "music-v124-track-yellow",
  },
  {
    index: "03",
    title: "Isus mă iubește",
    category: "Pentru cei mici",
    duration: "03:12",
    tone: "music-v124-track-pink",
  },
  {
    index: "04",
    title: "Cu Tine în fiecare zi",
    category: "Închinare",
    duration: "03:05",
    tone: "music-v124-track-violet",
  },
];

export function MusicSection() {
  return (
    <section className="music-v124-section">
      <div className="section-shell">
        <div className="music-v124-heading">
          <div>
            <span className="section-kicker">MUZICĂ</span>
            <h2>
              Muzică pentru fiecare
              <span> moment de bucurie.</span>
            </h2>
          </div>

          <div className="music-v124-heading-aside">
            <p>
              Cântece Eldad Kids, albume și playlisturi pe care copiii le pot
              asculta, cânta și redescoperi oricând.
            </p>

            <Link href="/muzica" className="music-v124-heading-link">
              Toată muzica
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="music-v124-layout">
          <div className="music-v124-feature">
            <div className="music-v124-artwork">
              <span className="music-v124-art-kicker">ELDAD KIDS · PLAYLIST</span>

              <div className="music-v124-art-wave" aria-hidden="true">
                {[23, 46, 66, 36, 82, 55, 74, 40, 61, 29, 48, 69].map(
                  (height, index) => (
                    <i key={index} style={{ height }} />
                  )
                )}
              </div>

              <div className="music-v124-art-title">
                <strong>
                  Cântăm
                  <br />
                  împreună
                </strong>
                <span>Vol. 01</span>
              </div>

              <span className="music-v124-art-note">♪</span>
              <span className="music-v124-art-star">✦</span>
              <span className="music-v124-ring music-v124-ring-one" />
              <span className="music-v124-ring music-v124-ring-two" />
            </div>

            <div className="music-v124-now">
              <button type="button" aria-label="Pauză">
                <Pause size={17} fill="currentColor" />
              </button>

              <div className="music-v124-now-copy">
                <span>ACUM REDĂ</span>
                <strong>Cântăm împreună</strong>
              </div>

              <div className="music-v124-progress" aria-hidden="true">
                <span />
              </div>

              <span className="music-v124-time">1:08 / 3:24</span>
              <Volume2 className="music-v124-volume" size={18} />
            </div>
          </div>

          <div className="music-v124-library">
            <div className="music-v124-library-head">
              <div>
                <span className="music-v124-library-kicker">
                  <Headphones size={14} />
                  RECOMANDATE ACUM
                </span>
                <h3>Hai să cântăm.</h3>
              </div>

              <span className="music-v124-library-count">4 melodii demo</span>
            </div>

            <div className="music-v124-tracks">
              {tracks.map((track, index) => (
                <Link href="/muzica" className="music-v124-track" key={track.index}>
                  <span className="music-v124-track-index">{track.index}</span>

                  <span className={`music-v124-cover ${track.tone}`}>
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>

                  <span className="music-v124-track-copy">
                    <strong>{track.title}</strong>
                    <small>{track.category}</small>
                  </span>

                  <span className="music-v124-track-duration">
                    {track.duration}
                  </span>

                  <span className="music-v124-track-action">
                    {index === 0 ? (
                      <Pause size={14} fill="currentColor" />
                    ) : (
                      <Play size={14} fill="currentColor" />
                    )}
                  </span>
                </Link>
              ))}
            </div>

            <div className="music-v124-bottom">
              <div className="music-v124-chips">
                <span>Laudă</span>
                <span>Pentru cei mici</span>
                <span>Playlisturi</span>
              </div>

              <Link href="/muzica" className="music-v124-primary-link">
                Ascultă acum
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="music-v124-footnote">
          <span>♪</span>
          <p>
            În pagina Muzică vom conecta playerul la conținutul real Eldad Kids
            și îl vom păstra activ în timp ce utilizatorul navighează pe site.
          </p>
        </div>
      </div>
    </section>
  );
}
