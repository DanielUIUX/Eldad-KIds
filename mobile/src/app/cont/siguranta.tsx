// Siguranță & confidențialitate (Figma: buildSafety): controlul părintelui, datele tale,
// nota despre copii și „Șterge contul” (cu confirmare).
import { router } from "expo-router";
import { ArrowUpRight, Download, FileText, History, ShieldCheck, Smile, Trash2, Users } from "lucide-react-native";
import { Alert, Share, StyleSheet, Text, View } from "react-native";

import { SettingRow, SettingsGroup } from "@/components/settings";
import { SubScreen } from "@/components/sub-screen";
import { useEnrollments } from "@/context/enrollments";
import { useFavorites } from "@/context/favorites";
import { useSession } from "@/context/session";
import { colors, typography } from "@/theme";
import { confirmLinks as confirmLinksPref, keepHistory } from "@/data/preferences";
import { recentSearches } from "@/data/search";
import { useReading } from "@/context/reading";
import { exportSaved } from "@/utils/storage";

export default function SafetyScreen() {
  const { mode, signOut } = useSession();
  const favorites = useFavorites();
  const enrollments = useEnrollments();
  const reading = useReading();
  const confirmLinks = confirmLinksPref.useValue();
  const history = keepHistory.useValue();

  // Oprirea istoricului șterge și ce era ținut minte până acum.
  function setHistory(on: boolean) {
    keepHistory.set(on);
    if (!on) {
      reading.clear();
      recentSearches.set([]);
    }
  }
  // Documentele legale vor fi pe site; până atunci, rezumatul e în „Ce date salvăm”.
  const soon = (what: string) => () =>
    Alert.alert(what, "Documentul complet va fi publicat pe site. Până atunci, vezi „Ce date salvăm”.");

  function deleteAccount() {
    Alert.alert("Ștergi contul?", "Favoritele și înscrierile se șterg definitiv. Acțiunea nu poate fi anulată.", [
      { text: "Anulează", style: "cancel" },
      {
        text: "Șterge contul",
        style: "destructive",
        onPress: () => {
          // Deocamdată nu există conturi reale: ștergem de pe telefon favoritele și
          // înscrierile, apoi ieșim din cont.
          favorites.clear();
          enrollments.clear();
          signOut();
          router.replace("/welcome");
        },
      },
    ]);
  }

  return (
    <SubScreen title="Siguranță">
      <View style={styles.hero}>
        <View style={styles.heroIcon}>
          <ShieldCheck size={28} color={colors.cyanDark} />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={[typography.h2, { fontSize: 20, lineHeight: 24, color: colors.ink }]}>
            Tu decizi ce vede copilul
          </Text>
          <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.ink }]}>
            Copiii nu au cont, profil public sau chat. Tu alegi ce văd și cât timp.
          </Text>
        </View>
      </View>

      <SettingsGroup title="Controlul părintelui">
        <SettingRow
          Icon={Smile}
          label="Modul copil"
          sub="Ce vede copilul, timp de ecran, ieșire protejată"
          bg={colors.yellowSoft}
          fg={colors.yellowDark}
          onPress={() => router.push("/cont/modul-copil")}
        />
        <SettingRow
          Icon={ArrowUpRight}
          label="Confirmare la linkuri externe"
          sub="Întreabă înainte să deschidă YouTube, WhatsApp sau magazinul"
          right={{ toggle: confirmLinks, onChange: (on) => confirmLinksPref.set(on) }}
        />
        <SettingRow
          Icon={History}
          label="Istoric pe acest telefon"
          sub={
            history
              ? "Ține minte unde ai rămas în povești și ce ai căutat"
              : "Oprit: nu ținem minte unde ai rămas și ce ai căutat"
          }
          right={{ toggle: history, onChange: setHistory }}
          last
        />
      </SettingsGroup>

      <SettingsGroup title="Datele tale">
        <SettingRow
          Icon={FileText}
          label="Ce date salvăm"
          sub="Nume, email, favorite și înscrierile la evenimente"
          onPress={() => router.push("/cont/date")}
        />
        <SettingRow
          Icon={Download}
          label="Descarcă datele mele"
          sub="Tot ce e salvat pe telefon, ca text"
          onPress={() => Share.share({ title: "Datele mele Eldad Kids", message: exportSaved() })}
        />
        <SettingRow
          Icon={ShieldCheck}
          label="Politica de confidențialitate"
          right="ext"
          onPress={soon("Politica de confidențialitate")}
        />
        <SettingRow
          Icon={FileText}
          label="Termeni și condiții"
          right="ext"
          onPress={soon("Termeni și condiții")}
          last
        />
      </SettingsGroup>

      <View style={styles.note}>
        <Users size={18} color={colors.muted} />
        <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.muted, flex: 1 }]}>
          Pentru copii nu cerem cont. La înscrieri, părintele completează doar numele și vârsta copilului.
        </Text>
      </View>

      {mode === "parent" && (
        <SettingsGroup>
          <SettingRow
            Icon={Trash2}
            label="Șterge contul"
            sub="Favoritele și înscrierile se șterg definitiv"
            bg={colors.pinkSoft}
            fg={colors.pinkText}
            right="none"
            danger
            onPress={deleteAccount}
            last
          />
        </SettingsGroup>
      )}
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderRadius: 24,
    backgroundColor: colors.cyanSoft,
  },
  heroIcon: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  note: { flexDirection: "row", gap: 10, padding: 14, borderRadius: 16, backgroundColor: colors.soft },
});
