// Secțiunile paginii Acasă. Puține elemente, mari, cu mult spațiu alb.
// Conținutul e același ca pe ecranul Acasă din aplicație (mobile/src/components/home).
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { HeroStories, type HeroStory } from "@/components/home/HeroStories";
import { HomeVideos } from "@/components/home/HomeVideos";
import { NewSongs } from "@/components/home/NewSongs";
import { animatedSongs } from "@/data/songs";
import { stories } from "@/data/stories";
import { eventMeta, seatsLabel, upcomingEvents } from "@/lib/events";
import { getKidsProducts } from "@/lib/eldadshop";
import { listenMinutes, storyOfToday } from "@/lib/story-narration";
import styles from "./Home.module.css";

/** Titlul unei secțiuni, cu un link în dreapta. */
function Head({ id, title, link, href }: { id: string; title: string; link: string; href: string }) {
  return (
    <div className={styles.head}>
      <h2 id={id}>{title}</h2>
      <Link href={href} className={styles.headLink}>
        {link}
      </Link>
    </div>
  );
}

function Section({
  id,
  title,
  link,
  href,
  panel,
  children,
}: {
  id: string;
  title: string;
  link: string;
  href: string;
  /** Secțiunea stă pe un panou colorat. */
  panel?: "cyan" | "yellow";
  children: ReactNode;
}) {
  return (
    <section className={`${styles.section} ${panel ? styles.panel : ""}`} data-panel={panel} aria-labelledby={id}>
      <Head id={id} title={title} link={link} href={href} />
      {children}
    </section>
  );
}

/** Sus: titlul paginii și poveștile, ca fâșii care se deschid (varianta 2).
 *  Varianta 1 (o singură ilustrație lată) e păstrată pe ramura backup/acasa-hero-v1. */
export function HomeHero() {
  const today = stories.indexOf(storyOfToday(stories));
  const list: HeroStory[] = stories.map((story) => ({
    slug: story.slug,
    title: story.title,
    details: `${story.category}, ${story.age}`,
    listen: listenMinutes(story),
    image: story.image,
    focus: story.imageFocus === "center" ? "50% 50%" : "50% 22%",
  }));

  return (
    <section className={styles.hero}>
      <div className={styles.heroTop}>
        <h1>Cântece și povești din Biblie pentru copii</h1>
        <div className={styles.heroSide}>
          <p>Muzica Eldad Kids, povești de citit sau de ascultat și cântece animate.</p>
          <div className={styles.actions}>
            <Link href="/muzica" className={styles.buttonPink}>
              Ascultă muzică
            </Link>
            <Link href="/evenimente" className={styles.buttonLine}>
              Vezi evenimentele
            </Link>
          </div>
        </div>
      </div>

      <HeroStories stories={list} today={today} />
    </section>
  );
}

export function Songs() {
  return (
    <Section id="cantece" title="Cântece" link="Toate cântecele" href="/muzica" panel="cyan">
      <NewSongs />
    </Section>
  );
}

export function Videos() {
  return (
    <Section id="video" title="Cântece animate" link="Toate videoclipurile" href="/desene">
      <HomeVideos items={animatedSongs} />
    </Section>
  );
}

/** Trei povești, în afară de povestea zilei. */
export function Stories() {
  const today = storyOfToday(stories);
  const list = stories.filter((story) => story.slug !== today.slug).slice(0, 3);

  return (
    <Section id="povesti" title="Povești" link="Toate poveștile" href="/povesti">
      <ul className={`${styles.row} ${styles.stories}`}>
        {list.map((story) => (
          <li key={story.slug}>
            <Link href={`/povesti/${story.slug}`} className={styles.storyCard}>
              <img src={story.image} alt="" loading="lazy" />
              <strong>{story.title}</strong>
              <small>
                {story.category}, {listenMinutes(story)}
              </small>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Următoarele evenimente. */
export function Events() {
  const list = upcomingEvents().slice(0, 3);
  if (list.length === 0) return null;

  return (
    <Section id="evenimente" title="Evenimente" link="Toate evenimentele" href="/evenimente" panel="yellow">
      <ul className={styles.events}>
        {list.map((event) => {
          // „5 DEC” → zi + lună; „28–30 DEC” → „28–30” + „DEC”.
          const [day, month] = event.dateLabel.split(" ");
          const full = event.status === "full" || event.seatsLeft === 0;
          return (
            <li key={event.slug}>
              <Link href={`/evenimente/${event.slug}`} className={styles.event}>
                <span className={styles.eventDate}>
                  <strong className={day.length > 2 ? styles.eventDayLong : undefined}>{day}</strong>
                  <small>{month.toLowerCase()}</small>
                </span>
                <span className={styles.eventInfo}>
                  <strong>{event.title}</strong>
                  <small>{eventMeta(event)}</small>
                </span>
                <span className={`${styles.seats} ${full ? styles.seatsFull : ""}`}>{seatsLabel(event)}</span>
                <ChevronRight size={20} aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/** Patru cărți din Eldad Shop. Dacă magazinul nu răspunde, secțiunea nu apare. */
export async function Shop() {
  const products = (await getKidsProducts(8)).filter((product) => product.inStock).slice(0, 4);
  if (products.length === 0) return null;

  return (
    <Section id="shop" title="Cărți din Eldad Shop" link="Toate cărțile" href="/shop">
      <ul className={`${styles.row} ${styles.shop}`}>
        {products.map((product) => (
          <li key={product.id}>
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.product}
              aria-label={`${product.name}, ${product.price}. Se deschide pe eldadshop.ro`}
            >
              <span className={styles.productCover}>
                {product.image && <img src={product.image} alt="" loading="lazy" />}
              </span>
              {/* „Heidi – Johanna Spyri” → „Heidi”, ca în aplicație. */}
              <strong>{product.name.split(" – ")[0]}</strong>
              <span className={styles.productPrice}>
                {product.price}
                {product.regularPrice && <s>{product.regularPrice}</s>}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Comunitatea părinților de pe WhatsApp, ca bannerul din aplicație. Intrarea se face din pagina pentru părinți. */
export function Community() {
  return (
    <section className={styles.community} aria-labelledby="comunitate">
      <div>
        <h2 id="comunitate">Comunitatea părinților</h2>
        <p>Un grup de WhatsApp cu resurse pentru acasă, anunțuri despre evenimente și sprijin.</p>
      </div>
      <Link href="/parinti" className={styles.buttonViolet}>
        Intră în comunitate
      </Link>
    </section>
  );
}

const PARENT_POINTS = [
  {
    title: "Înscrierile le face un adult",
    text: "La evenimente și tabere, formularul îl completează părintele sau tutorele.",
  },
  {
    title: "Conținut pentru copii",
    text: "Cântece, povești și desene din Biblie, potrivite pentru cei mici.",
  },
  {
    title: "Parte din Misiunea Eldad",
    text: "Eldad Kids este lucrarea pentru copii a Misiunii Eldad.",
  },
];

/** Secțiunea închisă pentru părinți, de la capătul paginii. */
export function Parents() {
  return (
    <section className={styles.parents} aria-labelledby="parinti">
      <div className={styles.parentsCopy}>
        <h2 id="parinti">Pentru părinți</h2>
        <p>Eldad Kids e făcut pentru copii, dar înscrierile și deciziile rămân la părinte.</p>
        <div className={styles.actions}>
          <Link href="/parinti" className={styles.buttonWhite}>
            Pagina pentru părinți
          </Link>
          <Link href="/despre" className={styles.buttonLineLight}>
            Despre noi
          </Link>
        </div>
      </div>

      <ul className={styles.parentsPoints}>
        {PARENT_POINTS.map((point) => (
          <li key={point.title}>
            <strong>{point.title}</strong>
            <span>{point.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
