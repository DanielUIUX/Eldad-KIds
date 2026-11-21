// Bannerul „Comunitatea părinților” (Figma: hCommunity), doar pentru părinții cu cont.
import { router } from "expo-router";
import { ChevronRight, Users, X } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, typography } from "@/theme";

export function CommunityBanner({ onClose }: { onClose: () => void }) {
  return (
    <Pressable
      onPress={() => router.push("/parinti")}
      accessibilityRole="button"
      accessibilityLabel="Comunitatea părinților. Sfaturi, evenimente și tabere, grup WhatsApp"
      style={({ pressed }) => [styles.banner, pressed && { transform: [{ scale: 0.98 }] }]}
    >
      <View style={styles.icon}>
        <Users size={24} color={colors.white} />
      </View>
      <View style={styles.text}>
        <Text style={styles.title}>Comunitatea părinților</Text>
        <Text style={[typography.caption, { color: colors.muted }]}>Sfaturi, evenimente și tabere · grup WhatsApp</Text>
      </View>
      <View style={styles.go}>
        <ChevronRight size={18} color={colors.violetDark} />
      </View>
      {/* X-ul are 22 px vizibil, dar zona de atingere e mai mare. */}
      <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Închide bannerul" hitSlop={11} style={styles.close}>
        <X size={12} color={colors.muted} strokeWidth={2.6} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    paddingRight: 22,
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
  close: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
});
