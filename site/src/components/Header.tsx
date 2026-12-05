"use client";

// Antetul site-ului: bară albă, plată. Pe telefon și tabletă, linkurile stau într-un
// meniu care coboară de sub bară, pe tot ecranul.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./Header.module.css";

const mainLinks = [
  { label: "Muzică", href: "/muzica" },
  { label: "Desene", href: "/desene" },
  { label: "Povești", href: "/povesti" },
  { label: "Emisiuni", href: "/emisiuni" },
  { label: "Evenimente", href: "/evenimente" },
  { label: "Pentru părinți", href: "/parinti" },
];

const moreLinks = [
  { label: "Shop Kids", href: "/shop" },
  { label: "Despre noi", href: "/despre" },
  { label: "Contact", href: "/contact" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  // Meniul ține minte pe ce pagină a fost deschis: când se schimbă pagina, se închide singur.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const close = () => setOpenPath(null);

  // Cât e meniul deschis: Escape îl închide, iar pagina din spate nu se derulează.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link href="/" className={styles.logo} aria-label="Eldad Kids, Acasă" onClick={close}>
          <img src="/eldad-kids-logo.png" alt="Eldad Kids" />
        </Link>

        <nav className={styles.nav} aria-label="Navigație principală">
          {mainLinks.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/inscrieri" className={styles.signup}>
          Înscrieri
        </Link>

        <button
          type="button"
          className={styles.burger}
          onClick={() => setOpenPath(open ? null : pathname)}
          aria-label={open ? "Închide meniul" : "Deschide meniul"}
          aria-expanded={open}
          aria-controls="meniu"
        >
          <span />
          <span />
        </button>
      </div>

      <div id="meniu" className={styles.menu} data-open={open} inert={!open}>
        <nav className={styles.menuMain} aria-label="Meniu">
          {mainLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <nav className={styles.menuMore} aria-label="Alte pagini">
          {moreLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/inscrieri" className={styles.menuSignup} onClick={close}>
          Înscrie copilul la un eveniment
        </Link>
      </div>
    </header>
  );
}
