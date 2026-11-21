// „Povestea zilei” (Figma: hStory). Povestea se schimbă în fiecare zi.
import { Image } from "expo-image";
import { router } from "expo-router";
import { BookOpen, Headphones } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { SectionHeader } from "@/components/home/section-header";
import { listenMinutes, storyOfToday } from "@/data/stories";
import { colors, spacing, tones, typography } from "@/theme";

function openStory(slug: string, mode?: "listen") {
  router.push({ pathname: "/poveste/[slug]", params: mode ? { slug, mode } : { slug } });
}

export function StoryOfDay() {
  const s = storyOfToday();
  const t = tones[s.tone];

  return (
    <View style={styles.wrap}>
      <SectionHeader title="Povestea zilei" />
      <Pressable
        onPress={() => openStory(s.slug)}
        accessibilityRole="button"
        accessibilityLabel={`Povestea zilei: ${s.title}`}
        style={styles.card}
      >
        <View style={[styles.art, { backgroundColor: t.soft }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Image
            transition={250}
            source={s.image}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            // Decupaj lat: păstrăm partea de sus a ilustrației, unde sunt fețele.
            contentPosition={{ top: "22%", left: "50%" }}
          />
        </View>

        <View style={styles.badges}>
          <Badge label={s.category} bg={colors.violetSoft} fg={colors.violetDark} />
          <Badge label={s.duration} bg={colors.soft} fg={colors.ink} />
          <Badge label={s.age} bg={colors.soft} fg={colors.ink} />
        </View>

        <Text style={styles.title}>{s.title}</Text>
        <Text style={styles.summary} numberOfLines={2}>
          {s.summary}
        </Text>

        <View style={styles.actions}>
          <Pressable
            onPress={() => openStory(s.slug)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.btn, { backgroundColor: colors.violetDark }, pressed && styles.pressed]}
          >
            <BookOpen size={18} color={colors.white} />
            <Text style={[styles.btnText, { color: colors.white }]}>Citește</Text>
          </Pressable>
          <Pressable
            onPress={() => openStory(s.slug, "listen")}
            accessibilityRole="button"
            style={({ pressed }) => [styles.btn, { backgroundColor: colors.violetSoft }, pressed && styles.pressed]}
          >
            <Headphones size={18} color={colors.violetDark} />
            <Text style={[styles.btnText, { color: colors.violetDark }]}>Ascultă · {listenMinutes(s)}</Text>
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
  summary: { ...typography.body, fontSize: 14, lineHeight: 20, color: colors.muted },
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
