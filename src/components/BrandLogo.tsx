import Image from "next/image";

export function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <span
      className={footer ? "brand-logo brand-logo-footer" : "brand-logo brand-logo-nav"}
      aria-label="Eldad Kids"
    >
      <Image
        src="/eldad-kids-logo.png"
        alt="Eldad Kids"
        fill
        priority={!footer}
        sizes={footer ? "170px" : "145px"}
        className="brand-logo-image"
      />
    </span>
  );
}
