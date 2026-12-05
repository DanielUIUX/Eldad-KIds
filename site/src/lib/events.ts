// Ajutoare pentru evenimente, la fel ca în aplicație (mobile/src/data/events.ts).
import { events, type EventItem } from "@/data/events";

const MONTHS = [
  "ianuarie", "februarie", "martie", "aprilie", "mai", "iunie",
  "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie",
];
const WEEKDAYS = ["Dum.", "Lun.", "Mar.", "Mie.", "Joi", "Vin.", "Sâm."];

/** „28–30 decembrie 2026” → data primei zile. */
function startOf(event: EventItem) {
  const [days, month, year] = event.dateLong.split(" ");
  return new Date(Number(year), MONTHS.indexOf(month), parseInt(days, 10));
}

/** Evenimentele de azi încolo, în ordinea datei. */
export function upcomingEvents(now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return events
    .filter((event) => startOf(event).getTime() >= today)
    .sort((a, b) => startOf(a).getTime() - startOf(b).getTime());
}

const WEEKDAYS_LONG = ["Duminică", "Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă"];

/** Ziua săptămânii în care începe evenimentul, ex. „Sâmbătă”. */
export function weekday(event: EventItem) {
  return WEEKDAYS_LONG[startOf(event).getDay()];
}

/** „ora 10:30” pentru o oră; la tabere câmpul ține durata („3 zile”) și rămâne ca atare. */
export function timeLabel(event: EventItem) {
  return /^\d{1,2}:\d{2}$/.test(event.time) ? `ora ${event.time}` : event.time;
}

/** „Sâm. 10:30 · Moșnița Veche”. */
export function eventMeta(event: EventItem) {
  return `${WEEKDAYS[startOf(event).getDay()]} ${event.time} · ${event.city}`;
}

/** Eticheta de sub titlu, ex. „Mai sunt 14 locuri”. */
export function seatsLabel(event: EventItem) {
  if (event.status === "full" || event.seatsLeft === 0) return "Complet";
  if (event.seatsLeft) return `Mai sunt ${event.seatsLeft} locuri`;
  return event.availabilityLabel;
}
