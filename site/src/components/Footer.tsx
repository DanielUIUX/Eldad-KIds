// Subsolul site-ului: un singur bloc negru, pe toată lățimea.
// Sus e partea pentru părinți, apoi linkurile paginilor și rândul cu site-urile Eldad.
import Link from "next/link";
import styles from "./Footer.module.css";

const parentPoints = [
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

const kidsLinks = [
  { label: "Muzică", href: "/muzica" },
  { label: "Desene", href: "/desene" },
  { label: "Povești", href: "/povesti" },
  { label: "Evenimente", href: "/evenimente" },
  { label: "Shop Kids", href: "/shop" },
];

const adultLinks = [
  { label: "Pentru părinți", href: "/parinti" },
  { label: "Înscrieri", href: "/inscrieri" },
  { label: "Despre noi", href: "/despre" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <section className={styles.parents} aria-labelledby="subsol-parinti">
          <div className={styles.parentsCopy}>
            <h2 id="subsol-parinti">Pentru părinți</h2>
            <p>Eldad Kids e făcut pentru copii, dar înscrierile și deciziile rămân la părinte.</p>
            <div className={styles.actions}>
              <Link href="/parinti" className={styles.buttonWhite}>
                Pagina pentru părinți
              </Link>
              <Link href="/despre" className={styles.buttonLine}>
                Despre noi
              </Link>
            </div>
          </div>

          <ul className={styles.points}>
            {parentPoints.map((point) => (
              <li key={point.title}>
                <strong>{point.title}</strong>
                <span>{point.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo} aria-label="Eldad Kids, Acasă">
              <img src="/eldad-kids-logo.png" alt="Eldad Kids" />
            </Link>
            <p>Muzică, povești și desene prin care copiii Îl descoperă pe Dumnezeu.</p>
          </div>

          <nav className={styles.links} aria-label="Paginile site-ului">
            <ul>
              {kidsLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
            <ul>
              {adultLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 Eldad Kids, parte din Misiunea Eldad</p>
          <p className={styles.sites}>
            <a href="https://www.eldad.ro/" target="_blank" rel="noreferrer">
              eldad.ro
            </a>
            <a href="https://eldadshop.ro/" target="_blank" rel="noreferrer">
              eldadshop.ro
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
