"use client";

import Link from "next/link";
import {
  BookOpen,
  ChevronDown,
  Headphones,
  Mic2,
  PlayCircle,
  ShoppingBag,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { useCart } from "@/context/CartContext";

const discover = [
  {
    label: "Muzică",
    note: "Cântă cu noi",
    href: "/muzica",
    icon: Headphones,
    tone: "cyan",
  },
  {
    label: "Desene animate",
    note: "Aventuri care prind viață",
    href: "/desene",
    icon: PlayCircle,
    tone: "pink",
  },
  {
    label: "Povești",
    note: "Citește sau ascultă",
    href: "/povesti",
    icon: BookOpen,
    tone: "violet",
  },
  {
    label: "Emisiuni",
    note: "Descoperim împreună",
    href: "/emisiuni",
    icon: Mic2,
    tone: "yellow",
  },
];

export function Header() {
  const { count, openCart } = useCart();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  return (
    <header className={`site-header ${open ? "menu-is-open" : ""}`}>
      <div className="header-shell">
        <Link href="/" className="brand-link" aria-label="Eldad Kids — Acasă">
          <BrandLogo />
        </Link>

        <nav className="desktop-nav" aria-label="Navigație principală">
          <div className="nav-dropdown">
            <button className="nav-link nav-link-button" type="button">
              Descoperă <ChevronDown size={17} strokeWidth={2.5} />
            </button>

            <div className="mega-menu">
              <div className="mega-head">
                <span>Universul Eldad Kids</span>
                <small>Alege aventura de azi</small>
              </div>

              <div className="mega-grid">
                {discover.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link href={item.href} key={item.href} className="mega-item">
                      <span className={`mega-icon mega-icon-${item.tone}`}>
                        <Icon size={21} strokeWidth={2.3} />
                      </span>

                      <span className="mega-copy">
                        <strong>{item.label}</strong>
                        <small>{item.note}</small>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <Link className="nav-link" href="/evenimente">
            Evenimente
          </Link>

          <Link className="nav-link nav-shop-link" href="/shop">
            Shop Kids
          </Link>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="header-cart"
            onClick={openCart}
            aria-label={`Deschide coșul Shop Kids — ${count} ${count === 1 ? "produs" : "produse"}`}
            style={{ cursor: "pointer", font: "inherit", appearance: "none" }}
          >
            <ShoppingBag size={21} strokeWidth={2.25} />
            <span className="header-cart-count">{count}</span>
          </button>

          <Link href="/parinti" className="parents-button desktop-only">
            Pentru părinți
            <span aria-hidden>↗</span>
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
            className={`mobile-menu ${open ? "is-open" : "is-closing"}`}
            aria-hidden={!open}
          >
        <div className="mobile-menu-head mobile-menu-stagger">
          <span>Descoperă</span>
          <small>Lumea Eldad Kids</small>
        </div>

        <div className="mobile-discover">
          {discover.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                href={item.href}
                key={item.href}
                onClick={closeMenu}
                className="mobile-menu-stagger"
                style={{ "--menu-index": index + 1 } as React.CSSProperties}
                tabIndex={open ? 0 : -1}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="mobile-main-links">
          <Link
            href="/evenimente"
            onClick={closeMenu}
            className="mobile-menu-stagger"
            style={{ "--menu-index": 5 } as React.CSSProperties}
            tabIndex={open ? 0 : -1}
          >
            Evenimente
          </Link>

          <Link
            href="/shop"
            onClick={closeMenu}
            className="mobile-menu-stagger"
            style={{ "--menu-index": 6 } as React.CSSProperties}
            tabIndex={open ? 0 : -1}
          >
            Shop Kids
          </Link>
        </div>

        <Link
          className="parents-button mobile-menu-stagger"
          href="/parinti"
          onClick={closeMenu}
          style={{ "--menu-index": 7 } as React.CSSProperties}
          tabIndex={open ? 0 : -1}
        >
          Pentru părinți <span>↗</span>
        </Link>
          </div>
        </>
      )}
    </header>
  );
}
