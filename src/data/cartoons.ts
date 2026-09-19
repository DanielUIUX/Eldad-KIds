export type CartoonAge = "toate" | "3–6 ani" | "4–8 ani" | "6–10 ani";

export type CartoonEpisode = {
  slug: string;
  episodeLabel: string;
  title: string;
  duration: string;
  description: string;
  lesson: string;
};

export type CartoonSeries = {
  slug: string;
  title: string;
  category: string;
  age: Exclude<CartoonAge, "toate">;
  shortDescription: string;
  description: string;
  image: string;
  badge?: string;
  featured?: boolean;
  episodes: CartoonEpisode[];
};

export const cartoonAgeFilters: Array<{
  id: CartoonAge;
  label: string;
}> = [
  { id: "toate", label: "Toate vârstele" },
  { id: "3–6 ani", label: "3–6 ani" },
  { id: "4–8 ani", label: "4–8 ani" },
  { id: "6–10 ani", label: "6–10 ani" },
];

export const cartoonSeries: CartoonSeries[] = [
  {
    slug: "aventuri-cu-sens",
    title: "Aventuri cu sens",
    category: "Aventură & caracter",
    age: "6–10 ani",
    shortDescription:
      "O serie despre alegeri, curaj, prietenie și lucrurile mici care formează caracterul.",
    description:
      "Aventuri cu sens urmărește situații ușor de recunoscut de către copii și transformă fiecare episod într-o poveste despre curaj, adevăr, prietenie și alegeri bune.",
    image: "/eldad-kids/desene/series-v1/aventuri-cu-sens.svg",
    badge: "Serie recomandată",
    featured: true,
    episodes: [
      {
        slug: "curajul-de-a-spune-adevarul",
        episodeLabel: "EP. 01",
        title: "Curajul de a spune adevărul",
        duration: "08:42",
        description:
          "O alegere dificilă devine ocazia perfectă pentru a vorbi despre sinceritate.",
        lesson: "Adevărul cere curaj, dar construiește încredere.",
      },
      {
        slug: "prietenul-care-nu-pleaca",
        episodeLabel: "EP. 02",
        title: "Prietenul care nu pleacă",
        duration: "09:10",
        description:
          "Un episod despre loialitate și despre cum rămânem lângă cineva când îi este greu.",
        lesson: "Prietenia se vede cel mai bine în momentele dificile.",
      },
      {
        slug: "ajuta-fara-sa-astepti",
        episodeLabel: "EP. 03",
        title: "Ajută fără să aștepți",
        duration: "09:04",
        description:
          "Copiii descoperă că bunătatea nu are nevoie întotdeauna de o recompensă.",
        lesson: "Facem bine pentru că este bine, nu pentru aplauze.",
      },
      {
        slug: "echipa-care-nu-renunta",
        episodeLabel: "EP. 04",
        title: "Echipa care nu renunță",
        duration: "10:02",
        description:
          "O provocare de echipă îi învață să se încurajeze și să continue împreună.",
        lesson: "Perseverența crește atunci când ne susținem unii pe alții.",
      },
    ],
  },
  {
    slug: "povesti-animate",
    title: "Povești animate",
    category: "Povești cu sens",
    age: "4–8 ani",
    shortDescription:
      "Povești calde, vizuale și ușor de urmărit, cu teme potrivite copiilor mai mici.",
    description:
      "Povești animate aduce în prim-plan emoții, încredere, recunoștință și apropierea de Dumnezeu într-un format vizual simplu și prietenos.",
    image: "/eldad-kids/desene/series-v1/povesti-animate.svg",
    badge: "Pentru cei mici",
    episodes: [
      {
        slug: "o-inima-multumitoare",
        episodeLabel: "EP. 01",
        title: "O inimă mulțumitoare",
        duration: "07:36",
        description:
          "O poveste despre lucrurile pe care le observăm atunci când învățăm să fim recunoscători.",
        lesson: "Mulțumirea schimbă felul în care privim ziua.",
      },
      {
        slug: "cand-mi-e-frica",
        episodeLabel: "EP. 02",
        title: "Când mi-e frică",
        duration: "08:18",
        description:
          "Frica este recunoscută fără rușine și transformată într-o conversație despre încredere.",
        lesson: "Putem vorbi despre frică și putem cere ajutor.",
      },
      {
        slug: "dumnezeu-este-aproape",
        episodeLabel: "EP. 03",
        title: "Dumnezeu este aproape",
        duration: "07:58",
        description:
          "Un episod liniștit despre faptul că nu suntem singuri.",
        lesson: "Dumnezeu rămâne aproape și atunci când nu Îl vedem.",
      },
      {
        slug: "darul-cel-mai-simplu",
        episodeLabel: "EP. 04",
        title: "Darul cel mai simplu",
        duration: "08:06",
        description:
          "Un gest mic devine începutul unei povești despre generozitate.",
        lesson: "Uneori, cele mai importante daruri sunt gesturile simple.",
      },
    ],
  },
  {
    slug: "eldad-kids-mini",
    title: "Eldad Kids Mini",
    category: "Episoade scurte",
    age: "3–6 ani",
    shortDescription:
      "Episoade foarte scurte, cu o singură idee, personaje prietenoase și ritm calm.",
    description:
      "Eldad Kids Mini este formatul pentru cei mai mici: povești scurte, o idee principală și un ritm simplu, fără supraîncărcare vizuală.",
    image: "/eldad-kids/desene/series-v1/eldad-kids-mini.svg",
    badge: "Mini",
    episodes: [
      {
        slug: "spun-multumesc",
        episodeLabel: "EP. 01",
        title: "Spun mulțumesc",
        duration: "04:12",
        description:
          "Un episod scurt despre recunoștință.",
        lesson: "Învățăm să spunem mulțumesc.",
      },
      {
        slug: "impart-cu-bucurie",
        episodeLabel: "EP. 02",
        title: "Împart cu bucurie",
        duration: "04:36",
        description:
          "O situație simplă despre a împărți cu ceilalți.",
        lesson: "Bucuria crește atunci când împărțim.",
      },
      {
        slug: "ascult-pana-la-capat",
        episodeLabel: "EP. 03",
        title: "Ascult până la capăt",
        duration: "04:50",
        description:
          "Un exercițiu de răbdare și atenție.",
        lesson: "Ascultarea este o formă de respect.",
      },
      {
        slug: "pot-sa-ajut",
        episodeLabel: "EP. 04",
        title: "Pot să ajut",
        duration: "04:28",
        description:
          "Cei mici descoperă câteva moduri simple prin care pot fi de ajutor.",
        lesson: "Oricine poate face un lucru bun.",
      },
    ],
  },
  {
    slug: "eroi-din-biblie",
    title: "Eroi din Biblie",
    category: "Biblia animată",
    age: "6–10 ani",
    shortDescription:
      "Povești biblice prezentate episodic, cu accent pe caracter și context ușor de înțeles.",
    description:
      "Eroi din Biblie organizează povești biblice cunoscute într-o serie coerentă pentru copii, păstrând clar mesajul și contextul fiecărui episod.",
    image: "/eldad-kids/desene/series-v1/eroi-din-biblie.svg",
    badge: "Biblia animată",
    episodes: [
      {
        slug: "david-si-goliat",
        episodeLabel: "EP. 01",
        title: "David și Goliat",
        duration: "10:18",
        description:
          "Povestea lui David spusă prin curaj, credință și încredere.",
        lesson: "Curajul nu înseamnă să nu ai teamă.",
      },
      {
        slug: "daniel-si-leii",
        episodeLabel: "EP. 02",
        title: "Daniel și leii",
        duration: "09:46",
        description:
          "Daniel rămâne credincios chiar într-un moment greu.",
        lesson: "Credincioșia se vede și când alegerea nu este ușoară.",
      },
      {
        slug: "noe-si-corabia",
        episodeLabel: "EP. 03",
        title: "Noe și corabia",
        duration: "10:04",
        description:
          "O poveste despre ascultare și încredere.",
        lesson: "Uneori alegem să ascultăm înainte să vedem rezultatul.",
      },
      {
        slug: "iosif-si-visurile",
        episodeLabel: "EP. 04",
        title: "Iosif și visurile",
        duration: "11:12",
        description:
          "O poveste despre răbdare, iertare și planul lui Dumnezeu.",
        lesson: "Iertarea poate schimba o poveste întreagă.",
      },
    ],
  },
];

export function getCartoonSeries(slug: string) {
  return cartoonSeries.find((series) => series.slug === slug);
}
