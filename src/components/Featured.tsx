import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { animatedSongs } from "@/data/songs";
import styles from "./Featured.module.css";

export function Featured() {
  return (
    <section className={styles.section} aria-labelledby="desene-title">
      <div className="section-shell">
        <div className={styles.head}>
          <div>
            <span className="section-kicker">DESENE ANIMATE</span>
            <h2 id="desene-title">Povești din Biblie, în desene animate.</h2>
          </div>

          <Link href="/desene" className={styles.link}>
            Toate desenele
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <ul className={styles.grid}>
          {animatedSongs.map((song) => (
            <li key={song.youtubeId}>
              <Link href="/desene" className={styles.card}>
                <span className={styles.thumb}>
                  <img src={song.thumbnail} alt="" loading="lazy" />
                  <span className={styles.play} aria-hidden>
                    <Play size={26} fill="currentColor" />
                  </span>
                </span>
                <span className={styles.copy}>
                  <strong>{song.title}</strong>
                  <small>
                    {song.kind} · {song.published}
                  </small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
