// Secțiunile paginii Acasă. Aceleași piese ca pe ecranul Acasă din aplicație
// (mobile/src/components/home), așezate pe lățimea unui site.
import Link from "next/link";
import { BookOpen, ChevronRight, Music, Play, ShoppingBag } from "lucide-react";
import type { ReactNode } from "react";
import { SongsPlayer } from "@/components/SongsPlayer";
import { NewSongs } from "@/components/home/NewSongs";
import { musicTracks } from "@/data/music";
import { songs } from "@/data/songs";
import { stories, type StoryItem } from "@/data/stories";
import { eventMeta, seatsLabel, upcomingEvents } from "@/lib/events";
import { getKidsProducts } from "@/lib/eldadshop";
import { listenMinutes, storyOfToday } from "@/lib/story-narration";
import styles from "./Home.module.css";

/** Secțiune cu titlu și, opțional, un link în dreapta („Vezi tot”). */
function Section({
  id,
  title,
  link,
  href,
  children,
}: {
  id: string;
  title: string;
  link?: string;
  href?: string;
  children: ReactNode;
}) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className={styles.head}>
        <h2 id={id}>{title}</h2>
        {link && href && (
          <Link href={href} className={styles.headLink}>
            {link}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

/** Sus: ce e Eldad Kids, în stânga; povestea zilei, în dreapta. */
export function HomeHero() {
  const story = storyOfToday(stories);

  return (
    <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <h1>Cântece și povești din Biblie pentru copii</h1>
        <p>
          Ascultă muzica Eldad Kids, citește sau ascultă o poveste și vezi
          cântecele animate.
        </p>
        <div className={styles.heroActions}>
          <Link href="/muzica" className={styles.heroMain}>
            Ascultă muzică
          </Link>
          <Link href="/evenimente" className={styles.heroSecond}>
            Vezi evenimentele
          </Link>
        </div>
      </div>

      <StoryOfDay story={story} />
    </section>
  );
}

function StoryOfDay({ story }: { story: StoryItem }) {
  const href = `/povesti/${story.slug}`;
  return (
    <article className={styles.story} aria-labelledby="povestea-zilei">
      <Link href={href} className={styles.storyArt} data-tone={story.tone} tabIndex={-1} aria-hidden>
        <img
          src={story.image}
          alt=""
          style={{ objectPosition: story.imageFocus === "center" ? "50% 50%" : "50% 22%" }}
        />
      </Link>
      <div className={styles.storyBody}>
        <span className={styles.storyLabel}>Povestea zilei</span>
        <h2 id="povestea-zilei">{story.title}</h2>
        <ul className={styles.badges}>
          <li className={styles.badgeViolet}>{story.category}</li>
          <li>{story.duration}</li>
          <li>{story.age}</li>
        </ul>
        <p>{story.summary}</p>
        <div className={styles.storyActions}>
          <Link href={href} className={styles.storyRead}>
            Citește
          </Link>
          <Link href={`${href}?mod=asculta`} className={styles.storyListen}>
            Ascultă · {listenMinutes(story)}
          </Link>
        </div>
      </div>
    </article>
  );
}

const TILES = [
  { name: "Muzică", sub: `${musicTracks.length} cântece`, tone: "cyan", Icon: Music, href: "/muzica" },
  { name: "Povești", sub: `${stories.length} povești din Biblie`, tone: "yellow", Icon: BookOpen, href: "/povesti" },
  { name: "Video", sub: `${songs.length} videoclipuri`, tone: "violet", Icon: Play, href: "/desene" },
  { name: "Shop Kids", sub: "Cărți pentru copii", tone: "pink", Icon: ShoppingBag, href: "/shop" },
] as const;

/** Dalele „Explorează”: 2 × 2 pe telefon, 4 pe un rând pe ecran lat. */
export function Explore() {
  return (
    <Section id="exploreaza" title="Explorează">
      <ul className={styles.tiles}>
        {TILES.map(({ name, sub, tone, Icon, href }) => (
          <li key={href}>
            <Link href={href} className={styles.tile} data-tone={tone}>
              <span className={styles.tileIcon}>
                <Icon size={20} fill={Icon === Play ? "currentColor" : "none"} />
              </span>
              <strong>{name}</strong>
              <small>{sub}</small>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Songs() {
  return (
    <Section id="cantece" title="Cântece" link="Vezi tot" href="/muzica">
      <NewSongs />
    </Section>
  );
}

export function Videos() {
  return (
    <Section id="video" title="Video" link="Vezi tot" href="/desene">
      <SongsPlayer items={songs} />
    </Section>
  );
}

/** Celelalte povești, în afară de povestea zilei. */
export function Stories() {
  const today = storyOfToday(stories);
  const list = stories.filter((story) => story.slug !== today.slug).slice(0, 4);

  return (
    <Section id="povesti" title="Povești" link="Vezi tot" href="/povesti">
      <ul className={`${styles.carousel} ${styles.stories}`}>
        {list.map((story) => (
          <li key={story.slug}>
            <Link href={`/povesti/${story.slug}`} className={styles.storyCard}>
              <span className={styles.storyCardArt} data-tone={story.tone}>
                <img src={story.image} alt="" loading="lazy" />
              </span>
              <strong>{story.title}</strong>
              <small>
                {story.category} · {listenMinutes(story)}
              </small>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Următoarele evenimente, ca rândul „Evenimente” din aplicație. */
export function Events() {
  const list = upcomingEvents().slice(0, 3);
  if (list.length === 0) return null;

  return (
    <Section id="evenimente" title="Evenimente" link="Toate" href="/evenimente">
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
                  <small>{month}</small>
                </span>
                <span className={styles.eventInfo}>
                  <strong>{event.title}</strong>
                  <small>{eventMeta(event)}</small>
                  <span className={`${styles.seats} ${full ? styles.seatsFull : ""}`}>{seatsLabel(event)}</span>
                </span>
                <ChevronRight size={20} aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/** „Din Eldad Shop”, ca în aplicație: carduri mici cu poza cărții, numele și prețul. */
export async function Shop() {
  const products = (await getKidsProducts(12)).filter((product) => product.inStock).slice(0, 8);
  if (products.length === 0) return null;

  return (
    <Section id="shop" title="Din Eldad Shop" link="Vezi tot" href="/shop">
      <ul className={`${styles.carousel} ${styles.shop}`}>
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
                {product.image ? <img src={product.image} alt="" loading="lazy" /> : <BookOpen size={32} />}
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
        <p>
          Eldad Kids e făcut pentru copii, dar înscrierile și deciziile rămân la
          părinte.
        </p>
        <div className={styles.heroActions}>
          <Link href="/parinti" className={styles.parentsMain}>
            Pagina pentru părinți
          </Link>
          <Link href="/despre" className={styles.heroSecond}>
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
