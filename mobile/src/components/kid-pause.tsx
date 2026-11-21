// Modul copil · Pauză (Figma: buildKidPause): blândă, nu o oprire bruscă.
import { Heart, Lock, Moon, Star } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useKidMode } from "@/context/kid-mode";
import { colors, typography } from "@/theme";

export function KidPause({ onParent }: { onParent: () => void }) {
  const { used } = useKidMode();
  const minutes = Math.max(1, Math.round(used / 60));

  return (
    <SafeAreaView style={styles.screen}>
      <View style={{ flex: 1 }} />
      <View style={styles.art}>
        <Star size={28} color={colors.yellow} fill={colors.yellow} />
        <View style={styles.moon}>
          <Moon size={60} color={colors.violetDark} fill={colors.violetDark} />
        </View>
        <Star size={22} color={colors.yellow} fill={colors.yellow} />
      </View>
      <Text style={styles.title}>E timpul pentru o pauză!</Text>
      <Text style={[typography.body, { color: colors.ink, textAlign: "center" }]}>
        Azi ai ascultat și te-ai uitat {minutes} {minutes === 1 ? "minut" : "de minute"}. Ce-ar fi să-i povestești cuiva
        ce ai învățat?
      </Text>
      <View style={styles.tip}>
        <Heart size={18} color={colors.pink} fill={colors.pink} />
        <Text style={[typography.buttonSmall, { fontSize: 14, color: colors.ink, flex: 1 }]}>
          Ne vedem mâine, cu cântece noi!
        </Text>
      </View>
      <View style={{ flex: 1 }} />
      <Pressable onPress={onParent} accessibilityRole="button" style={styles.parent}>
        <Lock size={16} color={colors.muted} />
        <Text style={[typography.buttonSmall, { fontSize: 14, color: colors.ink }]}>Părinte: mai adaugă 10 minute</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    gap: 18,
    paddingHorizontal: 24,
    paddingBottom: 16,
    backgroundColor: colors.violetSoft,
  },
  art: { flexDirection: "row", alignItems: "center", gap: 10 },
  moon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { ...typography.display, fontSize: 32, lineHeight: 36, color: colors.ink, textAlign: "center" },
  tip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 14,
    borderRadius: 18,
    backgroundColor: colors.paper,
  },
  parent: {
    alignSelf: "stretch",
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.paper,
  },
});
