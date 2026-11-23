// Evenimentele: aceleași ca pe site (src/data/events.ts din rădăcina repo-ului), generate din fișierul site-ului.
// `start` e prima zi în format ISO, ca să alegem automat evenimentele viitoare.
// Mai târziu, evenimentele vor veni dintr-un CMS.
export type EventType = "copii" | "tabere" | "muzica" | "evanghelizare";
export type EventStatus = "open" | "soon" | "full";

export type ScheduleItem = { time: string; title: string; detail: string };

export type AppEvent = {
  slug: string;
  title: string;
  type: EventType;
  typeLabel: string;
  summary: string;
  description: string;
  /** Prima zi, „AAAA-LL-ZZ”. */
  start: string;
  /** Ce scrie în blocul de dată, ex. „24 OCT” sau „27–30 DEC”. */
  dateLabel: string;
  dateLong: string;
  time: string;
  location: string;
  city: string;
  age: string;
  ageMin?: number;
  ageMax?: number;
  seatsLeft?: number;
  status: EventStatus;
  statusLabel: string;
  capacityLabel: string;
  availabilityLabel: string;
  image: number | string;
  highlights: string[];
  schedule: ScheduleItem[];
  parentNote: string;
};

export const EVENT_FILTERS: { id: "toate" | EventType; label: string }[] = [{"id":"toate","label":"Toate"},{"id":"copii","label":"Evenimente copii"},{"id":"tabere","label":"Tabere"},{"id":"muzica","label":"Muzică & concerte"},{"id":"evanghelizare","label":"Evanghelizări"}];

export const events: AppEvent[] = [
  {
    slug: "zi-de-bucurie-eldad-kids",
    title: "Zi de bucurie Eldad Kids",
    type: "copii",
    typeLabel: "Eveniment copii",
    summary: "O zi cu jocuri, muzică, povești și activități prin care cei mici descoperă credința într-un mod cald și memorabil.",
    description: "Zi de bucurie Eldad Kids este gândită ca o experiență completă pentru copii: timp petrecut împreună, activități creative, muzică, povești biblice și momente potrivite vârstei lor.",
    start: "2026-10-24",
    dateLabel: "24 OCT",
    dateLong: "24 octombrie 2026",
    time: "11:00",
    location: "Centrul Eldad",
    city: "Câmpulung Moldovenesc",
    age: "4–12 ani",
    ageMin: 4,
    ageMax: 12,
    seatsLeft: 18,
    status: "open",
    statusLabel: "Înscrieri deschise",
    capacityLabel: "80 locuri",
    availabilityLabel: "18 locuri disponibile",
    image: require("../../../public/eldad-kids/events/v1/zi-de-bucurie.svg"),
    highlights: ["Jocuri și activități de grup","Povești biblice explicate pe înțelesul copiilor","Muzică și momente interactive"],
    schedule: [{"time":"11:00","title":"Primire & jocuri","detail":"Intrare, acomodare și activități scurte de grup."},{"time":"12:00","title":"Povestea zilei","detail":"Moment biblic explicat într-un limbaj potrivit copiilor."},{"time":"13:00","title":"Muzică & activități","detail":"Cântece, jocuri și atelier creativ."}],
    parentNote: "Participarea copilului se face prin părinte sau tutore. Detaliile finale despre program și preluare vor fi comunicate înainte de eveniment.",
  },
  {
    slug: "cantam-impreuna-live",
    title: "Cântăm împreună LIVE",
    type: "muzica",
    typeLabel: "Muzică & concert",
    summary: "Un eveniment Eldad Kids construit în jurul cântecelor cunoscute, energiei de scenă și bucuriei de a cânta împreună.",
    description: "Cântăm împreună LIVE aduce muzica Eldad Kids într-un format de eveniment pentru copii și familii, cu momente live, interacțiune și un program ușor de urmărit.",
    start: "2026-11-14",
    dateLabel: "14 NOV",
    dateLong: "14 noiembrie 2026",
    time: "18:00",
    location: "Sala Bucovina",
    city: "Suceava",
    age: "5+ ani",
    ageMin: 5,
    ageMax: 17,
    status: "open",
    statusLabel: "Locuri disponibile",
    capacityLabel: "220 locuri",
    availabilityLabel: "Locuri disponibile",
    image: require("../../../public/eldad-kids/events/v1/cantam-impreuna.svg"),
    highlights: ["Cântece Eldad Kids live","Momente interactive cu cei mici","Experiență potrivită pentru familie"],
    schedule: [{"time":"17:30","title":"Acces public","detail":"Intrarea în sală și acomodarea familiilor."},{"time":"18:00","title":"Cântăm împreună","detail":"Program muzical Eldad Kids și momente interactive."},{"time":"19:15","title":"Final","detail":"Încheiere și ieșirea organizată din sală."}],
    parentNote: "Copiii participă însoțiți conform regulilor comunicate pentru locație. Informațiile despre acces vor fi afișate în pagina finală a evenimentului.",
  },
  {
    slug: "o-zi-cu-sens",
    title: "O zi cu sens",
    type: "evanghelizare",
    typeLabel: "Evanghelizare",
    summary: "O întâlnire pentru copii construită în jurul unei idei simple: fiecare copil este prețios și poate descoperi speranța într-un limbaj potrivit lui.",
    description: "O zi cu sens combină jocul, povestea, muzica și mesajul biblic într-o experiență accesibilă copiilor, fără să aglomereze programul cu elemente inutile.",
    start: "2026-11-28",
    dateLabel: "28 NOV",
    dateLong: "28 noiembrie 2026",
    time: "10:30",
    location: "Casa de Cultură",
    city: "Vatra Dornei",
    age: "6–13 ani",
    ageMin: 6,
    ageMax: 13,
    status: "open",
    statusLabel: "Înscrieri deschise",
    capacityLabel: "120 locuri",
    availabilityLabel: "Înscrieri disponibile",
    image: require("../../../public/eldad-kids/events/v1/o-zi-cu-sens.svg"),
    highlights: ["Activități pe grupe de vârstă","Mesaj biblic explicat simplu","Timp pentru joc și socializare"],
    schedule: [{"time":"10:30","title":"Bun venit","detail":"Primirea copiilor și activitate de început."},{"time":"11:00","title":"O zi cu sens","detail":"Poveste, muzică și mesaj biblic."},{"time":"12:15","title":"Activități pe grupe","detail":"Jocuri și discuții potrivite vârstei."}],
    parentNote: "Înainte de participare, părintele va avea acces la toate informațiile despre program, locație și persoanele de contact.",
  },
  {
    slug: "tabara-curaj",
    title: "Tabăra Curaj",
    type: "tabere",
    typeLabel: "Tabără",
    summary: "Patru zile de aventură, prietenie și activități construite în jurul curajului, caracterului și credinței.",
    description: "Tabăra Curaj este tratată în Eldad Kids ca un tip de eveniment, cu informații suplimentare despre cazare, masă, perioadă și capacitate.",
    start: "2026-12-27",
    dateLabel: "27–30 DEC",
    dateLong: "27–30 decembrie 2026",
    time: "4 zile",
    location: "Centrul de tabără",
    city: "Poiana Stampei",
    age: "8–14 ani",
    status: "soon",
    statusLabel: "Înscrieri în curând",
    capacityLabel: "Capacitate în pregătire",
    availabilityLabel: "Anunțăm curând",
    image: require("../../../public/eldad-kids/events/v1/tabara-curaj.svg"),
    highlights: ["Cazare și program organizat","Activități outdoor și jocuri de echipă","Momente biblice și seri tematice"],
    schedule: [{"time":"ZIUA 1","title":"Sosire & cunoaștere","detail":"Check-in, repartizare și activități de grup."},{"time":"ZIUA 2–3","title":"Aventură & echipă","detail":"Activități outdoor, ateliere și seri tematice."},{"time":"ZIUA 4","title":"Încheiere","detail":"Ultimele activități și pregătirea plecării."}],
    parentNote: "Pentru tabere vom afișa separat perioada, nopțile, masa, cazarea, lista necesară și toate condițiile de participare.",
  },
  {
    slug: "atelierul-micilor-creatori",
    title: "Atelierul Micilor Creatori",
    type: "copii",
    typeLabel: "Atelier",
    summary: "Un atelier practic în care copiii creează, colorează, construiesc și descoperă o idee biblică prin activitate.",
    description: "Atelierul Micilor Creatori este un format mai restrâns, potrivit pentru activități ghidate și interacțiune atentă cu fiecare grup de copii.",
    start: "2027-01-17",
    dateLabel: "17 IAN",
    dateLong: "17 ianuarie 2027",
    time: "12:00",
    location: "Centrul Eldad",
    city: "Câmpulung Moldovenesc",
    age: "6–12 ani",
    status: "soon",
    statusLabel: "Detalii în curând",
    capacityLabel: "24 locuri",
    availabilityLabel: "Înscrieri în curând",
    image: require("../../../public/eldad-kids/events/v1/atelier-creativ.svg"),
    highlights: ["Activități creative ghidate","Materiale pregătite pentru fiecare copil","Grupe mici și ritm potrivit vârstei"],
    schedule: [{"time":"12:00","title":"Introducere","detail":"Cunoaștere și prezentarea temei atelierului."},{"time":"12:20","title":"Atelier creativ","detail":"Lucru ghidat și activitate practică."},{"time":"13:20","title":"Încheiere","detail":"Prezentarea lucrărilor și concluzia zilei."}],
    parentNote: "Numărul de locuri va fi limitat pentru ca atelierul să rămână ușor de urmărit și bine organizat.",
  },
  {
    slug: "weekend-eldad-kids",
    title: "Weekend Eldad Kids",
    type: "tabere",
    typeLabel: "Tabără de weekend",
    summary: "Un format scurt de tabără pentru copii, cu activități de echipă, timp în natură și seri Eldad Kids.",
    description: "Weekend Eldad Kids păstrează experiența unei tabere într-un format mai scurt, potrivit pentru familiile care vor un prim contact cu acest tip de activitate.",
    start: "2027-02-20",
    dateLabel: "20–22 FEB",
    dateLong: "20–22 februarie 2027",
    time: "3 zile",
    location: "Zona Gura Humorului",
    city: "Suceava",
    age: "7–14 ani",
    status: "soon",
    statusLabel: "Calendar în pregătire",
    capacityLabel: "Capacitate în pregătire",
    availabilityLabel: "Detalii în curând",
    image: require("../../../public/eldad-kids/events/v1/weekend-eldad-kids.svg"),
    highlights: ["Program de weekend","Jocuri de echipă și activități în natură","Seri tematice Eldad Kids"],
    schedule: [{"time":"VINERI","title":"Sosire","detail":"Cazare, cunoaștere și program de seară."},{"time":"SÂMBĂTĂ","title":"Ziua principală","detail":"Activități în natură, jocuri și seară tematică."},{"time":"DUMINICĂ","title":"Încheiere","detail":"Program scurt și pregătirea plecării."}],
    parentNote: "Detaliile despre transport, cazare și program vor fi publicate înainte de deschiderea înscrierilor.",
  },
];

const todayKey = () => new Date().toISOString().slice(0, 10);

/** Evenimentele de azi încolo, în ordinea datei. */
export function upcomingEvents(): AppEvent[] {
  const key = todayKey();
  return events.filter((e) => e.start >= key).sort((a, b) => a.start.localeCompare(b.start));
}

/** Următorul eveniment (sau ultimul, dacă au trecut toate). */
export function nextEvent(): AppEvent {
  return upcomingEvents()[0] ?? events[events.length - 1];
}

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}

const WEEKDAYS = ["Dum.", "Lun.", "Mar.", "Mie.", "Joi", "Vin.", "Sâm."];
const WEEKDAYS_LONG = ["Duminică", "Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă"];

function dayOf(e: AppEvent) {
  const [y, m, d] = e.start.split("-").map(Number);
  return new Date(y, m - 1, d).getDay();
}

/** „Sâm. 11:00 · Câmpulung Moldovenesc” (ca în Figma). */
export function eventMeta(e: AppEvent) {
  return `${WEEKDAYS[dayOf(e)]} ${e.time} · ${e.city}`;
}

/** „Sâmbătă, 24 octombrie 2026 · 11:00”. */
export function eventWhen(e: AppEvent) {
  return `${WEEKDAYS_LONG[dayOf(e)]}, ${e.dateLong} · ${e.time}`;
}

/** „Sâm., 24 oct” (pentru căsuțele de fapte și bara de jos). */
export function shortWhen(e: AppEvent) {
  const [d, month] = e.dateLong.split(" ");
  return `${WEEKDAYS[dayOf(e)]}, ${d} ${month.slice(0, 3)}`;
}

/** Numărul total de locuri, dacă e cunoscut („80 locuri” → 80). */
export function capacityOf(e: AppEvent) {
  const n = parseInt(e.capacityLabel, 10);
  return Number.isFinite(n) ? n : undefined;
}

/** Badge-ul de sub titlu, ex. „Mai sunt 18 locuri”. */
export function seatsLabel(e: AppEvent) {
  if (e.status === "full" || e.seatsLeft === 0) return "Complet";
  if (e.seatsLeft) return `Mai sunt ${e.seatsLeft} locuri`;
  return e.availabilityLabel;
}
