// Muzică (Figma 59:9386): titlu, filtre, „Ascultă tot” / „Amestecă”,
// lista completă de cântece și nota despre descărcări.
import { router } from "expo-router";
import { Download, Play, Search, Shuffle } from "lucide-react-native";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Reveal, MusicSkeleton } from "@/components/reveal";
import { Chip, SongRow } from "@/components/ui";
import { useMusicPlayer } from "@/context/music-player";
import { colors, radius, spacing, typography } from "@/theme";
import { roomy } from "@/utils/text";

const CATEGORIES = ["Toate", "Eldad Kids", "Închinare", "Povești biblice", "Live", "Colind"];

/** 172 + 180 + … secunde → „40 min”. */
function totalMinutes(seconds: number) {
  return `${Math.round(seconds / 60)} min`;
}

export default function Music() {
  const music = useMusicPlayer();
  const [category, setCategory] = useState("Toate");
  // „Eldad Kids” include și „Eldad & Eldad Kids”.
  const visible = music.tracks.filter(
    (t) =>
      category === "Toate" ||
      t.category === category ||
      (category === "Eldad Kids" && t.category.includes("Eldad Kids")),
  );
  const source = category === "Toate" ? "Toate cântecele" : category;
  const total = visible.reduce((sum, t) => sum + t.durationSeconds, 0);

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={[typography.label, { color: colors.muted }]}>{music.tracks.length} cântece Eldad Kids</Text>
            <Text style={styles.title}>Muzică</Text>
          </View>
          <Pressable
            onPress={() => router.push({ pathname: "/cautare", params: { kind: "song" } })}
            accessibilityRole="button"
            accessibilityLabel="Caută"
            style={({ pressed }) => [styles.iconBtn, pressed && { backgroundColor: colors.soft }]}
          >
            <Search size={22} color={colors.ink} />
          </Pressable>
        </View>

        <Reveal id="muzica" skeleton={<MusicSkeleton />} gap={20}>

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

        <View style={styles.actions}>
          <Pressable
            onPress={() => music.playAll(visible, source)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.action, styles.playAll, pressed && styles.pressed]}
          >
            <Play size={18} color={colors.white} fill={colors.white} />
            <Text
              style={[styles.actionText, { color: colors.white }]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {roomy("Ascultă tot")}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => music.playAll(visible, source, true)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.action, styles.shuffle, pressed && styles.pressed]}
          >
            <Shuffle size={18} color={colors.ink} />
            <Text
              style={[styles.actionText, { color: colors.ink }]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {roomy("Amestecă")}
            </Text>
          </Pressable>
        </View>

        <View style={styles.sectionRow}>
          <Text style={[typography.h2, { color: colors.ink }]}>
            {category === "Toate" ? "Toate cântecele" : category}
          </Text>
          <Text style={[typography.label, { color: colors.muted }]}>
            {visible.length} · {totalMinutes(total)}
          </Text>
        </View>

        <View style={styles.list}>
          {visible.map((t) => (
            <SongRow
              key={t.id}
              title={t.title}
              details={`${t.category} · ${t.duration}`}
              tone={t.tone}
              cover={t.cover}
              current={t.id === music.current?.id}
              playing={music.playing}
              onPress={() =>
                music.current?.id === t.id ? music.togglePlay() : music.playTrack(t, { queue: visible, source })
              }
            />
          ))}
        </View>

        <View style={styles.note}>
          <Download size={18} color={colors.cyanDark} />
          <Text style={styles.noteText}>
            Descarcă playlisturile ca să le asculți și fără internet.
          </Text>
        </View>
        </Reveal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing["2xl"], gap: 20 },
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
  actions: { flexDirection: "row", gap: 10 },
  action: {
    flex: 1,
    minHeight: 46,
    paddingHorizontal: 18,
    borderRadius: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  playAll: { backgroundColor: colors.pink },
  shuffle: { backgroundColor: colors.paper, borderWidth: 1.5, borderColor: colors.border },
  // Pe Android, cu text mărit din setări, eticheta se strânge puțin în loc să piardă un cuvânt.
  actionText: { ...typography.buttonSmall, fontSize: 15, lineHeight: 20, flexShrink: 1 },
  pressed: { transform: [{ scale: 0.97 }] },
  sectionRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  list: { gap: spacing.xs },
  note: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.cyanSoft,
  },
  noteText: { ...typography.body, fontSize: 13, lineHeight: 18, color: colors.ink, flex: 1 },
});
