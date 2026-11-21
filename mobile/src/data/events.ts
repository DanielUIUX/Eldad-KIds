// Evenimentele: aceleași ca pe site (src/data/events.ts din rădăcina repo-ului).
// `start` e data în format ISO, ca să putem alege automat următorul eveniment.
export type EventStatus = "open" | "soon" | "full";

export type AppEvent = {
  slug: string;
  title: string;
  typeLabel: string;
  /** Prima zi, „AAAA-LL-ZZ”. */
  start: string;
  /** Ce scrie în blocul de dată, ex. „24 OCT” sau „27–30 DEC”. */
  dateLabel: string;
  time: string;
  city: string;
  age: string;
  status: EventStatus;
  availabilityLabel: string;
  seatsLeft?: number;
};

export const events: AppEvent[] = [
  { slug: "zi-de-bucurie-eldad-kids", title: "Zi de bucurie Eldad Kids", typeLabel: "Eveniment copii", start: "2026-10-24", dateLabel: "24 OCT", time: "11:00", city: "Câmpulung Moldovenesc", age: "4–12 ani", status: "open", availabilityLabel: "18 locuri disponibile", seatsLeft: 18 },
  { slug: "cantam-impreuna-live", title: "Cântăm împreună LIVE", typeLabel: "Muzică & concert", start: "2026-11-14", dateLabel: "14 NOV", time: "18:00", city: "Suceava", age: "5+ ani", status: "open", availabilityLabel: "Locuri disponibile" },
  { slug: "o-zi-cu-sens", title: "O zi cu sens", typeLabel: "Evanghelizare", start: "2026-11-28", dateLabel: "28 NOV", time: "10:30", city: "Vatra Dornei", age: "6–13 ani", status: "open", availabilityLabel: "Înscrieri disponibile" },
  { slug: "tabara-curaj", title: "Tabăra Curaj", typeLabel: "Tabără", start: "2026-12-27", dateLabel: "27–30 DEC", time: "4 zile", city: "Poiana Stampei", age: "8–14 ani", status: "soon", availabilityLabel: "Anunțăm curând" },
  { slug: "atelierul-micilor-creatori", title: "Atelierul Micilor Creatori", typeLabel: "Atelier", start: "2027-01-17", dateLabel: "17 IAN", time: "12:00", city: "Câmpulung Moldovenesc", age: "6–12 ani", status: "soon", availabilityLabel: "Înscrieri în curând" },
  { slug: "weekend-eldad-kids", title: "Weekend Eldad Kids", typeLabel: "Tabără de weekend", start: "2027-02-20", dateLabel: "20–22 FEB", time: "3 zile", city: "Suceava", age: "7–14 ani", status: "soon", availabilityLabel: "Detalii în curând" },
];

/** Următorul eveniment de azi încolo (sau ultimul, dacă au trecut toate). */
export function nextEvent(today = new Date()): AppEvent {
  const key = today.toISOString().slice(0, 10);
  return events.find((e) => e.start >= key) ?? events[events.length - 1];
}

const WEEKDAYS = ["Dum.", "Lun.", "Mar.", "Mie.", "Joi", "Vin.", "Sâm."];

/** „Sâm. 11:00 · Câmpulung Moldovenesc” (ca în Figma). */
export function eventMeta(e: AppEvent) {
  const [y, m, d] = e.start.split("-").map(Number);
  const day = WEEKDAYS[new Date(y, m - 1, d).getDay()];
  return `${day} ${e.time} · ${e.city}`;
}

/** Badge-ul de sub titlu, ex. „Mai sunt 18 locuri”. */
export function seatsLabel(e: AppEvent) {
  if (e.status === "full" || e.seatsLeft === 0) return "Complet";
  if (e.seatsLeft) return `Mai sunt ${e.seatsLeft} locuri`;
  return e.availabilityLabel;
}
