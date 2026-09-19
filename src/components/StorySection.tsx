import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Headphones,
  Play,
  Sparkles,
} from "lucide-react";

const stories = [
  {
    title: "David și Goliat",
    meta: "8 min · Curaj",
    image: "/eldad-kids/stories/david-goliath-animated.svg",
  },
  {
    title: "Daniel în groapa cu lei",
    meta: "10 min · Încredere",
    image: "/eldad-kids/stories/daniel-lions-animated.svg",
  },
  {
    title: "Isus liniștește furtuna",
    meta: "7 min · Credință",
    image: "/eldad-kids/stories/jesus-storm-animated.svg",
  },
];

export function StorySection() {
  return (
    <section className="story-v125-section">
      <div className="section-shell">
        <div className="story-v125-heading">
          <div>
            <span className="section-kicker story-v125-kicker">POVEȘTI</span>
            <h2>
              O poveste bună
              <span> rămâne cu tine.</span>
            </h2>
          </div>

          <div className="story-v125-heading-aside">
            <p>
              Povești biblice de citit sau ascultat, într-o experiență calmă,
              vizuală și ușor de înțeles pentru copii.
            </p>

            <Link href="/povesti" className="story-v125-heading-link">
              Toate poveștile
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="story-v125-feature">
          <div className="story-v125-copy">
            <div className="story-v125-topline">
              <span className="story-v125-pill">
                <Sparkles size={14} />
                POVESTEA SĂPTĂMÂNII
              </span>
            </div>

            <h3>David și Goliat</h3>

            <p>
              O poveste despre curaj, încredere și despre Cine merge cu tine
              atunci când provocarea pare mai mare decât tine.
            </p>

            <div className="story-v125-meta">
              <span>1 Samuel 17</span>
              <span>8 min</span>
              <span>6–12 ani</span>
            </div>

            <div className="story-v125-actions">
              <Link href="/povesti" className="story-v125-primary">
                <BookOpen size={16} />
                Citește povestea
              </Link>

              <Link href="/povesti" className="story-v125-secondary">
                <Headphones size={16} />
                Ascultă
              </Link>
            </div>
          </div>

          <div className="story-v125-book-wrap story-v125-book-wrap-photo">
            <div className="story-v125-book">
              <div className="story-v125-page story-v125-page-left story-v125-page-left-photo">
                <img
                  src="/eldad-kids/stories/david-goliath-animated.svg"
                  alt="David și Goliat"
                  className="story-v125-feature-image"
                />
                <span className="story-v125-feature-overlay" />
                <span className="story-v125-feature-badge">ELDAD KIDS · POVESTE</span>
              </div>

              <div className="story-v125-page story-v125-page-right story-v125-page-right-clean">
                <span className="story-v125-page-label">Mesajul poveștii</span>
                <strong>
                  Curajul nu începe
                  <br />
                  când dispare frica.
                </strong>
                <p>
                  Uneori începe exact atunci când alegi să mergi înainte cu
                  Dumnezeu.
                </p>
                <span className="story-v125-verse">1 Samuel 17</span>
              </div>
            </div>

            <button type="button" className="story-v125-listen-fab" aria-label="Ascultă povestea">
              <Play size={18} fill="currentColor" />
            </button>
          </div>
        </div>

        <div className="story-v125-shelf">
          <div className="story-v125-shelf-head">
            <div>
              <span>MAI MULTE POVEȘTI</span>
              <h3>Alege povestea de azi.</h3>
            </div>

            <p>
              Titlurile sunt demonstrative până adăugăm biblioteca reală Eldad
              Kids.
            </p>
          </div>

          <div className="story-v125-grid">
            {stories.map((story, index) => (
              <Link href="/povesti" className="story-v125-card" key={story.title}>
                <div className="story-v125-thumb story-v125-thumb-photo">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="story-v125-thumb-image"
                  />
                  <span className="story-v125-thumb-overlay" />
                  <span className="story-v125-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="story-v125-card-copy">
                  <div>
                    <strong>{story.title}</strong>
                    <span>{story.meta}</span>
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
