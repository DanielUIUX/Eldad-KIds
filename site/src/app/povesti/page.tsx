// Pagina Povești: ilustrațiile sunt pagina. Sus povestea zilei, pe toată lățimea,
// apoi celelalte povești, cu poze mari pe fundal alb.
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { stories, type StoryItem } from "@/data/stories";
import { listenMinutes, storyOfToday } from "@/lib/story-narration";
import styles from "./StoriesPage.module.css";

export const metadata: Metadata = {
  title: "Povești | Eldad Kids",
  description: "Povești din Biblie pentru copii, de citit sau de ascultat.",
};

// Povestea zilei se schimbă la miezul nopții; pagina se reface o dată pe oră.
export const revalidate = 3600;

function focus(story: StoryItem) {
  return story.imageFocus === "center" ? { objectPosition: "center" } : undefined;
}

function Actions({ story }: { story: StoryItem }) {
  const href = `/povesti/${story.slug}`;
  return (
    <div className={styles.actions}>
      <Link href={href} className={styles.read}>
        Citește
      </Link>
      <Link href={`${href}?mod=asculta`} className={styles.listen}>
        Ascultă, {listenMinutes(story)}
      </Link>
    </div>
  );
}

export default function StoriesPage() {
  const today = storyOfToday(stories);
  const rest = stories.filter((story) => story.slug !== today.slug);

  return (
    <>
      <Header />
      <main className={styles.page}>
        <header className={styles.intro}>
          <h1>Povești</h1>
          <p>{stories.length} povești din Biblie, de citit sau de ascultat.</p>
        </header>

        <section className={styles.today} aria-labelledby="povestea-zilei">
          <Link href={`/povesti/${today.slug}`} tabIndex={-1} aria-hidden className={styles.todayArt}>
            <img src={today.image} alt="" style={focus(today)} />
          </Link>
          <div className={styles.todayCard}>
            <p className={styles.todayLabel}>Povestea zilei</p>
            <h2 id="povestea-zilei">{today.title}</h2>
            <p className={styles.todaySummary}>{today.summary}</p>
            <Actions story={today} />
          </div>
        </section>

        <section className={styles.more} aria-labelledby="mai-multe">
          <h2 id="mai-multe">Mai multe povești</h2>
          <ul className={styles.grid}>
            {rest.map((story) => (
              <li key={story.slug}>
                <article className={styles.story}>
                  <Link href={`/povesti/${story.slug}`} tabIndex={-1} aria-hidden className={styles.art}>
                    <img src={story.image} alt="" loading="lazy" style={focus(story)} />
                  </Link>
                  <h3>{story.title}</h3>
                  <p>{story.summary}</p>
                  <Actions story={story} />
                </article>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
