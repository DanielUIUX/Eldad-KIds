// Pagina unei povești: cartea scoasă de pe raft stă pe poliță, iar povestea se citește
// pe o foaie de hârtie. Același perete și același lemn ca pe pagina Povești.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StoryReader } from "@/components/StoryReader";
import { getStoryBySlug, stories } from "@/data/stories";
import styles from "./StoryDetail.module.css";

type StoryPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ mod?: string }>;
};

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getStoryBySlug(slug);

  if (!story) {
    return { title: "Poveste | Eldad Kids" };
  }

  return {
    title: `${story.title} | Povești Eldad Kids`,
    description: story.summary,
  };
}

export default async function StoryPage({ params, searchParams }: StoryPageProps) {
  const { slug } = await params;
  const query = await searchParams;
  const story = getStoryBySlug(slug);

  if (!story) notFound();

  const initialMode = query.mod === "asculta" ? "asculta" : "citeste";
  // După ultima poveste urmează din nou prima.
  const next = stories[(stories.indexOf(story) + 1) % stories.length];

  return (
    <>
      <Header />

      <main className={styles.page} data-tone={story.tone}>
        <section className={styles.top}>
          <Link href="/povesti" className={styles.back}>
            Înapoi la raft
          </Link>

          <div className={styles.head}>
            <div className={styles.book}>
              <img
                src={story.image}
                alt=""
                style={{ objectPosition: story.imageFocus === "center" ? "center" : "top" }}
              />
            </div>

            <div className={styles.copy}>
              <h1>{story.title}</h1>
              <p className={styles.summary}>{story.summary}</p>
              <p className={styles.facts}>
                Din Biblie: {story.bibleReference}
                <span>Se citește în {story.duration}</span>
              </p>
            </div>
          </div>

          <span className={styles.board} aria-hidden />
        </section>

        <section className={styles.sheet} aria-label="Povestea">
          <StoryReader story={story} initialMode={initialMode} />
        </section>

        <section className={styles.after}>
          <div className={styles.note}>
            <h2>Ce învățăm</h2>
            <p>{story.moral}</p>
          </div>

          <div className={styles.note}>
            <h2>Vorbiți împreună</h2>
            <ul>
              {story.discussionQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </div>
        </section>

        <nav className={styles.next} aria-label="Mai departe">
          <Link href={`/povesti/${next.slug}`} className={styles.nextStory} data-tone={next.tone}>
            <img src={next.image} alt="" />
            <span>
              <small>Povestea următoare</small>
              <strong>{next.title}</strong>
            </span>
          </Link>
          <Link href="/povesti" className={styles.back}>
            Înapoi la raft
          </Link>
        </nav>
      </main>

      <Footer />
    </>
  );
}
