// Evenimentele: aceleași ca pe site (site/src/data/events.ts), generate din fișierul site-ului.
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
    slug: "lumina-din-iesle",
    title: "Lumina din iesle",
    type: "copii",
    typeLabel: "Atelier de Crăciun",
    summary: "Un atelier de Crăciun în care copiii descoperă povestea nașterii lui Isus prin lucru manual, colinde și o poveste spusă pe înțelesul lor.",
    description: "Lumina din iesle este o dimineață de atelier pentru copii: fiecare își face propriul mic decor de Crăciun, ascultă povestea nașterii Domnului Isus și învață un colind nou alături de echipa Eldad Kids.",
    start: "2026-12-05",
    dateLabel: "5 DEC",
    dateLong: "5 decembrie 2026",
    time: "10:30",
    location: "Centrul comunitar",
    city: "Moșnița Veche",
    age: "4–12 ani",
    ageMin: 4,
    ageMax: 12,
    seatsLeft: 14,
    status: "open",
    statusLabel: "Înscrieri deschise",
    capacityLabel: "40 locuri",
    availabilityLabel: "14 locuri disponibile",
    image: require("../../../site/public/eldad-kids/events/v1/atelier-creativ.svg"),
    highlights: ["Decor de Crăciun lucrat de mână", "Povestea nașterii lui Isus", "Un colind nou, învățat împreună"],
    schedule: [{"time": "10:30", "title": "Bun venit", "detail": "Primirea copiilor, ceai cald și cunoaștere."}, {"time": "11:00", "title": "Povestea din iesle", "detail": "Nașterea lui Isus, spusă pe înțelesul copiilor."}, {"time": "11:30", "title": "Atelier de Crăciun", "detail": "Fiecare copil își lucrează decorul și îl ia acasă."}],
    parentNote: "Copilul vine însoțit de un părinte sau tutore. Materialele pentru atelier sunt asigurate de echipa Eldad Kids.",
  },
  {
    slug: "colindam-impreuna",
    title: "Colindăm împreună",
    type: "muzica",
    typeLabel: "Seară de colinde",
    summary: "O seară de colinde și cântece Eldad Kids pentru toată familia, în care vestea Nașterii este cântată de copii, pentru copii.",
    description: "Colindăm împreună aduce colindele și cântecele Eldad Kids pe scenă, într-o seară caldă pentru familii, cu momente în care toată sala cântă împreună.",
    start: "2026-12-19",
    dateLabel: "19 DEC",
    dateLong: "19 decembrie 2026",
    time: "18:00",
    location: "Sala de evenimente, cartierul Iosefin",
    city: "Timișoara",
    age: "Toată familia",
    ageMin: 3,
    ageMax: 17,
    status: "open",
    statusLabel: "Locuri disponibile",
    capacityLabel: "200 locuri",
    availabilityLabel: "Locuri disponibile",
    image: require("../../../site/public/eldad-kids/events/v1/cantam-impreuna.svg"),
    highlights: ["Colinde și cântece Eldad Kids, live", "Momente în care cântă toată sala", "Potrivită pentru toată familia"],
    schedule: [{"time": "17:30", "title": "Primirea familiilor", "detail": "Acces în sală și acomodare."}, {"time": "18:00", "title": "Colindăm împreună", "detail": "Colinde, cântece și vestea Nașterii."}, {"time": "19:15", "title": "Final", "detail": "Binecuvântare și ieșirea organizată."}],
    parentNote: "Copiii participă însoțiți de părinți. Locurile se ocupă în ordinea sosirii, iar intrarea este liberă.",
  },
  {
    slug: "tabara-de-iarna-lumina-lumii",
    title: "Tabăra de iarnă „Lumina lumii”",
    type: "tabere",
    typeLabel: "Tabără de zi",
    summary: "Trei zile de tabără de iarnă, cu jocuri, ateliere și povești despre Isus, Lumina lumii, aproape de casă.",
    description: "Tabăra de iarnă „Lumina lumii” este o tabără de zi, pentru familiile care vor o experiență de tabără fără drumuri lungi: copiii vin dimineața și pleacă acasă seara.",
    start: "2026-12-28",
    dateLabel: "28–30 DEC",
    dateLong: "28–30 decembrie 2026",
    time: "3 zile",
    location: "Baza sportivă și sala de activități",
    city: "Giroc",
    age: "7–13 ani",
    ageMin: 7,
    ageMax: 13,
    status: "soon",
    statusLabel: "Înscrieri în curând",
    capacityLabel: "60 locuri",
    availabilityLabel: "Anunțăm curând",
    image: require("../../../site/public/eldad-kids/events/v1/tabara-curaj.svg"),
    highlights: ["Tabără de zi, aproape de Timișoara", "Jocuri de echipă și ateliere", "Povești despre Isus, Lumina lumii"],
    schedule: [{"time": "ZIUA 1", "title": "Lumina vine", "detail": "Cunoaștere, echipe și primele jocuri."}, {"time": "ZIUA 2", "title": "Lumina în noi", "detail": "Ateliere, joc mare și seară de cântece."}, {"time": "ZIUA 3", "title": "Lumina pentru alții", "detail": "Proiect de echipă și încheiere cu părinții."}],
    parentNote: "Programul este zilnic, între 9:00 și 17:00, cu masa de prânz inclusă. Detaliile complete vor fi publicate la deschiderea înscrierilor.",
  },
  {
    slug: "acasa-la-tatal",
    title: "Acasă la Tatăl",
    type: "evanghelizare",
    typeLabel: "Zi pentru copii",
    summary: "O dimineață pentru copii construită în jurul pildei fiului risipitor: Dumnezeu ne așteaptă mereu cu brațele deschise.",
    description: "Acasă la Tatăl combină povestea, teatrul de păpuși, cântecele și jocul într-o întâlnire potrivită copiilor, cu un mesaj simplu despre dragostea lui Dumnezeu.",
    start: "2027-01-16",
    dateLabel: "16 IAN",
    dateLong: "16 ianuarie 2027",
    time: "10:30",
    location: "Casa de cultură",
    city: "Dumbrăvița",
    age: "6–12 ani",
    ageMin: 6,
    ageMax: 12,
    status: "open",
    statusLabel: "Înscrieri deschise",
    capacityLabel: "120 locuri",
    availabilityLabel: "Înscrieri disponibile",
    image: require("../../../site/public/eldad-kids/events/v1/o-zi-cu-sens.svg"),
    highlights: ["Pilda fiului risipitor, cu teatru de păpuși", "Cântece Eldad Kids", "Activități pe grupe de vârstă"],
    schedule: [{"time": "10:30", "title": "Bun venit", "detail": "Primirea copiilor și jocuri de început."}, {"time": "11:00", "title": "Acasă la Tatăl", "detail": "Teatru de păpuși, poveste și cântece."}, {"time": "12:00", "title": "Pe grupe", "detail": "Discuții și activități potrivite vârstei."}],
    parentNote: "Înainte de participare, părintele primește programul complet, adresa exactă și persoana de contact.",
  },
  {
    slug: "arca-lui-noe",
    title: "Arca lui Noe",
    type: "copii",
    typeLabel: "Atelierul Micilor Creatori",
    summary: "Un atelier creativ în care copiii construiesc arca lui Noe din carton și descoperă cum Dumnezeu Își ține promisiunile.",
    description: "Arca lui Noe face parte din Atelierul Micilor Creatori: grupe mici, materiale pregătite pentru fiecare copil și o idee biblică pe care copiii o duc acasă, în mâini.",
    start: "2027-02-06",
    dateLabel: "6 FEB",
    dateLong: "6 februarie 2027",
    time: "11:00",
    location: "Centrul Eldad Kids, Fratelia",
    city: "Timișoara",
    age: "5–10 ani",
    ageMin: 5,
    ageMax: 10,
    status: "soon",
    statusLabel: "Detalii în curând",
    capacityLabel: "24 locuri",
    availabilityLabel: "Înscrieri în curând",
    image: require("../../../site/public/eldad-kids/events/v1/zi-de-bucurie.svg"),
    highlights: ["Arca construită de fiecare copil", "Povestea lui Noe și a curcubeului", "Grupe mici, ritm potrivit vârstei"],
    schedule: [{"time": "11:00", "title": "Introducere", "detail": "Cunoaștere și povestea lui Noe."}, {"time": "11:20", "title": "Construim arca", "detail": "Lucru ghidat, pas cu pas."}, {"time": "12:20", "title": "Curcubeul promisiunii", "detail": "Prezentarea lucrărilor și încheiere."}],
    parentNote: "Numărul de locuri este limitat ca fiecare copil să fie ajutat atent. Materialele sunt incluse.",
  },
  {
    slug: "prieteni-cu-isus",
    title: "Prieteni cu Isus",
    type: "tabere",
    typeLabel: "Weekend Eldad Kids",
    summary: "Un weekend de primăvară cu jocuri în natură, drumeție ușoară și seri de laudă, despre prietenia cu Isus.",
    description: "Prieteni cu Isus este un weekend scurt de tabără la marginea Timișoarei, potrivit pentru copiii care merg pentru prima dată într-o tabără Eldad Kids.",
    start: "2027-03-19",
    dateLabel: "19–21 MAR",
    dateLong: "19–21 martie 2027",
    time: "3 zile",
    location: "Zona Pădurea Verde",
    city: "Timișoara",
    age: "7–14 ani",
    ageMin: 7,
    ageMax: 14,
    status: "soon",
    statusLabel: "Calendar în pregătire",
    capacityLabel: "Capacitate în pregătire",
    availabilityLabel: "Detalii în curând",
    image: require("../../../site/public/eldad-kids/events/v1/weekend-eldad-kids.svg"),
    highlights: ["Jocuri și drumeție în pădure", "Seri de laudă și povești", "Prima tabără, într-un format scurt"],
    schedule: [{"time": "VINERI", "title": "Sosire", "detail": "Cazare, cunoaștere și seară de laudă."}, {"time": "SÂMBĂTĂ", "title": "Ziua prieteniei", "detail": "Drumeție, jocuri de echipă și foc de tabără."}, {"time": "DUMINICĂ", "title": "Încheiere", "detail": "Program scurt cu părinții și plecarea."}],
    parentNote: "Detaliile despre cazare, masă și lista de bagaje vor fi publicate înainte de deschiderea înscrierilor.",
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

/** „Sâm. 10:30 · Moșnița Veche” (ca în Figma). */
export function eventMeta(e: AppEvent) {
  return `${WEEKDAYS[dayOf(e)]} ${e.time} · ${e.city}`;
}

/** „Sâmbătă, 5 decembrie 2026 · 10:30”. */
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
