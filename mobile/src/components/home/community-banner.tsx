// Bannerul „Comunitatea părinților” (Figma: hCommunity), doar pentru părinții cu cont.
// Stă mereu pe Acasă (nu se poate închide), ca părinții să găsească ușor comunitatea.
import { router } from "expo-router";
import { ChevronRight, Users } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, typography } from "@/theme";

export function CommunityBanner() {
  return (
    <Pressable
      onPress={() => router.push("/parinti")}
      accessibilityRole="button"
      accessibilityLabel="Comunitatea părinților pe WhatsApp. Sfaturi, evenimente și tabere"
      style={({ pressed }) => [styles.banner, pressed && { transform: [{ scale: 0.98 }] }]}
    >
      <View style={styles.icon}>
        <Users size={24} color={colors.white} />
      </View>
      <View style={styles.text}>
        <Text style={styles.title}>Comunitatea părinților</Text>
        <Text style={[typography.caption, { color: colors.muted }]}>Sfaturi, evenimente și tabere · comunitate WhatsApp</Text>
      </View>
      <View style={styles.go}>
        <ChevronRight size={18} color={colors.violetDark} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 22,
    backgroundColor: colors.violetSoft,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: colors.violetDark,
    alignItems: "center",
    justifyContent: "center",
  },
  text: { flex: 1, gap: 2 },
  title: { ...typography.buttonSmall, fontSize: 15, lineHeight: 20, color: colors.ink },
  go: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.paper, alignItems: "center", justifyContent: "center" },
});
