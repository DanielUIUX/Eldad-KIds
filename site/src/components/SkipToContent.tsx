"use client";

export function SkipToContent() {
  const skip = () => {
    const main = document.querySelector("main");

    if (!(main instanceof HTMLElement)) return;

    const hadTabIndex = main.hasAttribute("tabindex");

    if (!hadTabIndex) {
      main.setAttribute("tabindex", "-1");
    }

    main.focus({ preventScroll: true });
    main.scrollIntoView({
      behavior: "auto",
      block: "start",
    });

    if (!hadTabIndex) {
      const cleanup = () => {
        main.removeAttribute("tabindex");
        main.removeEventListener("blur", cleanup);
      };

      main.addEventListener("blur", cleanup);
    }
  };

  return (
    <button type="button" className="ek-skip-link" onClick={skip}>
      Sari la conținut
    </button>
  );
}
