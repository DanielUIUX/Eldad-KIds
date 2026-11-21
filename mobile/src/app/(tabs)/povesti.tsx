// Povești (Figma 61:9981, construit în plugin de buildPovesti2):
// titlu, filtre, „Continuă să citești”, „Povestea zilei”, grila cu toate poveștile, nota pentru părinți.
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { BookOpen, ChevronRight, Headphones, Search, ShieldCheck } from "lucide-react-native";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Reveal, StoriesSkeleton } from "@/components/reveal";
import { Chip } from "@/components/ui";
import { useReading } from "@/context/reading";
import { getStory, stories, storyOfToday } from "@/data/stories";
import { colors, spacing, tones, typography } from "@/theme";

const W90 = "rgba(255,255,255,0.9)";
const W92 = "rgba(255,255,255,0.92)";
const CATEGORIES = ["Toate", ...Array.from(new Set(stories.map((s) => s.category)))];

function openStory(slug: string, mode?: "listen") {
  router.push({ pathname: "/poveste/[slug]", params: mode ? { slug, mode } : { slug } });
}

export default function Stories() {
  const [category, setCategory] = useState("Toate");
  const { progress, lastSlug } = useReading();
  const visible = stories.filter((s) => category === "Toate" || s.category === category);
  const today = storyOfToday();
  const reading = lastSlug ? getStory(lastSlug) : undefined;
  const readingProgress = lastSlug ? progress[lastSlug] : undefined;

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={[typography.label, { color: colors.muted }]}>{stories.length} povești din Biblie</Text>
            <Text style={styles.title}>Povești</Text>
          </View>
          <Pressable
            onPress={() => router.push({ pathname: "/cautare", params: { kind: "story" } })}
            accessibilityRole="button"
            accessibilityLabel="Caută"
            style={({ pressed }) => [styles.iconBtn, pressed && { backgroundColor: colors.soft }]}
          >
            <Search size={22} color={colors.ink} />
          </Pressable>
        </View>

        <Reveal id="povesti" skeleton={<StoriesSkeleton />} gap={22}>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.bleed}
          contentContainerStyle={styles.chips}
        >
          {CATEGORIES.map((c) => (
            <Chip key={c} label={c} active={c === category} onPress={() => setCategory(c)} />
          ))}
        </ScrollView>

        {/* Continuă să citești: doar dacă a început o poveste și n-a terminat-o */}
        {reading && readingProgress && !readingProgress.done && (
          <Pressable
            onPress={() => openStory(reading.slug)}
            accessibilityRole="button"
            accessibilityLabel={`Continuă să citești ${reading.title}`}
            style={({ pressed }) => [styles.continue, pressed && styles.pressed]}
          >
            <View style={[styles.continueCover, { backgroundColor: tones[reading.tone].soft }]}>
              <Image transition={250} source={reading.image} style={StyleSheet.absoluteFill} contentFit="cover" />
            </View>
            <View style={styles.flex}>
              <Text style={[styles.kicker, { color: tones[reading.tone].dark }]}>CONTINUĂ SĂ CITEȘTI</Text>
              <Text style={styles.continueTitle} numberOfLines={1}>
                {reading.title}
              </Text>
              <View style={styles.progressRow}>
                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        backgroundColor: tones[reading.tone].dark,
                        width: `${Math.round((readingProgress.page / Math.max(1, readingProgress.total - 1)) * 100)}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={[typography.caption, { color: colors.muted, fontFamily: typography.label.fontFamily }]}>
                  {Math.round((readingProgress.page / Math.max(1, readingProgress.total - 1)) * 100)}%
                </Text>
              </View>
            </View>
            <View style={[styles.go, { backgroundColor: tones[reading.tone].dark }]}>
              <ChevronRight size={20} color={colors.white} />
            </View>
          </Pressable>
        )}

        {/* Povestea zilei */}
        <Text style={[typography.h2, { color: colors.ink }]}>Povestea zilei</Text>
        <LinearGradient
          colors={[colors.violet, colors.violetDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.featured}
        >
          <View style={styles.deco} />
          <Pressable
            onPress={() => openStory(today.slug)}
            accessibilityRole="button"
            accessibilityLabel={`Povestea zilei: ${today.title}`}
          >
            <View style={styles.featuredArt}>
              <Image
                transition={250}
                source={today.image}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
                // Decupaj lat: păstrăm partea de sus a ilustrației, unde sunt fețele.
                contentPosition={{ top: "22%", left: "50%" }}
              />
            </View>
          </Pressable>
          <Text style={styles.featuredKicker}>POVESTEA ZILEI · {today.bibleReference.toUpperCase()}</Text>
          <Text style={styles.featuredTitle}>{today.title}</Text>
          <Text style={[typography.body, { color: W92, fontSize: 14, lineHeight: 20 }]}>{today.summary}</Text>
          <View style={styles.tags}>
            {[today.category, today.duration, today.age].map((t) => (
              <View key={t} style={styles.tag}>
                <Text style={styles.tagText}>{t}</Text>
              </View>
            ))}
          </View>
          <View style={styles.actions}>
            <Pressable
              onPress={() => openStory(today.slug)}
              accessibilityRole="button"
              style={({ pressed }) => [styles.readBtn, pressed && styles.pressed]}
            >
              <BookOpen size={18} color={colors.violetDark} />
              <Text style={[styles.btnText, { color: colors.violetDark }]}>Citește povestea</Text>
            </Pressable>
            <Pressable
              onPress={() => openStory(today.slug, "listen")}
              accessibilityRole="button"
              style={({ pressed }) => [styles.listenBtn, pressed && styles.pressed]}
            >
              <Headphones size={18} color={colors.white} />
              <Text style={[styles.btnText, { color: colors.white }]}>Ascultă</Text>
            </Pressable>
          </View>
        </LinearGradient>

        {/* Toate poveștile */}
        <View style={styles.sectionRow}>
          <Text style={[typography.h2, { color: colors.ink }]}>
            {category === "Toate" ? "Toate poveștile" : category}
          </Text>
          <Text style={styles.count}>{visible.length}</Text>
        </View>
        <View style={styles.grid}>
          {visible.map((s) => {
            const t = tones[s.tone];
            const done = progress[s.slug]?.done;
            return (
              <Pressable
                key={s.slug}
                onPress={() => openStory(s.slug)}
                accessibilityRole="button"
                accessibilityLabel={`${s.title}, ${s.category}, ${s.duration}${done ? ", citită" : ""}`}
                style={({ pressed }) => [styles.card, pressed && styles.pressed]}
              >
                <View style={[styles.cover, { backgroundColor: t.soft }]}>
                  <Image transition={250} source={s.image} style={StyleSheet.absoluteFill} contentFit="cover" />
                  {done && (
                    <View style={styles.doneBadge}>
                      <Text style={styles.doneText}>✓ Citită</Text>
                    </View>
                  )}
                </View>
                <View style={[styles.theme, { backgroundColor: t.soft }]}>
                  <Text style={[styles.themeText, { color: t.dark }]}>{s.category}</Text>
                </View>
                <Text style={styles.cardTitle} numberOfLines={2}>
                  {s.title}
                </Text>
                <View style={styles.meta}>
                  <Headphones size={13} color={colors.muted} />
                  <Text style={[typography.caption, { color: colors.muted, fontFamily: typography.label.fontFamily }]}>
                    {s.duration} · {s.age}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Pentru părinți */}
        <View style={styles.note}>
          <View style={styles.noteIcon}>
            <ShieldCheck size={20} color={colors.yellowDark} />
          </View>
          <View style={styles.noteText}>
            <Text style={[typography.buttonSmall, { color: colors.ink, fontSize: 15 }]}>Pentru părinți</Text>
            <Text style={[typography.body, { color: colors.ink, fontSize: 13, lineHeight: 18 }]}>
              Fiecare poveste are referința biblică, „Ce învățăm” și întrebări pentru discuția în familie.
            </Text>
          </View>
        </View>
        </Reveal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing["2xl"], gap: 22 },
  flex: { flex: 1, gap: 4 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  title: { ...typography.display, fontSize: 30, lineHeight: 36, color: colors.ink },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.paper,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  bleed: { marginHorizontal: -spacing.xl },
  chips: { gap: spacing.sm, paddingHorizontal: spacing.xl, paddingVertical: 5 },
  pressed: { transform: [{ scale: 0.97 }] },
  continue: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 12,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.paper,
  },
  continueCover: { width: 72, height: 72, borderRadius: 16, overflow: "hidden" },
  kicker: { ...typography.buttonSmall, fontSize: 11, lineHeight: 14 },
  continueTitle: { ...typography.buttonSmall, color: colors.ink },
  progressRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  progressTrack: { flex: 1, height: 6, borderRadius: 3, backgroundColor: colors.soft, overflow: "hidden" },
  progressFill: { height: 6, borderRadius: 3 },
  go: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  featured: { borderRadius: 28, padding: 16, gap: 12, overflow: "hidden" },
  deco: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    top: -90,
    right: -70,
    backgroundColor: colors.white,
    opacity: 0.1,
  },
  featuredArt: { height: 160, borderRadius: 22, overflow: "hidden", backgroundColor: colors.paper },
  featuredKicker: { ...typography.buttonSmall, fontSize: 11, lineHeight: 14, color: W90 },
  featuredTitle: { ...typography.h1, fontSize: 26, lineHeight: 28, color: colors.white },
  tags: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
  tag: { borderRadius: 10, paddingHorizontal: 9, paddingVertical: 4, backgroundColor: "rgba(255,255,255,0.2)" },
  tagText: { ...typography.buttonSmall, fontSize: 12, lineHeight: 16, color: colors.white },
  actions: { flexDirection: "row", gap: 10 },
  readBtn: {
    flex: 1,
    minHeight: 48,
    borderRadius: 24,
    backgroundColor: colors.paper,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  listenBtn: {
    minHeight: 48,
    borderRadius: 24,
    paddingHorizontal: 16,
    backgroundColor: "rgba(255,255,255,0.2)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  btnText: { ...typography.buttonSmall, fontSize: 15 },
  count: { ...typography.buttonSmall, fontSize: 14, lineHeight: 19, color: colors.muted },
  sectionRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 16 },
  card: { width: "48.3%", gap: 8 },
  cover: { height: 132, borderRadius: 20, overflow: "hidden" },
  doneBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    backgroundColor: colors.success,
  },
  doneText: { ...typography.buttonSmall, fontSize: 11, lineHeight: 14, color: colors.white },
  theme: { alignSelf: "flex-start", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  themeText: { ...typography.buttonSmall, fontSize: 11, lineHeight: 14 },
  cardTitle: { ...typography.buttonSmall, fontSize: 15, lineHeight: 19, color: colors.ink },
  meta: { flexDirection: "row", alignItems: "center", gap: 5 },
  note: { flexDirection: "row", gap: 12, padding: 14, borderRadius: 22, backgroundColor: colors.yellowSoft },
  noteText: { flex: 1, gap: 3 },
  noteIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
});
