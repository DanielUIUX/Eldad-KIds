// Secțiunile paginii Acasă. Fundal alb, mult spațiu, culoare în blocuri mari.
// Conținutul e același ca pe ecranul Acasă din aplicație (mobile/src/components/home).
import Link from "next/link";
import { BookOpen, CalendarDays, Heart, Music, Play, ShoppingBag, Users } from "lucide-react";
import { HeroStories, type HeroStory } from "@/components/home/HeroStories";
import { HomeVideos } from "@/components/home/HomeVideos";
import { HomeSongs } from "@/components/home/HomeSongs";
import { musicTracks } from "@/data/music";
import { animatedSongs, songs } from "@/data/songs";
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

const TILES = [
  { name: "Muzică", sub: `${musicTracks.length} cântece`, tone: "cyan", Icon: Music, href: "/muzica" },
  { name: "Povești", sub: `${stories.length} povești din Biblie`, tone: "yellow", Icon: BookOpen, href: "/povesti" },
  { name: "Video", sub: `${songs.length} videoclipuri`, tone: "violet", Icon: Play, href: "/desene" },
  { name: "Shop Kids", sub: "Cărți pentru copii", tone: "pink", Icon: ShoppingBag, href: "/shop" },
] as const;

/** Dalele „Explorează”, ca în aplicație: 2 × 2 pe telefon, 4 pe un rând pe ecran lat. */
export function Explore() {
  return (
    <section className={styles.section} aria-labelledby="exploreaza">
      <div className={styles.head}>
        <h2 id="exploreaza">Explorează</h2>
      </div>
      <ul className={styles.tiles}>
        {TILES.map(({ name, sub, tone, Icon, href }) => (
          <li key={href}>
            <Link href={href} className={styles.tile} data-tone={tone}>
              <span className={styles.tileIcon}>
                <Icon size={24} fill={Icon === Play ? "currentColor" : "none"} />
              </span>
              <strong>{name}</strong>
              <small>{sub}</small>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Cântece: titlul în stânga, lista în dreapta. */
export function Songs() {
  return (
    <section className={`${styles.section} ${styles.split}`} aria-labelledby="cantece">
      <div className={styles.splitCopy}>
        <h2 id="cantece">Cântece</h2>
        <p>Apasă pe un cântec și îl asculți mai departe în timp ce te uiți prin site.</p>
        <Link href="/muzica" className={styles.buttonLine}>
          Toate cele {musicTracks.length} cântece
        </Link>
      </div>
      <HomeSongs />
    </section>
  );
}

/** Cântecele animate, pe un panou violet. */
export function Videos() {
  return (
    <section className={`${styles.section} ${styles.cinema}`} aria-labelledby="video">
      <Head id="video" title="Cântece animate" link="Toate videoclipurile" href="/desene" />
      <HomeVideos items={animatedSongs} />
    </section>
  );
}

/** Trei povești, fiecare pe culoarea ei. */
export function Stories() {
  const today = storyOfToday(stories);
  const list = stories.filter((story) => story.slug !== today.slug).slice(0, 3);

  return (
    <section className={styles.section} aria-labelledby="povesti">
      <Head id="povesti" title="Povești" link="Toate poveștile" href="/povesti" />
      <ul className={`${styles.row} ${styles.stories}`}>
        {list.map((story) => {
          const href = `/povesti/${story.slug}`;
          return (
            <li key={story.slug}>
              <article className={styles.storyCard} data-tone={story.tone}>
                <Link href={href} tabIndex={-1} aria-hidden className={styles.storyArt}>
                  <img src={story.image} alt="" loading="lazy" />
                </Link>
                <h3>{story.title}</h3>
                <p>{story.summary}</p>
                <div className={styles.actions}>
                  <Link href={href} className={styles.buttonInk}>
                    Citește
                  </Link>
                  <Link href={`${href}?mod=asculta`} className={styles.buttonClear}>
                    Ascultă, {listenMinutes(story)}
                  </Link>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Evenimente: următorul, mare, pe galben; apoi încă două. */
export function Events() {
  const [first, ...rest] = upcomingEvents().slice(0, 3);
  if (!first) return null;
  const [day, month] = first.dateLabel.split(" ");

  return (
    <section className={styles.section} aria-labelledby="evenimente">
      <Head id="evenimente" title="Evenimente" link="Toate evenimentele" href="/evenimente" />
      <div className={styles.events}>
        <article className={styles.eventMain}>
          <p className={styles.eventBigDate}>
            {day} <span>{month.toLowerCase()}</span>
          </p>
          <h3>{first.title}</h3>
          <p className={styles.eventSummary}>{first.summary}</p>
          <p className={styles.eventFacts}>
            {eventMeta(first)}, {first.age}
          </p>
          <div className={styles.actions}>
            <Link href={`/evenimente/${first.slug}`} className={styles.buttonInk}>
              Detalii și înscriere
            </Link>
            <span className={styles.seats}>{seatsLabel(first)}</span>
          </div>
        </article>

        <ul className={styles.eventList}>
          {rest.map((event) => {
            // „19 DEC” → zi + lună; „28–30 DEC” → „28–30” + „DEC”.
            const [d, m] = event.dateLabel.split(" ");
            return (
              <li key={event.slug}>
                <Link href={`/evenimente/${event.slug}`} className={styles.event}>
                  <span className={styles.eventDate}>
                    <strong className={d.length > 2 ? styles.eventDayLong : undefined}>{d}</strong>
                    <small>{m.toLowerCase()}</small>
                  </span>
                  <span className={styles.eventInfo}>
                    <strong>{event.title}</strong>
                    <small>
                      {eventMeta(event)}, {event.age}
                    </small>
                    <span className={styles.seats}>{seatsLabel(event)}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Patru cărți din Eldad Shop. Dacă magazinul nu răspunde, secțiunea nu apare. */
export async function Shop() {
  const products = (await getKidsProducts(8)).filter((product) => product.inStock).slice(0, 4);
  if (products.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="shop">
      <Head id="shop" title="Cărți din Eldad Shop" link="Toate cărțile" href="/shop" />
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
    </section>
  );
}

// Aceleași trei lucruri ca pe ecranul „Părinți” din aplicație.
const COMMUNITY_BENEFITS = [
  { Icon: Heart, title: "Sfaturi și resurse pentru acasă", sub: "Idei pentru a vorbi cu copilul despre credință" },
  { Icon: CalendarDays, title: "Afli primul de evenimente și tabere", sub: "Anunțuri și locuri disponibile" },
  { Icon: Users, title: "La curent cu tot ce se întâmplă", sub: "Noutăți Eldad Kids, direct pe WhatsApp" },
];

/** Comunitatea părinților de pe WhatsApp. Intrarea se face din pagina pentru părinți. */
export function Community() {
  return (
    <section className={styles.community} aria-labelledby="comunitate">
      <div className={styles.communityCopy}>
        <h2 id="comunitate">Comunitatea părinților</h2>
        <p>O comunitate WhatsApp doar pentru părinți: sfaturi, evenimente și tabere.</p>
        <Link href="/parinti" className={styles.buttonViolet}>
          Intră în comunitate
        </Link>
        <p className={styles.communityNote}>
          Nu e un grup obișnuit, ci o comunitate de anunțuri. Numărul tău de telefon nu e vizibil celorlalți părinți.
        </p>
      </div>

      <ul className={styles.benefits}>
        {COMMUNITY_BENEFITS.map(({ Icon, title, sub }) => (
          <li key={title}>
            <span className={styles.benefitIcon}>
              <Icon size={22} />
            </span>
            <span>
              <strong>{title}</strong>
              <small>{sub}</small>
            </span>
          </li>
        ))}
      </ul>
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
