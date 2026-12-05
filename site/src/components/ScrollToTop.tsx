"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;

    const sync = () => {
      raf = 0;
      setVisible(window.scrollY > 620);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(sync);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    sync();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const goTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      className={`scroll-top-v132 ${visible ? "is-visible" : ""}`}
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
