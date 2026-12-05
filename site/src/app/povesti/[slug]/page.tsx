import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Clock3,
  MessageCircleQuestion,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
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

export async function generateMetadata({
  params,
}: StoryPageProps): Promise<Metadata> {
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

export default async function StoryPage({
  params,
  searchParams,
}: StoryPageProps) {
  const { slug } = await params;
  const query = await searchParams;
  const story = getStoryBySlug(slug);

  if (!story) notFound();

  const initialMode =
    query.mod === "asculta" ? "asculta" : "citeste";

  return (
    <>
      <Header />

      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.shell}>
            <Link href="/povesti" className={styles.backLink}>
              <ArrowLeft size={18} />
              Înapoi la povești
            </Link>

            <div className={styles.heroGrid}>
              <div className={styles.cover}>
                <img
                  src={story.image}
                  alt=""
                  style={{ objectPosition: story.imageFocus === "center" ? "center" : "top" }}
                />
                <span className={styles.coverShade} />
                <span className={styles.coverCategory}>
                  {story.category}
                </span>
              </div>

              <div className={styles.heroCopy}>
                <span className={styles.kicker}>
                  <BookOpen size={18} />
                  POVESTE ELDAD KIDS
                </span>

                <h1>{story.title}</h1>
                <p>{story.summary}</p>

                <div className={styles.meta}>
                  <span>
                    <Clock3 size={18} />
                    {story.duration}
                  </span>
                  <span>
                    <UsersRound size={18} />
                    {story.age}
                  </span>
                  <span>
                    <Sparkles size={18} />
                    {story.category}
                  </span>
                </div>

                <div className={styles.reference}>
                  <span>REFERINȚĂ BIBLICĂ</span>
                  <strong>{story.bibleReference}</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.readingSection}>
          <div className={styles.shellNarrow}>
            <StoryReader story={story} initialMode={initialMode} />
          </div>
        </section>

        <section className={styles.moralSection}>
          <div className={styles.shellNarrow}>
            <div className={styles.moralCard}>
              <ShieldCheck size={28} />
              <div>
                <span>MORALA BIBLICĂ</span>
                <h2>Ce luăm cu noi din poveste.</h2>
                <p>{story.moral}</p>
              </div>
            </div>

            <div className={styles.questionsCard}>
              <div className={styles.questionsHeading}>
                <MessageCircleQuestion size={25} />
                <div>
                  <span>VORBIȚI ÎMPREUNĂ</span>
                  <h2>3 întrebări pentru familie.</h2>
                </div>
              </div>

              <ol>
                {story.discussionQuestions.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
