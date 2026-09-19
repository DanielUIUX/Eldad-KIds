"use client";

import { useEffect } from "react";

type Cleanup = () => void;

export function HomeMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    root.classList.add("ek-motion-ready");

    if (reduceMotion) {
      root.classList.add("ek-reduce-motion");
      document
        .querySelectorAll<HTMLElement>(
          ".motion-reveal, [data-motion-auto]"
        )
        .forEach((element) => element.classList.add("is-visible"));

      return () => {
        root.classList.remove("ek-motion-ready", "ek-reduce-motion");
      };
    }

    const cleanups: Cleanup[] = [];

    const revealGroups: {
      selector: string;
      type: "up" | "scale" | "left" | "right" | "pop";
      stagger?: number;
    }[] = [
      {
        selector:
          ".discover-intro-copy, .video-heading-aside, .music-v124-heading-aside, .story-v125-heading-aside, .events-v13-heading-aside, .shop-v13-heading-aside, .parents-v129-lead",
        type: "up",
      },
      {
        selector:
          ".discover-card, .episode-card, .music-v124-track, .story-v125-card, .events-v13-mini-card, .parents-v129-info",
        type: "up",
        stagger: 85,
      },
      {
        selector:
          ".video-feature-card, .music-v124-feature, .story-v125-feature, .events-v13-feature, .shop-v13-feature, .parents-v129-visual",
        type: "scale",
      },
      {
        selector:
          ".music-v124-library, .events-v13-upcoming, .shop-v13-shelf, .shop-v13-bridge, .parents-v129-grid",
        type: "up",
      },
      {
        selector:
          ".video-heading-link, .music-v124-heading-link, .story-v125-heading-link, .events-v13-heading-link, .shop-v13-heading-link, .parents-v129-primary, .parents-v129-secondary, .footer-v13-cta-link",
        type: "pop",
      },
    ];

    const revealElements: HTMLElement[] = [];

    revealGroups.forEach((group) => {
      const elements = Array.from(
        document.querySelectorAll<HTMLElement>(group.selector)
      );

      elements.forEach((element, index) => {
        element.classList.add("motion-reveal", `motion-${group.type}`);
        if (group.stagger) {
          const localIndex = index % 4;
          element.style.setProperty(
            "--motion-delay",
            `${localIndex * group.stagger}ms`
          );
        }
        revealElements.push(element);
      });
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -11% 0px",
        threshold: 0.12,
      }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
    cleanups.push(() => revealObserver.disconnect());

    // Titles must NEVER depend on JS to remain visible.
    // They are fully visible by default; the observer only triggers an entrance animation.
    const safeTitles = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".discover-intro h2, .video-showcase-heading h2, .music-v124-heading h2, .story-v125-heading h2, .events-v13-heading h2, .shop-v13-heading h2, .parents-v129-copy h2, .footer-v13-cta h2"
      )
    );

    const safeKickers = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".section-kicker, .events-v13-label, .shop-v13-pill, .parents-v129-kicker"
      )
    );

    safeTitles.forEach((element) => element.classList.add("motion-title-safe"));
    safeKickers.forEach((element) => element.classList.add("motion-kicker-safe"));

    const safeTextObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const element = entry.target as HTMLElement;
          element.classList.add("is-text-animated");
          safeTextObserver.unobserve(element);
        });
      },
      {
        rootMargin: "0px 0px -7% 0px",
        threshold: 0.08,
      }
    );

    [...safeTitles, ...safeKickers].forEach((element) =>
      safeTextObserver.observe(element)
    );
    cleanups.push(() => safeTextObserver.disconnect());

    const animatedSections = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".discover-section, .video-showcase, .music-v124-section, .story-v125-section, .events-v13-section, .shop-v13-section, .parents-v129-section"
      )
    );

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const section = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            section.classList.add("motion-section-active");
          }
        });
      },
      {
        rootMargin: "-8% 0px -12% 0px",
        threshold: 0.15,
      }
    );

    animatedSections.forEach((section) => sectionObserver.observe(section));
    cleanups.push(() => sectionObserver.disconnect());

    // Header shrink + intelligent floating-player compact mode.
    const header = document.querySelector<HTMLElement>(".site-header");
    const player = document.querySelector<HTMLElement>(".floating-player");
    let lastScrollY = window.scrollY;
    let scrollRaf = 0;

    const syncScrollUI = () => {
      scrollRaf = 0;
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.max(0, Math.min(1, y / maxScroll));

      root.style.setProperty(
        "--ek-scroll-progress",
        `${(progress * 360).toFixed(1)}deg`
      );

      header?.classList.toggle("is-scrolled", y > 56);

      if (player && window.innerWidth <= 760) {
        const goingDown = y > lastScrollY + 3;
        const goingUp = y < lastScrollY - 3;

        if (y > 180 && goingDown) {
          player.classList.add("is-compact");
        } else if (goingUp || y < 120) {
          player.classList.remove("is-compact");
        }
      } else {
        player?.classList.remove("is-compact");
      }

      lastScrollY = y;
    };

    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(syncScrollUI);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    syncScrollUI();

    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      root.style.removeProperty("--ek-scroll-progress");
    });

    // Soft parallax for the large illustrated media areas.
    const parallaxItems = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".hero-photo-stage, .video-scene, .music-v124-artwork, .story-v125-book, .events-v13-visual, .shop-v13-feature-art, .parents-v129-visual"
      )
    );

    let parallaxRaf = 0;

    const syncParallax = () => {
      parallaxRaf = 0;
      const viewportCenter = window.innerHeight / 2;

      parallaxItems.forEach((element) => {
        const rect = element.getBoundingClientRect();

        if (rect.bottom < -120 || rect.top > window.innerHeight + 120) {
          return;
        }

        const center = rect.top + rect.height / 2;
        const normalized = (center - viewportCenter) / window.innerHeight;
        const offset = Math.max(-10, Math.min(10, normalized * -16));

        element.style.setProperty("--ek-parallax-y", `${offset.toFixed(2)}px`);
      });
    };

    const onParallax = () => {
      if (!parallaxRaf) {
        parallaxRaf = window.requestAnimationFrame(syncParallax);
      }
    };

    window.addEventListener("scroll", onParallax, { passive: true });
    window.addEventListener("resize", onParallax, { passive: true });
    syncParallax();

    cleanups.push(() => {
      window.removeEventListener("scroll", onParallax);
      window.removeEventListener("resize", onParallax);
      if (parallaxRaf) window.cancelAnimationFrame(parallaxRaf);
    });

    // Mobile directional-gesture guard for the two sliders that were
    // still catching diagonal/vertical swipes on Android.
    // Povești and Shop are intentionally left on native behavior because
    // they already feel correct in testing.
    const guardedSliderSelector =
      ".episode-grid, .events-v13-mini-grid, .events-v13-filter-row";
    const guardedSliders = Array.from(
      document.querySelectorAll<HTMLElement>(guardedSliderSelector)
    );

    guardedSliders.forEach((slider) => {
      let startX = 0;
      let startY = 0;
      let startScrollLeft = 0;
      let axis: "x" | "y" | null = null;
      let movedX = 0;

      const getTouch = (event: TouchEvent) =>
        event.touches[0] ?? event.changedTouches[0];

      const onTouchStart = (event: TouchEvent) => {
        if (window.innerWidth > 760) return;

        const touch = getTouch(event);
        if (!touch) return;

        startX = touch.clientX;
        startY = touch.clientY;
        startScrollLeft = slider.scrollLeft;
        axis = null;
        movedX = 0;
      };

      const onTouchMove = (event: TouchEvent) => {
        if (window.innerWidth > 760) return;

        const touch = getTouch(event);
        if (!touch) return;

        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;
        movedX = dx;

        if (!axis) {
          const absX = Math.abs(dx);
          const absY = Math.abs(dy);

          if (Math.max(absX, absY) < 8) return;

          // Require a clearly horizontal gesture before we take control.
          // Anything ambiguous remains vertical page scroll.
          axis = absX > absY * 1.28 ? "x" : "y";
        }

        if (axis !== "x") return;

        if (event.cancelable) {
          event.preventDefault();
        }

        slider.scrollLeft = startScrollLeft - dx;
      };

      const onTouchEnd = () => {
        if (window.innerWidth > 760 || axis !== "x") {
          axis = null;
          return;
        }

        // Gentle snap only after an intentional horizontal gesture.
        // It never fires during vertical scrolling.
        const cards = Array.from(
          slider.querySelectorAll<HTMLElement>(
            ".episode-card, .events-v13-mini-card, .events-v13-filter-row > span"
          )
        );

        if (cards.length && Math.abs(movedX) > 18) {
          const current = slider.scrollLeft;
          let closest = cards[0];
          let distance = Math.abs(cards[0].offsetLeft - current);

          cards.forEach((card) => {
            const nextDistance = Math.abs(card.offsetLeft - current);
            if (nextDistance < distance) {
              closest = card;
              distance = nextDistance;
            }
          });

          slider.scrollTo({
            left: Math.max(0, closest.offsetLeft),
            behavior: "smooth",
          });
        }

        axis = null;
      };

      slider.addEventListener("touchstart", onTouchStart, { passive: true });
      slider.addEventListener("touchmove", onTouchMove, { passive: false });
      slider.addEventListener("touchend", onTouchEnd, { passive: true });
      slider.addEventListener("touchcancel", onTouchEnd, { passive: true });

      cleanups.push(() => {
        slider.removeEventListener("touchstart", onTouchStart);
        slider.removeEventListener("touchmove", onTouchMove);
        slider.removeEventListener("touchend", onTouchEnd);
        slider.removeEventListener("touchcancel", onTouchEnd);
      });
    });

    // Shop mobile intentionally stays visually stable:
    // the partial next card communicates swipe without scale/opacity animation.

    // Subtle desktop tilt on selected cards.
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (canHover) {
      const tiltCards = Array.from(
        document.querySelectorAll<HTMLElement>(
          ".discover-card, .episode-card, .events-v13-mini-card"
        )
      );

      tiltCards.forEach((card) => {
        card.classList.add("motion-tilt");

        const onPointerMove = (event: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;

          card.style.setProperty("--tilt-y", `${(x * 4).toFixed(2)}deg`);
          card.style.setProperty("--tilt-x", `${(-y * 4).toFixed(2)}deg`);
        };

        const resetTilt = () => {
          card.style.setProperty("--tilt-y", "0deg");
          card.style.setProperty("--tilt-x", "0deg");
        };

        card.addEventListener("pointermove", onPointerMove);
        card.addEventListener("pointerleave", resetTilt);

        cleanups.push(() => {
          card.removeEventListener("pointermove", onPointerMove);
          card.removeEventListener("pointerleave", resetTilt);
        });
      });
    }

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      root.classList.remove("ek-motion-ready");
    };
  }, []);

  return null;
}
