// Subsolul site-ului: alb, plat, ca antetul. Logo și o propoziție, linkurile paginilor,
// apoi un rând cu anul și celelalte site-uri Eldad.
import Link from "next/link";
import styles from "./Footer.module.css";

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
