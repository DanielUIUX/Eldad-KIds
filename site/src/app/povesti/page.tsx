// Pagina Povești: povestea zilei, mare, apoi toate poveștile, cu filtru după vârstă.
// Aceleași piese ca în aplicație (mobile/src/app/(tabs)/povesti.tsx).
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StoriesGrid } from "@/components/stories/StoriesGrid";
import { stories } from "@/data/stories";
import { listenMinutes, storyOfToday } from "@/lib/story-narration";
import styles from "./StoriesPage.module.css";

export const metadata: Metadata = {
  title: "Povești | Eldad Kids",
  description: "Povești din Biblie pentru copii, de citit sau de ascultat.",
};

// Povestea zilei se schimbă la miezul nopții; pagina se reface o dată pe oră.
export const revalidate = 3600;

export default function StoriesPage() {
  const today = storyOfToday(stories);
  const href = `/povesti/${today.slug}`;

  return (
    <>
      <Header />
      <main className={styles.page}>
        <header className={styles.intro}>
          <h1>Povești</h1>
          <p>{stories.length} povești din Biblie, de citit sau de ascultat.</p>
        </header>

        <section className={styles.today} data-tone={today.tone} aria-labelledby="povestea-zilei">
          <Link href={href} tabIndex={-1} aria-hidden className={styles.todayArt}>
            <img
              src={today.image}
              alt=""
              style={today.imageFocus === "center" ? { objectPosition: "center" } : undefined}
            />
          </Link>
          <div className={styles.todayCopy}>
            <p className={styles.todayLabel}>Povestea zilei</p>
            <h2 id="povestea-zilei">{today.title}</h2>
            <p className={styles.todaySummary}>{today.summary}</p>
            <dl className={styles.facts}>
              <div>
                <dt>Despre</dt>
                <dd>{today.category}</dd>
              </div>
              <div>
                <dt>Vârstă</dt>
                <dd>{today.age}</dd>
              </div>
              <div>
                <dt>Din Biblie</dt>
                <dd>{today.bibleReference}</dd>
              </div>
            </dl>
            <div className={styles.actions}>
              <Link href={href} className={styles.buttonInk}>
                Citește
              </Link>
              <Link href={`${href}?mod=asculta`} className={styles.buttonWhite}>
                Ascultă, {listenMinutes(today)}
              </Link>
            </div>
          </div>
        </section>

        <StoriesGrid />

        <section className={styles.after} aria-labelledby="dupa-poveste">
          <h2 id="dupa-poveste">După poveste</h2>
          <p>
            Fiecare poveste se încheie cu ideea de ținut minte și cu câteva întrebări de discutat
            în familie.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
