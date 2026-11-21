// Înscrierile mele (Figma: buildEnrollments). Înscrierile reale vin odată cu ecranul Evenimente;
// până atunci, starea goală din specificație: „Nu ai înscrieri încă” + „Vezi evenimente”.
import { router } from "expo-router";
import { CalendarDays, ShieldCheck } from "lucide-react-native";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Segmented } from "@/components/settings";
import { SubScreen } from "@/components/sub-screen";
import { Button } from "@/components/ui";
import { colors, typography } from "@/theme";

export default function EnrollmentsScreen() {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");

  return (
    <SubScreen title="Înscrierile mele">
      <Segmented
        value={tab}
        onChange={setTab}
        options={[
          { value: "upcoming", label: "Viitoare" },
          { value: "past", label: "Trecute" },
        ]}
      />

      <View style={styles.empty}>
        <View style={styles.icon}>
          <CalendarDays size={44} color={colors.yellowDark} />
        </View>
        <Text style={styles.title}>{tab === "upcoming" ? "Nu ai înscrieri încă" : "Nu ai înscrieri trecute"}</Text>
        <Text style={[typography.body, { color: colors.muted, textAlign: "center" }]}>
          Când îți înscrii copilul la un eveniment sau o tabără, înscrierea apare aici.
        </Text>
        <View style={styles.action}>
          <Button label="Vezi evenimente" onPress={() => router.push("/evenimente")} />
        </View>
      </View>

      <View style={styles.note}>
        <ShieldCheck size={20} color={colors.cyanDark} />
        <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.ink, flex: 1 }]}>
          Detaliile finale despre program și preluare vor fi comunicate înainte de eveniment.
        </Text>
      </View>
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, paddingVertical: 32 },
  icon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.yellowSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  title: { ...typography.display, fontSize: 26, lineHeight: 30, color: colors.ink, textAlign: "center" },
  action: { alignSelf: "stretch", marginTop: 8 },
  note: { flexDirection: "row", gap: 10, padding: 14, borderRadius: 18, backgroundColor: colors.cyanSoft },
});
