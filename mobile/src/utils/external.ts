// Linkurile care ies din aplicație (YouTube, eldadshop.ro, WhatsApp). Cu „Confirmare la
// linkuri externe” pornit (implicit), întrebăm întâi, ca un copil să nu ajungă din greșeală
// în altă aplicație sau pe internet.
import * as WebBrowser from "expo-web-browser";
import { Alert, Linking } from "react-native";

import { confirmLinks } from "@/data/preferences";

/** Numele locului, din adresă: „YouTube”, „eldadshop.ro”, „WhatsApp”. */
function placeOf(url: string) {
  if (/youtu\.?be/.test(url)) return "YouTube";
  if (/whatsapp|wa\.me/.test(url)) return "WhatsApp";
  const host = /^https?:\/\/(?:www\.)?([^/]+)/.exec(url)?.[1];
  return host ?? "un site";
}

/**
 * Deschide un link în afara aplicației. `app: true` îl dă telefonului (ex. WhatsApp),
 * altfel se deschide în browserul din aplicație.
 */
export function openExternal(url: string, options?: { app?: boolean }) {
  const go = () => {
    if (options?.app) Linking.openURL(url).catch(() => {});
    else WebBrowser.openBrowserAsync(url).catch(() => {});
  };
  if (!confirmLinks.get()) return go();
  Alert.alert("Ieși din aplicație?", `Se deschide ${placeOf(url)}, în afara aplicației Eldad Kids.`, [
    { text: "Rămân aici", style: "cancel" },
    { text: "Deschide", onPress: go },
  ]);
}
