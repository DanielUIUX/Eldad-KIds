import Link from "next/link";
import {
  ArrowUpRight,
  Clock3,
  Layers3,
  Play,
  Sparkles,
} from "lucide-react";

const FEATURED_IMAGE = "/eldad-kids/desene/featured-curajul-care-creste.svg";

const episodes = [
  {
    number: "01",
    title: "Curajul care crește",
    meta: "12 min",
    image: "/eldad-kids/desene/episode-01.svg",
  },
  {
    number: "02",
    title: "O promisiune de ținut minte",
    meta: "9 min",
    image: "/eldad-kids/desene/episode-02.svg",
  },
  {
    number: "03",
    title: "Ce înseamnă un prieten adevărat?",
    meta: "11 min",
    image: "/eldad-kids/desene/episode-03.svg",
  },
];

export function Featured() {
  return (
    <section className="video-showcase content-section">
      <div className="section-shell">
        <div className="video-showcase-heading">
          <div>
            <span className="section-kicker">DESENE ANIMATE</span>
            <h2>Povești care prind viață.</h2>
          </div>

          <div className="video-heading-aside">
            <p>
              Episoade și serii video create pentru copii, cu povești biblice
              explicate simplu, vizual și memorabil.
            </p>
            <Link href="/desene" className="video-heading-link">
              Toate desenele
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="video-feature-card">
          <div className="video-feature-media">
            <div className="video-scene video-scene-photo">
              <img
                src={FEATURED_IMAGE}
                alt="Placeholder episod Eldad Kids"
                className="video-scene-photo-image"
              />
              <span className="video-scene-photo-overlay" />

              <div className="video-scene-badge">
                <Sparkles size={14} />
                EPISOD NOU
              </div>

              <div className="video-scene-mark video-scene-mark-photo">
                <strong>Episod nou Eldad Kids</strong>
              </div>

              <button type="button" className="video-main-play" aria-label="Redă episodul">
                <Play size={25} fill="currentColor" />
              </button>
            </div>
          </div>

          <div className="video-feature-copy">
            <div className="video-feature-top">
              <span className="video-content-type">
                <Layers3 size={15} />
                Seria Eldad Kids
              </span>
              <span className="video-age">4–12 ani</span>
            </div>

            <h3>Curajul care crește</h3>

            <p>
              O experiență video gândită ca punct de pornire pentru conversații,
              întrebări și adevăruri biblice pe care copiii le pot înțelege.
            </p>

            <div className="video-feature-meta">
              <span><Clock3 size={15} /> 12 min</span>
              <span>Episod demonstrativ</span>
            </div>

            <div className="video-feature-actions">
              <Link href="/desene" className="video-primary-action">
                <Play size={16} fill="currentColor" />
                Vezi episodul
              </Link>
              <Link href="/desene" className="video-secondary-action">
                Vezi seria
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="episode-shelf">
          <div className="episode-shelf-head">
            <div>
              <span className="episode-shelf-label">DESCOPERĂ MAI MULT</span>
              <h3>Episoade pentru următoarea aventură</h3>
            </div>
            <span className="episode-shelf-note">
              Titlurile sunt demo până adăugăm conținutul Eldad Kids real.
            </span>
          </div>

          <div className="episode-grid">
            {episodes.map((episode) => (
              <Link href="/desene" className="episode-card" key={episode.number}>
                <div className="episode-thumb episode-thumb-photo">
                  <img
                    src={episode.image}
                    alt={episode.title}
                    className="episode-thumb-image"
                  />
                  <span className="episode-thumb-overlay" />
                  <span className="episode-number">{episode.number}</span>
                  <span className="episode-mini-play">
                    <Play size={15} fill="currentColor" />
                  </span>
                </div>

                <div className="episode-card-copy">
                  <div>
                    <strong>{episode.title}</strong>
                    <span>{episode.meta} · Eldad Kids</span>
                  </div>
                  <ArrowUpRight size={17} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
