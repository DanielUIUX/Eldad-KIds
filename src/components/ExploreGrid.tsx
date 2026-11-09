import Link from "next/link";
import { BookOpen, Headphones, Mic2, PlayCircle } from "lucide-react";
import styles from "./ExploreGrid.module.css";

const items = [
  { href: "/muzica", label: "Muzică", note: "Cântece și playlisturi", icon: Headphones, tone: "cyan" },
  { href: "/desene", label: "Desene animate", note: "Serii și episoade", icon: PlayCircle, tone: "pink" },
  { href: "/povesti", label: "Povești", note: "De citit sau de ascultat", icon: BookOpen, tone: "violet" },
  { href: "/emisiuni", label: "Emisiuni", note: "Jocuri și întrebări", icon: Mic2, tone: "yellow" },
] as const;

export function ExploreGrid() {
  return (
    <section
      id="descopera"
      className="discover-section"
      aria-label="Ce găsești la Eldad Kids"
    >
      <div className="section-shell">
        <ul className={styles.list}>
          {items.map(({ href, label, note, icon: Icon, tone }) => (
            <li key={href}>
              <Link href={href} className={styles.item}>
                <span className={`${styles.icon} ${styles[tone]}`}>
                  <Icon size={22} strokeWidth={2.3} />
                </span>
                <span className={styles.copy}>
                  <strong>{label}</strong>
                  <small>{note}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
