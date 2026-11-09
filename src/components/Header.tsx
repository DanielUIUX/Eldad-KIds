"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  Headphones,
  Info,
  Mail,
  Mic2,
  PlayCircle,
  ShoppingBag,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { useCart } from "@/context/CartContext";
import styles from "./HeaderNavV2.module.css";

const mainLinks = [
  { label: "Muzică", href: "/muzica", icon: Headphones },
  { label: "Desene", href: "/desene", icon: PlayCircle },
  { label: "Povești", href: "/povesti", icon: BookOpen },
  { label: "Emisiuni", href: "/emisiuni", icon: Mic2 },
  { label: "Evenimente", href: "/evenimente", icon: CalendarDays },
  { label: "Pentru părinți", href: "/parinti", icon: Users },
];

const moreLinks = [
  { label: "Shop Kids", href: "/shop", icon: ShoppingBag },
  { label: "Despre noi", href: "/despre", icon: Info },
  { label: "Contact", href: "/contact", icon: Mail },
];

function routeIsActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMounted(true);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => setOpen(true));
    });
  };

  const closeMenu = () => {
    setOpen(false);

    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setMounted(false);
    }, 360);
  };

  const toggleMenu = () => {
    if (open) closeMenu();
    else openMenu();
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  return (
    <header className={`site-header ${open ? "menu-is-open" : ""}`}>
      <div className={`header-shell ${styles.headerShellV2}`}>
        <Link href="/" className="brand-link" aria-label="Eldad Kids — Acasă">
          <BrandLogo />
        </Link>

        <nav
          className={`desktop-nav ${styles.desktopNav}`}
          aria-label="Navigație principală"
        >
          {mainLinks.map((item) => {
            const active = routeIsActive(pathname, item.href);

            return (
              <Link
                key={item.href}
                className={`nav-link ${active ? styles.activeNav : ""}`}
                href={item.href}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="header-cart"
            onClick={openCart}
            aria-label={`Deschide coșul Shop Kids — ${count} ${
              count === 1 ? "produs" : "produse"
            }`}
            style={{
              cursor: "pointer",
              font: "inherit",
              appearance: "none",
            }}
          >
            <ShoppingBag size={21} strokeWidth={2.25} />
            <span className="header-cart-count">{count}</span>
          </button>

          <Link
            href="/inscrieri"
            className={`parents-button desktop-only ${
              routeIsActive(pathname, "/inscrieri") ? styles.parentsActive : ""
            }`}
            aria-current={
              routeIsActive(pathname, "/inscrieri") ? "page" : undefined
            }
          >
            Înscrieri
          </Link>

          <button
            className={`mobile-menu-button ${open ? "is-open" : ""}`}
            onClick={toggleMenu}
            aria-label={open ? "Închide meniul" : "Deschide meniul"}
            aria-expanded={open}
            aria-controls="eldad-kids-mobile-menu"
          >
            <span className="burger-line burger-line-top" />
            <span className="burger-line burger-line-mid" />
            <span className="burger-line burger-line-bottom" />
          </button>
        </div>
      </div>

      {mounted && (
        <>
          <button
            type="button"
            className={`mobile-menu-backdrop ${open ? "is-open" : ""}`}
            onClick={closeMenu}
            aria-label="Închide meniul"
            tabIndex={open ? 0 : -1}
          />

          <div
            id="eldad-kids-mobile-menu"
            className={`mobile-menu ${styles.mobileMenuV2} ${
              open ? "is-open" : "is-closing"
            }`}
            aria-hidden={!open}
          >
            <div className="mobile-menu-head mobile-menu-stagger">
              <span>Meniu</span>
              <small>Lumea Eldad Kids</small>
            </div>

            <div className="mobile-discover">
              {mainLinks.map((item, index) => {
                const Icon = item.icon;
                const active = routeIsActive(pathname, item.href);

                return (
                  <Link
                    href={item.href}
                    key={item.href}
                    onClick={closeMenu}
                    className={`mobile-menu-stagger ${
                      active ? styles.mobileActive : ""
                    }`}
                    style={
                      { "--menu-index": index + 1 } as React.CSSProperties
                    }
                    tabIndex={open ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <Link
              className={`parents-button mobile-menu-stagger ${
                styles.mobileParents
              } ${
                routeIsActive(pathname, "/inscrieri")
                  ? styles.parentsActive
                  : ""
              }`}
              href="/inscrieri"
              onClick={closeMenu}
              style={{ "--menu-index": 8 } as React.CSSProperties}
              tabIndex={open ? 0 : -1}
              aria-current={
                routeIsActive(pathname, "/inscrieri") ? "page" : undefined
              }
            >
              Înscrieri
            </Link>

            <div className={styles.mobileUtilityGrid}>
              {moreLinks.map((item, index) => {
                const Icon = item.icon;
                const active = routeIsActive(pathname, item.href);

                return (
                  <Link
                    href={item.href}
                    key={item.href}
                    onClick={closeMenu}
                    className={`${styles.mobileUtilityLink} mobile-menu-stagger ${
                      active ? styles.mobileActive : ""
                    }`}
                    style={
                      { "--menu-index": index + 9 } as React.CSSProperties
                    }
                    tabIndex={open ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                  >
                    <span className={styles.mobileUtilityIcon}>
                      <Icon size={19} />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
