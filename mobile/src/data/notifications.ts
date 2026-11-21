// Notificările din aplicație (Figma: buildNotifications), făcute din conținutul real.
// Deocamdată sunt locale; când avem server, vor veni ca notificări push.
import type { Href } from "expo-router";

import { nextEvent, seatsLabel, shortWhen } from "@/data/events";
import { persistStore } from "@/utils/storage";
import { createStore } from "@/utils/store";

export type AppNotification = {
  id: string;
  kind: "event" | "video" | "shop" | "community";
  title: string;
  sub: string;
  time: string;
  /** „azi” sau „mai devreme”, pentru gruparea din listă. */
  day: "today" | "earlier";
  href: Href;
};

const ev = nextEvent();

export const notifications: AppNotification[] = [
  {
    id: `event-${ev.slug}`,
    kind: "event",
    title: ev.seatsLeft ? `${seatsLabel(ev)} la ${ev.title}` : `Înscrieri deschise: ${ev.title}`,
    sub: `${shortWhen(ev)} · ${ev.city}`,
    time: "acum 2 ore",
    day: "today",
    href: { pathname: "/eveniment/[slug]", params: { slug: ev.slug } },
  },
  {
    id: "video-0OsPfCCujFs",
    kind: "video",
    title: "Video nou: Samuel",
    sub: "Un cântec animat despre Samuel, pe înțelesul copiilor",
    time: "acum 5 ore",
    day: "today",
    href: { pathname: "/video/[id]", params: { id: "0OsPfCCujFs" } },
  },
  {
    id: "shop-heidi",
    kind: "shop",
    title: "Reducere în Shop Kids",
    sub: "Heidi – Johanna Spyri: 25 lei în loc de 30 lei",
    time: "ieri",
    day: "earlier",
    href: "/shop",
  },
  {
    id: "community",
    kind: "community",
    title: "Comunitatea părinților",
    sub: "Intră în comunitatea WhatsApp pentru anunțuri și resurse",
    time: "acum 3 zile",
    day: "earlier",
    href: "/parinti",
  },
];

/** Notificările citite (id-uri). Primele două sunt necitite la început, ca în Figma. */
export const readNotifications = createStore<string[]>(["shop-heidi", "community"]);
persistStore("readNotifications", readNotifications);

export const markRead = (id: string) => readNotifications.set((r) => (r.includes(id) ? r : [...r, id]));
export const markAllRead = () => readNotifications.set(notifications.map((n) => n.id));

/** Câte notificări necitite sunt (pentru punctul roz de pe clopoțel). */
export function useUnreadCount() {
  const read = readNotifications.useValue();
  return notifications.filter((n) => !read.includes(n.id)).length;
}
