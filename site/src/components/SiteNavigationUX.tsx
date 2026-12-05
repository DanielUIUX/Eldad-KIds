"use client";

import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function SiteNavigationUX() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [scrollable, setScrollable] = useState(false);

  /*
    Route transitions:
    every NEW page starts from the top.

    We repeat the reset for a couple of frames because mobile browsers can
    restore an old scroll position shortly after Next.js mounts the new route.
  */
  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    let frameOne = 0;
    let frameTwo = 0;
    let timer = 0;

    const resetToTop = () => {
      // A URL with a real anchor is allowed to keep its anchor behavior.
      if (window.location.hash) return;

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "auto",
      });

      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    resetToTop();

    frameOne = window.requestAnimationFrame(() => {
      resetToTop();

      frameTwo = window.requestAnimationFrame(() => {
        resetToTop();
      });
    });

    timer = window.setTimeout(resetToTop, 90);

    return () => {
      if (frameOne) window.cancelAnimationFrame(frameOne);
      if (frameTwo) window.cancelAnimationFrame(frameTwo);
      window.clearTimeout(timer);
      window.history.scrollRestoration = previousRestoration;
    };
  }, [pathname]);

  /*
    Global UP button:
    only appears on pages that are actually long enough to need it.
  */
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;

    const sync = () => {
      raf = 0;

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

      const isLongPage = maxScroll > 520;
      const shouldShow = isLongPage && window.scrollY > 520;
      const progress =
        maxScroll > 0
          ? Math.max(0, Math.min(1, window.scrollY / maxScroll))
          : 0;

      setScrollable(isLongPage);
      setVisible(shouldShow);

      root.style.setProperty(
        "--ek-scroll-progress",
        `${(progress * 360).toFixed(1)}deg`
      );
    };

    const scheduleSync = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(sync);
      }
    };

    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    const resizeObserver = new ResizeObserver(scheduleSync);
    resizeObserver.observe(document.body);

    sync();

    return () => {
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      resizeObserver.disconnect();

      if (raf) window.cancelAnimationFrame(raf);

      root.style.removeProperty("--ek-scroll-progress");
    };
  }, [pathname]);

  const goTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  if (!scrollable) return null;

  return (
    <button
      type="button"
      className={`scroll-top-v132 site-global-up ${
        visible ? "is-visible" : ""
      }`}
      onClick={goTop}
      aria-label="Înapoi sus"
      title="Înapoi sus"
    >
      <span className="scroll-top-v132-inner">
        <ArrowUp size={20} strokeWidth={2.5} />
      </span>
      <span className="scroll-top-v132-label">Sus</span>
    </button>
  );
}
