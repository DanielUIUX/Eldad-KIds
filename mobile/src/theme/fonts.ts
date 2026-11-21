// Fișierele de font incluse în aplicație. Importăm doar grosimile folosite,
// ca aplicația să nu conțină fonturi de care nu are nevoie.
import { Baloo2_700Bold } from "@expo-google-fonts/baloo-2/700Bold";
import { Baloo2_800ExtraBold } from "@expo-google-fonts/baloo-2/800ExtraBold";
import { Nunito_400Regular } from "@expo-google-fonts/nunito/400Regular";
import { Nunito_600SemiBold } from "@expo-google-fonts/nunito/600SemiBold";
import { Nunito_700Bold } from "@expo-google-fonts/nunito/700Bold";
import { Nunito_800ExtraBold } from "@expo-google-fonts/nunito/800ExtraBold";

import { fonts } from "./tokens";

/** Harta pe care o primește `useFonts` în src/app/_layout.tsx. */
export const fontFiles = {
  [fonts.balooBold]: Baloo2_700Bold,
  [fonts.balooExtraBold]: Baloo2_800ExtraBold,
  [fonts.nunitoRegular]: Nunito_400Regular,
  [fonts.nunitoSemiBold]: Nunito_600SemiBold,
  [fonts.nunitoBold]: Nunito_700Bold,
  [fonts.nunitoExtraBold]: Nunito_800ExtraBold,
};
