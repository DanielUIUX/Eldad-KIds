import { BookOpen, Headphones, Mic2, PlayCircle } from "lucide-react";

export const exploreItems = [
  {
    title: "Muzică",
    eyebrow: "Ascultă & cântă",
    description: "Cântece Eldad Kids, playlist-uri și melodii pentru toate momentele zilei.",
    icon: Headphones,
    href: "/muzica",
    className: "explore-card explore-cyan",
    decoration: "♪",
  },
  {
    title: "Desene",
    eyebrow: "Privește & descoperă",
    description: "Serii și episoade care transformă poveștile în aventuri vizuale.",
    icon: PlayCircle,
    href: "/desene",
    className: "explore-card explore-pink",
    decoration: "★",
  },
  {
    title: "Povești",
    eyebrow: "Citește & ascultă",
    description: "Povești biblice cu voce, ilustrație și idei pe înțelesul copiilor.",
    icon: BookOpen,
    href: "/povesti",
    className: "explore-card explore-violet",
    decoration: "✦",
  },
  {
    title: "Emisiuni",
    eyebrow: "Învață & participă",
    description: "Episoade, întrebări, jocuri și formate originale Eldad Kids.",
    icon: Mic2,
    href: "/emisiuni",
    className: "explore-card explore-yellow",
    decoration: "+",
  },
];
