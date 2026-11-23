// Video (Figma 65:11258, construit în plugin de buildVideo): videoclipul nou mare, apoi
// „Cântece animate” și „Cu echipa Eldad Kids”, cardul canalului YouTube și nota pentru părinți.
// Videoclipurile se văd în aplicație (ecranul /video/[id]).
import { Image } from "expo-image";
import { router } from "expo-router";
import { ArrowUpRight, Heart, Play, Search, Shield } from "lucide-react-native";
import { useState, useEffect } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { openExternal } from "@/utils/external";
import { Reveal, VideoSkeleton } from "@/components/reveal";
import { NoInternet } from "@/components/offline";
import { Chip } from "@/components/ui";
import { useFavorite } from "@/context/favorites";
import { useKidAccess } from "@/context/kid-mode";
import { shortDate, syncVideos, useVideos, Video, YOUTUBE_CHANNEL } from "@/data/videos";
import { colors, spacing, typography } from "@/theme";
import { useOnline } from "@/utils/connection";

const FILTERS = [
  { label: "Toate", group: null, sub: "" },
  { label: "Cântece animate", group: "animat", sub: "Povești biblice cântate" },
  { label: "Cu echipa Eldad Kids", group: "echipa", sub: "Videoclipuri oficiale" },
  { label: "Colinde", group: "colind", sub: "De Crăciun" },
] as const;

// Culori din Figma care nu sunt în temă: cardul închis de pe „ink” și roșul YouTube.
const DARK = "#24242C";
const YOUTUBE_RED = "#FF0033";

function openVideo(v: Video) {
  router.push({ pathname: "/video/[id]", params: { id: v.youtubeId } });
}

export default function VideoScreen() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>(FILTERS[0]);
  // Lista vine din aplicație + playlistul YouTube; la deschiderea tabului o reîmprospătăm.
  const videos = useVideos();
  useEffect(() => {
    syncVideos();
  }, []);
  const featured = videos[0]; // cel mai nou
  const [favorite, toggleFavorite] = useFavorite("video", featured.youtubeId);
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
        <Reveal id="video" skeleton={<VideoSkeleton />} gap={22}>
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
        <View style={styles.feature}>
          <Pressable
            onPress={() => openVideo(featured)}
            accessibilityRole="button"
            accessibilityLabel={`Nou: ${featured.title}, ${featured.kind}`}
            style={({ pressed }) => pressed && styles.dimmed}
          >
            <View style={styles.featureThumb}>
              <Image source={featured.thumbnail} style={StyleSheet.absoluteFill} contentFit="cover" transition={250} />
              <View style={styles.bigPlay}>
                <Play size={29} color={colors.pink} fill={colors.pink} style={{ marginLeft: 4 }} />
              </View>
            </View>
            <View style={styles.featureInfo}>
              <View style={styles.tags}>
                <View style={[styles.tag, { backgroundColor: colors.yellow }]}>
                  <Text style={[styles.tagText, { color: colors.ink }]}>NOU</Text>
                </View>
                <View style={[styles.tag, { backgroundColor: DARK }]}>
                  <Text style={[styles.tagText, { color: colors.paper }]}>{featured.kind}</Text>
                </View>
              </View>
              <Text style={styles.featureTitle}>{featured.title}</Text>
              <Text style={[typography.body, { fontSize: 14, lineHeight: 20, color: colors.border }]}>
                {featured.description}
              </Text>
            </View>
          </Pressable>
          <View style={styles.featureActions}>
            <Pressable
              onPress={() => openVideo(featured)}
              accessibilityRole="button"
              accessibilityLabel={`Urmărește ${featured.title}`}
              style={({ pressed }) => [styles.watch, pressed && styles.pressed]}
            >
              <Play size={18} color={colors.paper} fill={colors.paper} />
              <Text style={styles.watchText}>Urmărește</Text>
            </Pressable>
            <Pressable
              onPress={() => toggleFavorite()}
              accessibilityRole="button"
              accessibilityLabel="Adaugă la favorite"
              accessibilityState={{ selected: favorite }}
              style={({ pressed }) => [styles.featureFav, pressed && styles.pressed]}
            >
              <Heart size={20} color={colors.paper} fill={favorite ? colors.paper : "transparent"} />
            </Pressable>
            <View style={{ flex: 1 }} />
            <Text style={styles.featureDate}>{shortDate(featured.published)}</Text>
          </View>
        </View>

        {sections.map((sec) => {
          const list = videos.filter((v) => v.group === sec.group);
          // O secțiune fără videoclipuri (de ex. Colinde, când playlistul nu are) nu apare.
          if (!list.length) return null;
          return (
            <View key={sec.label} style={styles.section}>
              <View style={styles.sectionRow}>
                <Text style={[typography.h2, { color: colors.ink }]}>{sec.label}</Text>
                <Text style={styles.sectionSub}>{sec.sub}</Text>
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.bleed}
                contentContainerStyle={styles.row}
              >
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
              </ScrollView>
            </View>
          );
        })}

        {/* Canalul YouTube: iese din aplicație (marcat cu săgeată). Nu apare în modul copil. */}
        {!kid && (
        <Pressable
          onPress={() => openExternal(YOUTUBE_CHANNEL)}
          accessibilityRole="link"
          accessibilityLabel="Canalul Eldad Kids. Toate videoclipurile, pe YouTube. Se deschide în afara aplicației"
          style={({ pressed }) => [styles.yt, pressed && styles.pressed]}
        >
          <View style={styles.ytIcon}>
            <Play size={20} color={colors.paper} fill={colors.paper} style={{ marginLeft: 2 }} />
          </View>
          <View style={styles.flex}>
            <Text style={[typography.buttonSmall, { fontSize: 15, lineHeight: 20, color: colors.ink }]}>
              Canalul Eldad Kids
            </Text>
            <Text style={[typography.caption, { color: colors.muted }]}>
              Toate videoclipurile, pe YouTube · se deschide în afara aplicației
            </Text>
          </View>
          <ArrowUpRight size={20} color={colors.ink} />
        </Pressable>
        )}

        <View style={styles.note}>
          <Shield size={20} color={colors.cyanDark} />
          <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.ink, flex: 1 }]}>
            Videoclipurile rulează aici, în aplicație. Doar linkurile marcate cu săgeată deschid YouTube.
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
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing["2xl"], gap: 22 },
  flex: { flex: 1, gap: 2 },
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
  dimmed: { opacity: 0.85 },
  feature: { borderRadius: 28, overflow: "hidden", backgroundColor: colors.ink },
  featureThumb: {
    aspectRatio: 16 / 9,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.violetSoft,
  },
  bigPlay: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  featureInfo: { paddingHorizontal: 18, paddingTop: 18, gap: 8 },
  tags: { flexDirection: "row", gap: 6 },
  tag: { borderRadius: 10, paddingHorizontal: 9, paddingVertical: 4 },
  tagText: { ...typography.buttonSmall, fontSize: 12, lineHeight: 16 },
  featureTitle: { ...typography.h1, fontSize: 30, lineHeight: 32, color: colors.paper },
  featureActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 18,
  },
  watch: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: 24,
    backgroundColor: colors.pink,
  },
  watchText: { ...typography.buttonSmall, fontSize: 15, lineHeight: 20, color: colors.paper },
  featureFav: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: DARK,
    alignItems: "center",
    justifyContent: "center",
  },
  featureDate: { ...typography.label, fontSize: 12, lineHeight: 16, color: colors.border },
  section: { gap: 22 },
  sectionRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sectionSub: { ...typography.label, fontSize: 12, lineHeight: 16, color: colors.muted },
  row: { flexDirection: "row", gap: 12, paddingHorizontal: spacing.xl },
  card: { width: 250, gap: 8 },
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
    borderRadius: 22,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.border,
  },
  ytIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: YOUTUBE_RED,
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
