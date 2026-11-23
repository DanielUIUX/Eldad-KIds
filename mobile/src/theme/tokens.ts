// Sistemul de design Eldad Kids, aceleași valori ca în Figma (pagina „🎨 Design System”)
// și în docs/app-handoff.md, secțiunea 2. Ecranele folosesc DOAR valorile de aici,
// nu culori sau mărimi scrise direct, ca o schimbare de aici să ajungă peste tot.

/** Culori: colecția „Eldad Colors” din Figma. */
export const colors = {
  ink: "#17171D", // text principal, chip activ, mini player
  muted: "#6E6E78", // text secundar, iconițe inactive
  warm: "#FFFDF8", // fundalul ecranelor
  paper: "#FFFFFF", // carduri, câmpuri, tab bar
  soft: "#F6F4EF", // separatoare, etichete neutre
  border: "#E4DFD6", // contur câmpuri, butoane secundare, chipuri

  pink: "#F70A63", // CTA principal, tab activ, accent brand
  pinkText: "#C20A4D", // linkuri, prețuri, text roz pe fundal deschis
  pinkSoft: "#FFD4E4", // fundal tab activ, badge-uri

  cyan: "#1FC6DD", // accent Muzică
  cyanSoft: "#C9F4F7",
  cyanDark: "#0B8DA1", // iconițe pe cyanSoft

  yellow: "#FFC720", // accent Povești, evenimente
  yellowSoft: "#FFEFAE",
  yellowDark: "#8D6A00", // iconițe pe yellowSoft

  violet: "#7E61F2", // accent Desene, comunitatea părinților
  violetSoft: "#E1D8FF",
  violetDark: "#6544CB", // iconițe pe violetSoft

  green: "#75CC7F",
  success: "#3F9A4A", // cercul de succes (contrast bun cu bifa albă)

  white: "#FFFFFF",
  /** Fundalul de sub foaia de jos (bottom sheet): ink la 55%. */
  overlay: "rgba(23, 23, 29, 0.55)",
} as const;

/**
 * Tonul unui conținut (cântec, poveste, video): coperta folosește `soft` ca fundal
 * și `dark` pentru iconiță.
 */
export const tones = {
  pink: { main: colors.pink, soft: colors.pinkSoft, dark: colors.pinkText },
  cyan: { main: colors.cyan, soft: colors.cyanSoft, dark: colors.cyanDark },
  yellow: { main: colors.yellow, soft: colors.yellowSoft, dark: colors.yellowDark },
  violet: { main: colors.violet, soft: colors.violetSoft, dark: colors.violetDark },
} as const;
export type Tone = keyof typeof tones;

/** Spațiere: colecția „Eldad Spacing”. */
export const spacing = {
  "2xs": 4, // între titlu și metadate
  xs: 6, // între rândurile de cântec
  sm: 8, // între chipuri, între iconiță și text
  md: 12, // spațiu în grilă, padding în rând
  lg: 16, // padding de card
  xl: 20, // marginea laterală a ecranului
  "2xl": 24, // între secțiunile paginii
} as const;

/** Raze (colțuri rotunjite). Designul e plat, fără umbre. */
export const radius = {
  sm: 10, // badge-uri, etichete
  md: 16, // coperți mici, câmpuri
  lg: 22, // carduri, dale
  xl: 28, // carduri hero, foi de jos
  pill: 26, // butoane de 52 px
} as const;

/** Numele fonturilor, exact cum sunt încărcate în src/theme/fonts.ts. */
export const fonts = {
  balooBold: "Baloo2_700Bold",
  balooExtraBold: "Baloo2_800ExtraBold",
  nunitoRegular: "Nunito_400Regular",
  nunitoSemiBold: "Nunito_600SemiBold",
  nunitoBold: "Nunito_700Bold",
  nunitoExtraBold: "Nunito_800ExtraBold",
} as const;

// Pe Android nu punem `fontWeight` lângă un font propriu: grosimea vine din fișierul fontului.
/** Stiluri de text: „Eldad/…” din Figma. */
export const typography = {
  display: { fontFamily: fonts.balooExtraBold, fontSize: 32, lineHeight: 36 }, // titlul de pe Welcome
  h1: { fontFamily: fonts.balooExtraBold, fontSize: 27, lineHeight: 31 }, // titlu de detaliu
  h2: { fontFamily: fonts.balooBold, fontSize: 21, lineHeight: 26 }, // titluri de secțiune
  cardTitle: { fontFamily: fonts.balooExtraBold, fontSize: 18, lineHeight: 21 }, // titluri de card, prețuri
  reading: { fontFamily: fonts.nunitoRegular, fontSize: 17, lineHeight: 26 }, // textul poveștilor
  body: { fontFamily: fonts.nunitoSemiBold, fontSize: 15, lineHeight: 21 }, // descrieri
  label: { fontFamily: fonts.nunitoBold, fontSize: 13, lineHeight: 18 }, // etichete, chipuri
  caption: { fontFamily: fonts.nunitoSemiBold, fontSize: 12, lineHeight: 16 }, // durată, vârstă
  button: { fontFamily: fonts.nunitoExtraBold, fontSize: 19, lineHeight: 24 }, // buton principal
  buttonSmall: { fontFamily: fonts.nunitoExtraBold, fontSize: 16, lineHeight: 21 }, // buton secundar
} as const;

/** Dimensiuni fixe ale componentelor, din secțiunea 4 a specificației. */
export const sizes = {
  button: 52,
  input: 52,
  touchMin: 44, // ținta minimă de atingere
  tabBar: 84,
  songRow: 68,
  miniPlayer: 60,
  chip: 34,
} as const;
