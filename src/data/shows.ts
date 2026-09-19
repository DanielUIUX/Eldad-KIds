export type ShowCategory =
  | "toate"
  | "biblie"
  | "muzica"
  | "aventura"
  | "familie";

export type ShowEpisode = {
  slug: string;
  title: string;
  episodeLabel: string;
  duration: string;
  description: string;
};

export type ShowItem = {
  slug: string;
  title: string;
  category: Exclude<ShowCategory, "toate">;
  categoryLabel: string;
  age: string;
  format: string;
  description: string;
  shortDescription: string;
  image: string;
  badge?: string;
  featured?: boolean;
  episodes: ShowEpisode[];
};

export const showCategories: Array<{
  id: ShowCategory;
  label: string;
}> = [
  { id: "toate", label: "Toate" },
  { id: "biblie", label: "Biblia pe înțelesul copiilor" },
  { id: "muzica", label: "Muzică" },
  { id: "aventura", label: "Aventură & joc" },
  { id: "familie", label: "Pentru familie" },
];

export const shows: ShowItem[] = [
  {
    slug: "clubul-curajului",
    title: "Clubul Curajului",
    category: "aventura",
    categoryLabel: "Aventură & joc",
    age: "6–12 ani",
    format: "15–20 min",
    description:
      "O emisiune Eldad Kids despre curaj, prietenie și alegeri bune, construită din provocări, jocuri și conversații pe înțelesul copiilor.",
    shortDescription:
      "Provocări, jocuri și lecții despre curaj și prietenie.",
    image: "/eldad-kids/emisiuni/v1/clubul-curajului.svg",
    badge: "Recomandat",
    featured: true,
    episodes: [
      {
        slug: "curajul-de-a-spune-adevarul",
        title: "Curajul de a spune adevărul",
        episodeLabel: "EP. 01",
        duration: "18 min",
        description:
          "O provocare despre sinceritate, alegeri și de ce adevărul contează.",
      },
      {
        slug: "cand-ti-e-frica",
        title: "Când îți este frică",
        episodeLabel: "EP. 02",
        duration: "17 min",
        description:
          "Cum recunoaștem frica și ce putem face atunci când apare.",
      },
      {
        slug: "echipa-care-nu-renunta",
        title: "Echipa care nu renunță",
        episodeLabel: "EP. 03",
        duration: "19 min",
        description:
          "Despre perseverență, echipă și încurajarea celor de lângă noi.",
      },
    ],
  },
  {
    slug: "biblia-pentru-mine",
    title: "Biblia pentru mine",
    category: "biblie",
    categoryLabel: "Biblia pe înțelesul copiilor",
    age: "5–11 ani",
    format: "10–15 min",
    description:
      "Povești și idei din Biblie explicate simplu, vizual și într-un ritm potrivit copiilor.",
    shortDescription:
      "Biblia explicată simplu, vizual și fără cuvinte complicate.",
    image: "/eldad-kids/emisiuni/v1/biblia-pentru-mine.svg",
    badge: "Biblie",
    episodes: [
      {
        slug: "david-si-goliat",
        title: "David și Goliat",
        episodeLabel: "EP. 01",
        duration: "12 min",
        description:
          "Ce învățăm despre curaj din povestea lui David.",
      },
      {
        slug: "daniel-in-groapa-cu-lei",
        title: "Daniel în groapa cu lei",
        episodeLabel: "EP. 02",
        duration: "13 min",
        description:
          "O poveste despre credincioșie și încredere.",
      },
      {
        slug: "isus-potoleste-furtuna",
        title: "Isus potolește furtuna",
        episodeLabel: "EP. 03",
        duration: "11 min",
        description:
          "Ce facem atunci când lucrurile din jurul nostru par greu de controlat.",
      },
    ],
  },
  {
    slug: "cantam-impreuna",
    title: "Cântăm împreună",
    category: "muzica",
    categoryLabel: "Muzică",
    age: "3–12 ani",
    format: "12–18 min",
    description:
      "Episoade muzicale cu cântece Eldad Kids, mișcare, energie și momente interactive.",
    shortDescription:
      "Cântece, mișcare și momente interactive pentru cei mici.",
    image: "/eldad-kids/emisiuni/v1/cantam-impreuna.svg",
    episodes: [
      {
        slug: "bucurie-in-fiecare-zi",
        title: "Bucurie în fiecare zi",
        episodeLabel: "EP. 01",
        duration: "14 min",
        description:
          "Cântece și mișcare într-un episod plin de energie.",
      },
      {
        slug: "multumesc-doamne",
        title: "Mulțumesc, Doamne",
        episodeLabel: "EP. 02",
        duration: "15 min",
        description:
          "Un episod despre recunoștință spus prin muzică.",
      },
      {
        slug: "impreuna",
        title: "Împreună",
        episodeLabel: "EP. 03",
        duration: "13 min",
        description:
          "Cântece despre prietenie, familie și bucuria de a fi împreună.",
      },
    ],
  },
  {
    slug: "intrebari-mari-pentru-oameni-mici",
    title: "Întrebări mari pentru oameni mici",
    category: "familie",
    categoryLabel: "Pentru familie",
    age: "7+ ani",
    format: "15 min",
    description:
      "O emisiune pentru copii și părinți despre întrebările pe care cei mici le pun cu adevărat.",
    shortDescription:
      "Răspunsuri simple la întrebările mari pe care le au copiii.",
    image: "/eldad-kids/emisiuni/v1/intrebari-mari.svg",
    episodes: [
      {
        slug: "de-ce-ne-rugam",
        title: "De ce ne rugăm?",
        episodeLabel: "EP. 01",
        duration: "16 min",
        description:
          "O conversație simplă despre rugăciune și apropierea de Dumnezeu.",
      },
      {
        slug: "de-ce-se-intampla-lucruri-grele",
        title: "De ce se întâmplă lucruri grele?",
        episodeLabel: "EP. 02",
        duration: "17 min",
        description:
          "Un subiect explicat cu grijă, potrivit pentru discuții în familie.",
      },
      {
        slug: "cum-stiu-ce-e-bine",
        title: "Cum știu ce e bine?",
        episodeLabel: "EP. 03",
        duration: "15 min",
        description:
          "Despre alegeri, conștiință și înțelepciune.",
      },
    ],
  },
  {
    slug: "misiunea-de-azi",
    title: "Misiunea de azi",
    category: "aventura",
    categoryLabel: "Aventură & joc",
    age: "8–13 ani",
    format: "20 min",
    description:
      "Fiecare episod pornește de la o misiune practică și ajunge la o lecție despre caracter și credință.",
    shortDescription:
      "O misiune nouă, o provocare și o lecție de caracter.",
    image: "/eldad-kids/emisiuni/v1/misiunea-de-azi.svg",
    episodes: [
      {
        slug: "ajuta-pe-cineva",
        title: "Ajută pe cineva",
        episodeLabel: "EP. 01",
        duration: "20 min",
        description:
          "O provocare practică despre bunătate.",
      },
      {
        slug: "fara-sa-te-plangi",
        title: "Fără să te plângi",
        episodeLabel: "EP. 02",
        duration: "18 min",
        description:
          "Ce se întâmplă când alegem o atitudine diferită.",
      },
      {
        slug: "fa-primul-pas",
        title: "Fă primul pas",
        episodeLabel: "EP. 03",
        duration: "21 min",
        description:
          "Despre inițiativă, curaj și responsabilitate.",
      },
    ],
  },
  {
    slug: "familia-mea",
    title: "Familia mea",
    category: "familie",
    categoryLabel: "Pentru familie",
    age: "5+ ani",
    format: "12–16 min",
    description:
      "Episoade scurte despre relații, emoții, respect și viața de zi cu zi în familie.",
    shortDescription:
      "Relații, emoții și viață de familie explicate cu grijă.",
    image: "/eldad-kids/emisiuni/v1/familia-mea.svg",
    episodes: [
      {
        slug: "cand-ne-certam",
        title: "Când ne certăm",
        episodeLabel: "EP. 01",
        duration: "14 min",
        description:
          "Cum reparăm o relație după un conflict.",
      },
      {
        slug: "sa-spun-multumesc",
        title: "Să spun mulțumesc",
        episodeLabel: "EP. 02",
        duration: "12 min",
        description:
          "Despre recunoștință în lucrurile mici.",
      },
      {
        slug: "cand-sunt-suparat",
        title: "Când sunt supărat",
        episodeLabel: "EP. 03",
        duration: "15 min",
        description:
          "Cum putem vorbi despre emoții fără să rănim.",
      },
    ],
  },
];

export function getShowBySlug(slug: string) {
  return shows.find((show) => show.slug === slug);
}
