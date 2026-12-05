// Componentele de bază ale site-ului, aceleași ca în aplicație (mobile/src/components/ui).
import Link from "next/link";
import { Music, Pause, Play } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import styles from "./ui.module.css";

export type Tone = "pink" | "cyan" | "yellow" | "violet";

const toneClass: Record<Tone, string> = {
  pink: styles.tonePink,
  cyan: styles.toneCyan,
  yellow: styles.toneYellow,
  violet: styles.toneViolet,
};

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

type ButtonLook = {
  /** primary = roz plin, secondary = alb cu contur, dark = negru. */
  variant?: "primary" | "secondary" | "dark";
  /** Pe toată lățimea. */
  block?: boolean;
  icon?: ReactNode;
};

function buttonClass({ variant = "primary", block }: ButtonLook, extra?: string) {
  return cx(styles.button, styles[variant], block && styles.block, extra);
}

/** Butonul de 52 px din aplicație. */
export function Button({
  variant,
  block,
  icon,
  className,
  children,
  ...rest
}: ButtonLook & ComponentProps<"button">) {
  return (
    <button type="button" className={buttonClass({ variant, block }, className)} {...rest}>
      {icon}
      {children}
    </button>
  );
}

/** Același buton, ca link (către altă pagină). */
export function ButtonLink({
  variant,
  block,
  icon,
  className,
  children,
  ...rest
}: ButtonLook & ComponentProps<typeof Link>) {
  return (
    <Link className={buttonClass({ variant, block }, className)} {...rest}>
      {icon}
      {children}
    </Link>
  );
}

/** Chip de filtru: activ = negru cu text alb. */
export function Chip({
  active,
  className,
  ...rest
}: { active?: boolean } & ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cx(styles.chip, active && styles.chipActive, className)}
      {...rest}
    />
  );
}

/** Coperta unui conținut: poza reală sau blocul colorat al tonului, cu iconiță. */
export function ToneCover({
  tone = "pink",
  src,
  icon,
  className,
}: {
  tone?: Tone;
  src?: string;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <span className={cx(styles.cover, toneClass[tone], className)} aria-hidden>
      {src ? <img src={src} alt="" loading="lazy" /> : (icon ?? <Music size={24} />)}
    </span>
  );
}

/** Rândul de cântec din aplicație: 68 px, copertă 52, buton play roz de 40. */
export function SongRow({
  title,
  details,
  tone,
  cover,
  current,
  playing,
  currentLabel,
  onClick,
}: {
  title: string;
  /** Rândul mic de sub titlu, ex. „Eldad Kids · 2:52”. */
  details: string;
  tone?: Tone;
  cover?: string;
  /** Cântecul încărcat în player: rândul primește fundal roz pal. */
  current?: boolean;
  /** Se aude acum: butonul arată pauză. */
  playing?: boolean;
  /** Textul de sub titlu pentru rândul curent (implicit „Se redă” / „Pe pauză”). */
  currentLabel?: string;
  onClick?: () => void;
}) {
  const showPause = current && playing;
  return (
    <button
      type="button"
      className={cx(styles.songRow, current && styles.songRowCurrent)}
      onClick={onClick}
      aria-current={current ? "true" : undefined}
      aria-label={showPause ? `Pauză ${title}` : `Redă ${title}`}
    >
      <ToneCover tone={tone} src={cover} className={styles.songCover} />
      <span className={styles.songText}>
        <span className={styles.songTitle}>{title}</span>
        <span className={styles.songDetails}>
          {current ? (currentLabel ?? (playing ? "Se redă" : "Pe pauză")) : details}
        </span>
      </span>
      <span className={styles.songPlay} aria-hidden>
        {showPause ? (
          <Pause size={18} fill="currentColor" />
        ) : (
          <Play size={18} fill="currentColor" className={styles.playNudge} />
        )}
      </span>
    </button>
  );
}

/** Lista de rânduri de cântec, cu 6 px între ele. */
export function SongList({
  children,
  label,
  className,
  wide,
}: {
  children: ReactNode;
  label: string;
  className?: string;
  /** Pe ecranele late: două coloane. */
  wide?: boolean;
}) {
  return (
    <ul className={cx(styles.songList, wide && styles.songListWide, className)} aria-label={label}>
      {children}
    </ul>
  );
}
