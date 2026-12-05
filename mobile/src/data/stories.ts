// Poveștile biblice: aceleași ca pe site (site/src/data/stories.ts),
// generate din fișierul site-ului. Ilustrațiile sunt în site/public/eldad-kids/povesti/ilustratii (pictate, pătrate, 1024 px);
// poveștile care nu au încă una folosesc coperta desenată din site/public/eldad-kids/povesti/coperti.
// Mai târziu, poveștile vor veni dintr-un CMS.
import type { Tone } from "@/theme";

/**
 * Înregistrarea unei povești, din CMS: voce generată AI sau un om care citește.
 * Fără ea, povestea e citită de vocea telefonului.
 */
export type StoryAudio = {
  /** Cheia vocii („celine”, „leo”), ca alegerea copilului să rămână aceeași la toate poveștile. */
  id: string;
  /** Numele povestitorului, arătat în alegerea vocii. */
  name: string;
  /** Fișierul audio (adresă URL din CMS). */
  src: number | string;
  voice: "ai" | "human";
  /** Cât durează înregistrarea, în secunde (pentru „Ascultă · 2 min”). */
  seconds?: number;
  /** Numele celui care citește, pentru vocile reale („Citită de …”). */
  narrator?: string;
  /** Secunda la care începe fiecare propoziție, pentru textul evidențiat. Opțional. */
  sentenceStarts?: number[];
};

export type Story = {
  slug: string;
  title: string;
  category: string;
  duration: string;
  age: string;
  tone: Tone;
  /** Ilustrația: `require(...)` acum, o adresă URL când vom avea CMS. */
  image: number | string;
  /** Ce parte din ilustrație rămâne pe prima pagină a cărții (4:3): sus (implicit) sau mijlocul. */
  imageFocus?: "top" | "center";
  bibleReference: string;
  summary: string;
  moral: string;
  paragraphs: string[];
  discussionQuestions: string[];
  /** Înregistrările poveștii, câte una pentru fiecare povestitor; copilul alege vocea în „Ascultă”. */
  voices?: StoryAudio[];
};

export const stories: Story[] = [
  {
    slug: "david-si-goliat",
    title: "David și uriașul Goliat",
    category: "Curaj",
    duration: "7–8 min",
    age: "6–10 ani",
    tone: "violet",
    image: require("../../../site/public/eldad-kids/povesti/ilustratii/david-si-goliat.jpg"),
    // Voci AI (Higgsfield, motorul ElevenLabs): Celine și Leo. `sentenceStarts` = secunda la care începe
    // fiecare propoziție, găsită din pauzele vocii (tools/align-voice.py), ca textul evidențiat să meargă odată cu ea.
    voices: [
      {
        id: "celine",
        name: "Celine",
        src: require("../../../site/public/eldad-kids/povesti/audio/david-si-goliat.m4a"),
        voice: "ai",
        seconds: 129,
        sentenceStarts: [
          0.06, 6.13, 12.19, 19.97, 30.63, 37.15, 43.67, 45.55, 50.83, 60.39, 68.15, 75.07, 81.31, 90.39, 93.35, 101.37,
          106.79, 111.85, 122.31,
        ],
      },
      {
        id: "leo",
        name: "Leo",
        src: require("../../../site/public/eldad-kids/povesti/audio/david-si-goliat-leo.m4a"),
        voice: "ai",
        seconds: 96,
        sentenceStarts: [
          0.12, 5.53, 10.19, 16.09, 23.97, 28.65, 33.49, 35.13, 38.69, 45.95, 52.15, 57.21, 61.43, 68.27, 70.17, 75.67,
          79.37, 83.03, 90.45,
        ],
      },
    ],
    bibleReference: "1 Samuel 17",
    summary:
      "David era doar un tânăr păstor, dar a ales să se încreadă în Dumnezeu atunci când toți ceilalți se temeau de Goliat.",
    moral:
      "Curajul adevărat nu vine din cât de puternici suntem noi, ci din încrederea că Dumnezeu este mai mare decât lucrurile care ne sperie.",
    paragraphs: [
      "Cu mult timp în urmă, poporul Israel era pregătit de luptă împotriva filistenilor. Cele două armate stăteau pe dealuri opuse, iar între ele era o vale. În fiecare zi, din tabăra filistenilor ieșea un războinic uriaș pe nume Goliat.",
      "Goliat era foarte înalt, purta o armură grea și îi provoca pe israeliți să trimită un singur om care să lupte cu el. Când îl auzeau, soldații se temeau și nimeni nu voia să înainteze.",
      "Într-o zi, David a venit în tabără ca să le aducă mâncare fraților săi mai mari. David nu era soldat. Era un tânăr păstor care avea grijă de oile tatălui său. Când l-a auzit pe Goliat batjocorind poporul lui Dumnezeu, David s-a întrebat de ce toți se temeau atât de tare.",
      "David și-a amintit cum Dumnezeu îl ajutase să-și apere turma atunci când veniseră animale sălbatice. El știa că nu era cel mai puternic dintre oameni, dar avea încredere în Dumnezeu.",
      "Regele Saul i-a oferit armura lui, însă era prea grea pentru David. Așa că David a mers spre vale cu ceea ce știa să folosească: praștia lui și câteva pietre netede.",
      "Goliat a râs când l-a văzut. Dar David i-a spus că nu vine bazându-se pe sabie sau suliță, ci în Numele Domnului. A pus o piatră în praștie, a rotit-o și a aruncat-o. Piatra l-a lovit pe Goliat, iar uriașul a căzut.",
      "În acea zi, toți au văzut că Dumnezeu poate lucra și prin cineva pe care ceilalți îl consideră prea mic sau prea slab. David nu a câștigat pentru că era cel mai mare, ci pentru că a ales să se încreadă în Dumnezeu.",
    ],
    discussionQuestions: [
      "De ce se temeau soldații de Goliat?",
      "În ce și-a pus David încrederea?",
      "Ce lucru pare foarte mare sau greu pentru tine și ai putea să-I ceri lui Dumnezeu curaj?",
    ],
  },
  {
    slug: "daniel-in-groapa-cu-lei",
    title: "Daniel în groapa cu lei",
    category: "Credincioșie",
    duration: "7 min",
    age: "6–10 ani",
    tone: "yellow",
    image: require("../../../site/public/eldad-kids/povesti/ilustratii/daniel-in-groapa-cu-lei.jpg"),
    // Leii sunt în partea de jos a imaginii: pe prima pagină păstrăm mijlocul, nu partea de sus.
    imageFocus: "center",
    voices: [
      {
        id: "celine",
        name: "Celine",
        src: require("../../../site/public/eldad-kids/povesti/audio/daniel-in-groapa-cu-lei.m4a"),
        voice: "ai",
        seconds: 98,
        sentenceStarts: [
          0.06, 2.81, 11.07, 14.01, 19.87, 26.11, 35.95, 41.09, 48.91, 54.51, 58.33, 62.67, 69.21, 75.27, 81.47, 84.23,
          89.65,
        ],
      },
      {
        id: "leo",
        name: "Leo",
        src: require("../../../site/public/eldad-kids/povesti/audio/daniel-in-groapa-cu-lei-leo.m4a"),
        voice: "ai",
        seconds: 72,
        sentenceStarts: [
          0.06, 2.49, 9.09, 11.15, 15.43, 20.09, 27.33, 31.23, 37.11, 41.11, 43.43, 47.07, 51.87, 56.47, 60.97, 62.61,
          66.47,
        ],
      },
    ],
    bibleReference: "Daniel 6",
    summary: "Daniel a continuat să se roage lui Dumnezeu chiar atunci când o lege nedreaptă încerca să-l oprească.",
    moral: "Putem rămâne credincioși lui Dumnezeu chiar și atunci când este greu, iar El rămâne cu noi în încercări.",
    paragraphs: [
      "Daniel era un om cinstit și înțelept. Regele Darius îl aprecia atât de mult încât se gândea să-i dea o responsabilitate foarte mare în împărăție.",
      "Unii oameni au devenit geloși. Au încercat să găsească ceva rău în viața lui Daniel, dar nu au găsit. Știau însă că Daniel Îl iubea pe Dumnezeu și se ruga în fiecare zi.",
      "Ei l-au convins pe rege să dea o lege: timp de treizeci de zile, nimeni nu avea voie să se roage altcuiva decât regelui. Cine nu asculta urma să fie aruncat într-o groapă cu lei.",
      "Când Daniel a aflat despre lege, nu a început să se laude și nici nu a încercat să provoace pe cineva. A mers acasă și s-a rugat lui Dumnezeu așa cum făcea de obicei.",
      "Oamenii l-au văzut și l-au acuzat. Regele Darius și-a dat seama prea târziu că fusese păcălit. Pentru că legea nu mai putea fi schimbată, Daniel a fost aruncat în groapa cu lei.",
      "În dimineața următoare, regele a alergat la groapă și l-a strigat pe Daniel. Daniel i-a răspuns că Dumnezeu trimisese un înger și închisese gura leilor. Daniel era în viață.",
      "Regele s-a bucurat și a poruncit să fie scos Daniel din groapă. Credincioșia lui Daniel le-a arătat tuturor că Dumnezeul căruia se ruga era viu și puternic.",
    ],
    discussionQuestions: [
      "De ce au fost ceilalți conducători geloși pe Daniel?",
      "Ce a ales Daniel să facă după ce a aflat despre lege?",
      "Cum putem rămâne credincioși lui Dumnezeu când ceilalți fac alte alegeri?",
    ],
  },
  {
    slug: "isus-potoleste-furtuna",
    title: "Isus potolește furtuna",
    category: "Încredere",
    duration: "5–6 min",
    age: "4–8 ani",
    tone: "cyan",
    image: require("../../../site/public/eldad-kids/povesti/ilustratii/isus-potoleste-furtuna.jpg"),
    voices: [
      {
        id: "celine",
        name: "Celine",
        src: require("../../../site/public/eldad-kids/povesti/audio/isus-potoleste-furtuna.m4a"),
        voice: "ai",
        seconds: 88,
        sentenceStarts: [
          0.12, 8.39, 12.45, 15.85, 20.57, 25.83, 31.71, 37.79, 42.59, 48.41, 54.51, 56.93, 64.63, 68.45, 73.21, 82.69,
        ],
      },
      {
        id: "leo",
        name: "Leo",
        src: require("../../../site/public/eldad-kids/povesti/audio/isus-potoleste-furtuna-leo.m4a"),
        voice: "ai",
        seconds: 62,
        sentenceStarts: [
          0.08, 7.29, 10.15, 12.43, 15.79, 19.83, 24.39, 27.99, 31.83, 35.59, 40.19, 41.61, 46.69, 49.15, 51.85, 58.49,
        ],
      },
    ],
    bibleReference: "Marcu 4:35–41",
    summary:
      "Ucenicii s-au speriat când o furtună puternică a lovit barca, dar au descoperit că Isus era cu ei chiar în mijlocul fricii.",
    moral: "Când ne este teamă, putem veni la Isus. Prezența Lui ne amintește că nu suntem singuri.",
    paragraphs: [
      "Într-o seară, după ce vorbise multor oameni, Isus le-a spus ucenicilor să treacă împreună pe cealaltă parte a lacului. S-au urcat într-o barcă și au pornit la drum.",
      "La început apa era liniștită. Dar după un timp s-a ridicat un vânt foarte puternic. Valurile loveau barca, iar apa începea să intre înăuntru.",
      "Ucenicii erau obișnuiți cu bărcile, iar unii dintre ei fuseseră pescari. Totuși, furtuna era atât de puternică încât s-au speriat. În tot acest timp, Isus dormea în partea din spate a bărcii.",
      "Ei L-au trezit și I-au spus că le este teamă că se vor scufunda. Isus S-a ridicat, a vorbit vântului și mării, iar furtuna s-a oprit. Apa s-a liniștit.",
      "Apoi Isus i-a întrebat de ce s-au temut și de ce le-a fost atât de greu să aibă încredere. Ucenicii se uitau unii la alții uimiți. Chiar și vântul și marea ascultau de El.",
      "Ucenicii au învățat în acea noapte că faptul că Isus era cu ei nu însemna că nu va exista niciodată o furtună. Însemna că, și în mijlocul furtunii, nu erau singuri.",
    ],
    discussionQuestions: [
      "De ce s-au speriat ucenicii?",
      "Ce a făcut Isus când L-au chemat?",
      "Ce poți face atunci când ceva te sperie?",
    ],
  },
  {
    slug: "samuel-aude-glasul-lui-dumnezeu",
    title: "Samuel Îl ascultă pe Dumnezeu",
    category: "Ascultare",
    duration: "5–6 min",
    age: "4–8 ani",
    tone: "pink",
    image: require("../../../site/public/eldad-kids/povesti/ilustratii/samuel-aude-glasul-lui-dumnezeu.jpg"),
    // Pe prima pagină păstrăm mijlocul imaginii: Samuel întreg, cu lampa lângă el.
    imageFocus: "center",
    voices: [
      {
        id: "celine",
        name: "Celine",
        src: require("../../../site/public/eldad-kids/povesti/audio/samuel-aude-glasul-lui-dumnezeu.m4a"),
        voice: "ai",
        seconds: 84,
        sentenceStarts: [
          0.1, 6.41, 12.91, 16.61, 17.83, 20.01, 25.95, 31.15, 34.81, 41.35, 51.95, 56.21, 58.53, 59.77, 65.99, 71.33,
          77.79,
        ],
      },
      {
        id: "leo",
        name: "Leo",
        src: require("../../../site/public/eldad-kids/povesti/audio/samuel-aude-glasul-lui-dumnezeu-leo.m4a"),
        voice: "ai",
        seconds: 65,
        sentenceStarts: [
          0, 6.19, 11.65, 14.97, 15.99, 17.87, 22.47, 26.25, 29.05, 35.07, 41.09, 43.83, 45.89, 46.79, 51.47, 55.41,
          59.89,
        ],
      },
    ],
    bibleReference: "1 Samuel 3:1–10",
    summary:
      "Samuel era încă un copil atunci când Dumnezeu l-a chemat, iar el a învățat să răspundă cu o inimă gata să asculte.",
    moral: "Dumnezeu poate lucra și prin copii. O inimă care ascultă este pregătită să învețe și să răspundă.",
    paragraphs: [
      "Samuel era încă un copil și slujea la Casa Domnului împreună cu preotul Eli. Într-o noapte, după ce se culcase, Samuel a auzit pe cineva chemându-l pe nume.",
      "Samuel s-a ridicat repede și a alergat la Eli. «M-ai chemat?» l-a întrebat el. Eli i-a răspuns că nu îl chemase și i-a spus să se întoarcă la culcare.",
      "Samuel a auzit din nou glasul și a mers iar la Eli. Același lucru s-a întâmplat de mai multe ori. Atunci Eli a înțeles că Dumnezeu era Cel care îl chema pe Samuel.",
      "Eli i-a spus: «Dacă mai auzi glasul, răspunde: Vorbește, Doamne, căci robul Tău ascultă.» Samuel s-a întors la locul lui și a așteptat.",
      "Dumnezeu l-a chemat din nou: «Samuel! Samuel!» Iar copilul a răspuns așa cum îl învățase Eli. Samuel era gata să asculte ceea ce Dumnezeu avea să-i spună.",
      "De atunci, Samuel a continuat să crească și să-L slujească pe Dumnezeu. Faptul că era copil nu însemna că era prea mic pentru ca Dumnezeu să lucreze în viața lui.",
    ],
    discussionQuestions: [
      "De ce mergea Samuel la Eli când auzea glasul?",
      "Ce răspuns l-a învățat Eli să dea?",
      "Cum putem arăta că avem o inimă gata să asculte?",
    ],
  },
  {
    slug: "isus-hraneste-cinci-mii-de-oameni",
    title: "Isus hrănește mulțimea",
    category: "Generozitate",
    duration: "6–7 min",
    age: "5–9 ani",
    tone: "yellow",
    image: require("../../../site/public/eldad-kids/povesti/ilustratii/isus-hraneste-cinci-mii-de-oameni.jpg"),
    voices: [
      {
        id: "celine",
        name: "Celine",
        src: require("../../../site/public/eldad-kids/povesti/audio/isus-hraneste-cinci-mii-de-oameni.m4a"),
        voice: "ai",
        seconds: 82,
        sentenceStarts: [0.1, 9.17, 13.69, 22.91, 26.53, 34.51, 40.73, 44.83, 53.17, 55.83, 65.83, 75.19],
      },
      {
        id: "leo",
        name: "Leo",
        src: require("../../../site/public/eldad-kids/povesti/audio/isus-hraneste-cinci-mii-de-oameni-leo.m4a"),
        voice: "ai",
        seconds: 59,
        sentenceStarts: [
          0.12, 6.53, 9.95, 16.99, 19.73, 25.25, 29.79, 32.91, 39.09, 41.23, 48.09, 53.75,
        ],
      },
    ],
    bibleReference: "Ioan 6:1–13",
    summary: "Un băiat a oferit puținul pe care îl avea, iar Isus l-a folosit pentru a hrăni o mulțime întreagă.",
    moral:
      "Putem pune în mâna lui Dumnezeu ceea ce avem, chiar dacă ni se pare puțin. El poate folosi generozitatea noastră în moduri la care nu ne așteptăm.",
    paragraphs: [
      "O mulțime mare de oameni Îl urmase pe Isus pentru a-L asculta și pentru a vedea minunile pe care le făcea. După multe ore, oamenilor li s-a făcut foame.",
      "Ucenicii s-au uitat la mulțime și au spus că ar fi nevoie de foarte multă mâncare pentru ca toți să primească ceva. Părea o problemă fără soluție.",
      "Atunci unul dintre ucenici a găsit un băiat care avea cinci pâini de orz și doi pești. Era masa lui, iar în comparație cu mulțimea părea foarte puțin.",
      "Băiatul a fost gata să ofere ceea ce avea. Isus a luat pâinile și peștii, a mulțumit lui Dumnezeu și a început să le împartă oamenilor.",
      "Mâncarea a ajuns pentru toți. Oamenii au mâncat până s-au săturat, iar la sfârșit ucenicii au strâns chiar și coșuri cu bucăți rămase.",
      "Băiatul nu avea destul pentru mii de oameni, dar a avut ceva ce a putut pune în mâna lui Isus. Generozitatea lui a devenit parte dintr-o minune pe care toată mulțimea avea să o țină minte.",
    ],
    discussionQuestions: [
      "Ce avea băiatul la el?",
      "De ce părea că mâncarea lui era prea puțină?",
      "Ce lucru mic ai putea oferi și tu pentru a ajuta pe cineva?",
    ],
  },
  {
    slug: "zacheu-se-schimba",
    title: "Zacheu și întâlnirea cu Isus",
    category: "Schimbare",
    duration: "6 min",
    age: "5–9 ani",
    tone: "violet",
    image: require("../../../site/public/eldad-kids/povesti/ilustratii/zacheu-se-schimba.jpg"),
    voices: [
      {
        id: "celine",
        name: "Celine",
        src: require("../../../site/public/eldad-kids/povesti/audio/zacheu-se-schimba.m4a"),
        voice: "ai",
        seconds: 92,
        sentenceStarts: [0.04, 5.35, 16.97, 20.69, 28.85, 32.91, 43.89, 48.31, 53.19, 61.97, 67.51, 79.63, 85.51, 89.09],
      },
      {
        id: "leo",
        name: "Leo",
        src: require("../../../site/public/eldad-kids/povesti/audio/zacheu-se-schimba-leo.m4a"),
        voice: "ai",
        seconds: 70,
        sentenceStarts: [
          0.04, 4.33, 13.31, 15.69, 21.67, 24.63, 32.81, 36.09, 39.69, 46.31, 50.77, 60.03, 64.45, 67.35,
        ],
      },
    ],
    bibleReference: "Luca 19:1–10",
    summary:
      "Zacheu voia doar să-L vadă pe Isus, dar întâlnirea cu El i-a schimbat felul de a trăi și de a-i trata pe ceilalți.",
    moral:
      "Întâlnirea cu Isus ne cheamă la schimbare adevărată, iar atunci când am greșit putem alege să reparăm răul făcut.",
    paragraphs: [
      "Zacheu locuia în Ierihon și era mai-marele vameșilor. Avea mulți bani, dar oamenii nu îl plăceau, pentru că vameșii erau cunoscuți pentru faptul că uneori luau mai mult decât trebuia.",
      "Într-o zi, Isus a venit în cetate. Zacheu voia foarte mult să-L vadă, dar era scund, iar mulțimea îi bloca vederea.",
      "A alergat înainte și s-a urcat într-un sicomor. Poate că nu se aștepta ca Isus să îl observe, dar când Isus a ajuns în dreptul copacului, S-a uitat în sus și l-a chemat pe nume.",
      "Isus i-a spus lui Zacheu că vrea să meargă în casa lui. Zacheu a coborât repede și L-a primit cu bucurie.",
      "Unii oameni au început să murmure pentru că Isus intrase în casa unui om pe care ei îl considerau păcătos. Dar întâlnirea cu Isus a schimbat ceva în inima lui Zacheu.",
      "Zacheu a spus că va da o mare parte din averea lui săracilor și că, dacă luase pe nedrept de la cineva, va da înapoi mult mai mult.",
      "Isus a arătat că venise să caute și să mântuiască pe cei pierduți. Zacheu nu a rămas doar impresionat de Isus. El a început să schimbe concret felul în care trăia.",
    ],
    discussionQuestions: [
      "De ce s-a urcat Zacheu în copac?",
      "Ce s-a schimbat în comportamentul lui după întâlnirea cu Isus?",
      "Cum putem arăta prin fapte că ne pare rău atunci când am greșit?",
    ],
  },
];

/** Vocea aleasă de copil, dacă povestea o are; altfel prima voce a poveștii. */
export function pickVoice(story: Story, voiceId: string | undefined) {
  return story.voices?.find((v) => v.id === voiceId) ?? story.voices?.[0];
}

export function getStory(slug: string) {
  return stories.find((s) => s.slug === slug);
}

/**
 * Pentru butonul „Ascultă · 2 min”: durata reală a înregistrării, dacă povestea are una;
 * altfel estimarea din timpul de citit („7–8 min” → „7 min”).
 */
export function listenMinutes(story: Story) {
  const seconds = story.voices?.[0]?.seconds;
  if (seconds) return `${Math.max(1, Math.round(seconds / 60))} min`;
  const m = story.duration.match(/\d+/);
  return m ? `${m[0]} min` : story.duration;
}

/** Aceeași poveste toată ziua, alta mâine. */
export function storyOfToday() {
  const day = Math.floor(Date.now() / 86_400_000);
  return stories[day % stories.length];
}
