// Preferințele părintelui din Setări și Siguranță, citite de oriunde din aplicație
// (playerul, linkurile externe, poveștile). Se păstrează pe telefon.
import { persistStore } from "@/utils/storage";
import { createStore } from "@/utils/store";

export type Settings = {
  events: boolean;
  newMedia: boolean;
  shop: boolean;
  community: boolean;
  /** Muzica trece singură la următorul cântec. */
  autoplay: boolean;
  wifiOnly: boolean;
};

export const settings = createStore<Settings>({
  events: true,
  newMedia: true,
  shop: false,
  community: true,
  autoplay: true,
  wifiOnly: true,
});
persistStore("settings", settings);

/** Întreabă înainte să deschidă YouTube, magazinul sau WhatsApp. */
export const confirmLinks = createStore(true);
persistStore("safety.confirmLinks", confirmLinks);

/** Ține minte unde ai rămas în povești și ce ai căutat. */
export const keepHistory = createStore(true);
persistStore("safety.history", keepHistory);
