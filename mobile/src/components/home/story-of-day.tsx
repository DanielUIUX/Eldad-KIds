// „Povestea zilei” (Figma: hStory). Povestea se schimbă în fiecare zi.
import { router } from "expo-router";
import { BookOpen, Headphones } from "lucide-react-native";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

import { SectionHeader } from "@/components/home/section-header";
import { listenMinutes, stories } from "@/data/stories";
import { colors, spacing, tones, typography } from "@/theme";

/** Aceeași poveste toată ziua, alta mâine. */
function storyOfToday() {
  const day = Math.floor(Date.now() / 86_400_000);
  return stories[day % stories.length];
}

export function StoryOfDay() {
  const s = storyOfToday();
  const t = tones[s.tone];

  return (
    <View style={styles.wrap}>
      <SectionHeader title="Povestea zilei" />
      <Pressable
        onPress={() => router.navigate("/povesti")}
        accessibilityRole="button"
        accessibilityLabel={`Povestea zilei: ${s.title}`}
        style={styles.card}
      >
        <View style={[styles.art, { backgroundColor: t.soft }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <View style={[styles.artDeco, { backgroundColor: t.main }]} />
          <View style={styles.book}>
            <BookOpen size={48} color={t.dark} />
          </View>
        </View>

        <View style={styles.badges}>
          <Badge label={s.category} bg={colors.violetSoft} fg={colors.violetDark} />
          <Badge label={s.duration} bg={colors.soft} fg={colors.ink} />
          <Badge label={s.age} bg={colors.soft} fg={colors.ink} />
        </View>

        <Text style={styles.title}>{s.title}</Text>
        <Text style={[typography.body, { color: colors.muted }]} numberOfLines={2}>
          {s.summary}
        </Text>

        <View style={styles.actions}>
          <Pressable
            onPress={() => Alert.alert("Citește", "Modul carte vine odată cu ecranul Povești.")}
            accessibilityRole="button"
            style={({ pressed }) => [styles.btn, { backgroundColor: colors.violetDark }, pressed && styles.pressed]}
          >
            <BookOpen size={18} color={colors.white} />
            <Text style={[styles.btnText, { color: colors.white }]}>Citește</Text>
          </Pressable>
          <Pressable
            onPress={() => Alert.alert("Ascultă", "Povestea audio vine odată cu ecranul Povești.")}
            accessibilityRole="button"
            style={({ pressed }) => [styles.btn, { backgroundColor: colors.violetSoft }, pressed && styles.pressed]}
          >
            <Headphones size={18} color={colors.violetDark} />
            <Text style={[styles.btnText, { color: colors.violetDark }]}>Ascultă · {listenMinutes(s.duration)}</Text>
          </Pressable>
        </View>
      </Pressable>
    </View>
  );
}

function Badge({ label, bg, fg }: { label: string; bg: string; fg: string }) {
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.badgeText, { color: fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.md },
  card: { backgroundColor: colors.paper, borderRadius: 26, padding: 14, gap: 12 },
  art: { height: 164, borderRadius: 20, overflow: "hidden", alignItems: "center", justifyContent: "center" },
  artDeco: { position: "absolute", width: 120, height: 120, borderRadius: 60, top: -40, right: -30, opacity: 0.25 },
  book: {
    width: 96,
    height: 96,
    borderRadius: 24,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  badges: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
  badge: { borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { ...typography.buttonSmall, fontSize: 12, lineHeight: 16 },
  title: { ...typography.h1, fontSize: 23, lineHeight: 26, color: colors.ink },
  actions: { flexDirection: "row", gap: 10, flexWrap: "wrap" },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    minHeight: 44,
    paddingHorizontal: 18,
    borderRadius: 22,
  },
  btnText: { ...typography.buttonSmall, fontSize: 15 },
  pressed: { transform: [{ scale: 0.97 }] },
});
