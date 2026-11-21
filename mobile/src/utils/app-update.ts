// Actualizările aplicației instalate (EAS Update): modificările de cod, imagini și sunete
// ajung pe telefon fără reinstalare. În Expo Go și în dezvoltare nu fac nimic.
import * as Updates from "expo-updates";
import { Alert } from "react-native";

/** Cât timp de la pornire mai repornim singuri aplicația pe versiunea nouă (apoi ar deranja). */
const AUTO_RELOAD_WINDOW_MS = 20_000;

const enabled = () => !__DEV__ && Updates.isEnabled;

/**
 * La pornire: caută o actualizare și o descarcă. Dacă vine repede (cât încă rulează intro-ul),
 * aplicația repornește direct pe versiunea nouă; altfel o folosește la următoarea deschidere.
 */
export async function applyUpdateAtLaunch() {
  if (!enabled()) return;
  const started = Date.now();
  try {
    const check = await Updates.checkForUpdateAsync();
    if (!check.isAvailable) return;
    const fetched = await Updates.fetchUpdateAsync();
    if (fetched.isNew && Date.now() - started < AUTO_RELOAD_WINDOW_MS) await Updates.reloadAsync();
  } catch {
    // Fără internet sau server indisponibil: rămânem pe versiunea de pe telefon.
  }
}

/** Din Setări → „Caută actualizări”: verifică acum și, dacă există, o instalează pe loc. */
export async function checkForUpdateNow() {
  if (!enabled()) {
    Alert.alert("Actualizări", "Actualizările funcționează doar în aplicația instalată, nu în Expo Go.");
    return;
  }
  try {
    const check = await Updates.checkForUpdateAsync();
    if (!check.isAvailable) {
      Alert.alert("Actualizări", "Ai deja cea mai nouă versiune.");
      return;
    }
    await Updates.fetchUpdateAsync();
    Alert.alert("Actualizare gata", "Aplicația repornește acum cu versiunea nouă.", [
      { text: "OK", onPress: () => Updates.reloadAsync() },
    ]);
  } catch {
    Alert.alert("Actualizări", "Nu am putut verifica acum. Încearcă din nou când ai internet.");
  }
}

/** Ce versiune rulează: „inclusă în aplicație” sau data ultimei actualizări. */
export function updateLabel() {
  if (!enabled()) return "1.0";
  const d = Updates.createdAt;
  if (Updates.isEmbeddedLaunch || !d) return "1.0";
  return `1.0 · ${d.getDate()}.${d.getMonth() + 1}`;
}
