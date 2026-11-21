// Video (Figma 65:11258, construit în plugin de buildVideo): videoclipul nou mare, apoi
// „Cântece animate” și „Cu echipa Eldad Kids”, cardul canalului YouTube și nota pentru părinți.
// Videoclipurile se văd în aplicație (ecranul /video/[id]).
import { Image } from "expo-image";
import { router } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { ArrowUpRight, Play, Search, ShieldCheck } from "lucide-react-native";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Reveal, VideoSkeleton } from "@/components/reveal";
import { NoInternet } from "@/components/offline";
import { Chip } from "@/components/ui";
import { useKidAccess } from "@/context/kid-mode";
import { shortDate, Video, videos, YOUTUBE_CHANNEL } from "@/data/videos";
import { colors, spacing, typography } from "@/theme";
import { useOnline } from "@/utils/connection";

const FILTERS = [
  { label: "Toate", group: null },
  { label: "Cântece animate", group: "animat" },
  { label: "Cu echipa Eldad Kids", group: "echipa" },
] as const;

function openVideo(v: Video) {
  router.push({ pathname: "/video/[id]", params: { id: v.youtubeId } });
}

export default function VideoScreen() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>(FILTERS[0]);
  const featured = videos[0]; // cel mai nou
  const { kid } = useKidAccess();
  const online = useOnline();
  const sections = FILTERS.slice(1).filter((f) => !filter.group || f.group === filter.group);

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={[typography.label, { color: colors.muted }]}>Cântece animate și clipuri</Text>
            <Text style={styles.title}>Video</Text>
          </View>
          <Pressable
            onPress={() => router.push({ pathname: "/cautare", params: { kind: "video" } })}
            accessibilityRole="button"
            accessibilityLabel="Caută"
            style={({ pressed }) => [styles.iconBtn, pressed && { backgroundColor: colors.soft }]}
          >
            <Search size={22} color={colors.ink} />
          </Pressable>
        </View>

        {/* Fără internet videoclipurile nu pot rula: arătăm ce merge și fără internet. */}
        {!online ? (
          <NoInternet what="Videoclipurile au" />
        ) : (
        <Reveal id="video" skeleton={<VideoSkeleton />} gap={20}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.bleed}
          contentContainerStyle={styles.chips}
        >
          {FILTERS.map((f) => (
            <Chip key={f.label} label={f.label} active={f === filter} onPress={() => setFilter(f)} />
          ))}
        </ScrollView>

        {/* Videoclipul nou, mare */}
        <Pressable
          onPress={() => openVideo(featured)}
          accessibilityRole="button"
          accessibilityLabel={`Nou: ${featured.title}, ${featured.kind}`}
          style={({ pressed }) => [styles.feature, pressed && styles.pressed]}
        >
          <View style={styles.featureThumb}>
            <Image source={featured.thumbnail} style={StyleSheet.absoluteFill} contentFit="cover" transition={250} />
            <View style={styles.bigPlay}>
              <Play size={27} color={colors.pink} fill={colors.pink} style={{ marginLeft: 4 }} />
            </View>
          </View>
          <View style={styles.featureInfo}>
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>NOU · {featured.kind}</Text>
            </View>
            <Text style={styles.featureTitle}>{featured.title}</Text>
            <Text style={[typography.body, { fontSize: 14, color: colors.border }]}>{featured.description}</Text>
            <Text style={[typography.caption, { fontFamily: typography.label.fontFamily, color: colors.border }]}>
              Publicat pe {featured.published}
            </Text>
          </View>
        </Pressable>

        {sections.map((sec) => {
          const list = videos.filter((v) => v.group === sec.group);
          return (
            <View key={sec.label} style={styles.section}>
              <View style={styles.sectionRow}>
                <Text style={[typography.h2, { color: colors.ink }]}>{sec.label}</Text>
                <Text style={[typography.label, { color: colors.muted }]}>{list.length}</Text>
              </View>
              <View style={styles.row}>
                {list.map((v) => (
                  <Pressable
                    key={v.youtubeId}
                    onPress={() => openVideo(v)}
                    accessibilityRole="button"
                    accessibilityLabel={`${v.title}, ${v.kind}`}
                    style={({ pressed }) => [styles.card, pressed && styles.pressed]}
                  >
                    <View style={styles.thumb}>
                      <Image source={v.thumbnail} style={StyleSheet.absoluteFill} contentFit="cover" transition={250} />
                      <View style={styles.play}>
                        <Play size={15} color={colors.pink} fill={colors.pink} style={{ marginLeft: 2 }} />
                      </View>
                    </View>
                    <Text style={styles.cardTitle} numberOfLines={2}>
                      {v.title}
                    </Text>
                    <Text style={[typography.caption, { color: colors.muted }]}>
                      {v.kind} · {shortDate(v.published)}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          );
        })}

        {/* Canalul YouTube: iese din aplicație (marcat cu săgeată). Nu apare în modul copil. */}
        {!kid && (
        <Pressable
          onPress={() => WebBrowser.openBrowserAsync(YOUTUBE_CHANNEL)}
          accessibilityRole="link"
          accessibilityLabel="Toate videoclipurile pe YouTube. Se deschide în afara aplicației"
          style={({ pressed }) => [styles.yt, pressed && styles.pressed]}
        >
          <View style={styles.ytIcon}>
            <Play size={20} color={colors.pink} fill={colors.pink} style={{ marginLeft: 2 }} />
          </View>
          <View style={styles.flex}>
            <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink }]}>
              Toate videoclipurile pe YouTube
            </Text>
            <Text style={[typography.caption, { color: colors.muted }]}>
              @EldadKids · videoclipurile noi apar pe canal
            </Text>
          </View>
          <ArrowUpRight size={20} color={colors.pinkText} />
        </Pressable>
        )}

        <View style={styles.note}>
          <ShieldCheck size={20} color={colors.cyanDark} />
          <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.ink, flex: 1 }]}>
            Videoclipurile se văd aici, în aplicație. Linkurile marcate cu săgeată deschid YouTube, în afara aplicației.
          </Text>
        </View>
        </Reveal>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing["2xl"], gap: 20 },
  flex: { flex: 1, gap: 2 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  title: { ...typography.display, fontSize: 34, lineHeight: 40, color: colors.ink },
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
  feature: { borderRadius: 26, overflow: "hidden", backgroundColor: colors.ink },
  featureThumb: {
    aspectRatio: 16 / 9,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.violetSoft,
  },
  bigPlay: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  featureInfo: { paddingHorizontal: 18, paddingVertical: 16, gap: 6, alignItems: "flex-start" },
  newBadge: { borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: colors.yellow },
  newBadgeText: { ...typography.buttonSmall, fontSize: 11, lineHeight: 14, color: colors.ink },
  featureTitle: { ...typography.h1, fontSize: 26, lineHeight: 29, color: colors.white },
  section: { gap: spacing.md },
  sectionRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  row: { flexDirection: "row", gap: 12 },
  card: { flex: 1, gap: 8 },
  thumb: {
    aspectRatio: 16 / 9,
    borderRadius: 16,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.violetSoft,
  },
  play: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: { ...typography.buttonSmall, fontSize: 15, lineHeight: 20, color: colors.ink },
  yt: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 20,
    backgroundColor: colors.pinkSoft,
  },
  ytIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  note: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 18,
    backgroundColor: colors.cyanSoft,
  },
});
