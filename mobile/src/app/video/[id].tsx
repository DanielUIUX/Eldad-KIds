// Player video (Figma 65:11392, construit în plugin de buildPlayer):
// videoclipul rulează în aplicație, apoi etichetele, titlul, descrierea, Favorit,
// „Pe YouTube ↗”, povestea biblică legată și lista „Urmează”.
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ArrowUpRight, ChevronLeft, ChevronRight, Heart, Play, WifiOff } from "lucide-react-native";
import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import YoutubePlayer from "react-native-youtube-iframe";

import { openExternal } from "@/utils/external";
import { Button } from "@/components/ui";
import { useKidAccess, useKidMode } from "@/context/kid-mode";
import { useMusicPlayer } from "@/context/music-player";
import { useFavorite } from "@/context/favorites";
import { useActivityTimer } from "@/data/activity";
import { getStory } from "@/data/stories";
import { getVideo, shortDate, useVideos, youtubeUrl } from "@/data/videos";
import { colors, spacing, typography } from "@/theme";
import { retryConnection, useOnline } from "@/utils/connection";

// Ecranul e închis la culoare (fundal „ink”); cardurile de pe el au nuanța asta din Figma.
const DARK = "#24242C";

export default function VideoPlayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const videos = useVideos();
  const video = getVideo(id);
  const music = useMusicPlayer();
  const { width } = useWindowDimensions();
  const [favorite, toggleFavorite] = useFavorite("video", video?.youtubeId);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  // Modul copil: fără linkuri spre YouTube; când expiră timpul, playerul se oprește.
  const { kid, can } = useKidAccess();
  const { timeUp } = useKidMode();
  const online = useOnline();
  // Istoricul activității: se numără doar cât videoclipul chiar rulează.
  const [playing, setPlaying] = useState(false);
  useActivityTimer("video", video?.youtubeId, video?.title ?? "", playing && !timeUp);

  if (!video) {
    return (
      <SafeAreaView style={styles.missing}>
        <Text style={[typography.h2, { color: colors.ink }]}>Nu am găsit videoclipul.</Text>
        <Button label="Înapoi la Video" onPress={() => router.replace("/video")} />
      </SafeAreaView>
    );
  }

  const story = video.storySlug && can("stories") ? getStory(video.storySlug) : undefined;
  // „Urmează”: întâi cele din aceeași grupă, cel mult 8.
  const next = [
    ...videos.filter((v) => v.youtubeId !== video.youtubeId && v.group === video.group),
    ...videos.filter((v) => v.youtubeId !== video.youtubeId && v.group !== video.group),
  ].slice(0, 8);
  const playerWidth = width; // pe toată lățimea ecranului
  const playerHeight = Math.round((playerWidth * 9) / 16);

  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <StatusBar style="light" />
      {/* Bara de sus, pe fundal închis */}
      <View style={styles.topBar}>
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
          accessibilityRole="button"
          accessibilityLabel="Înapoi"
          style={({ pressed }) => [styles.roundBtn, pressed && styles.dimmed]}
        >
          <ChevronLeft size={22} color={colors.paper} />
        </Pressable>
        <Text style={styles.topTitle} numberOfLines={1}>
          Video
        </Text>
        <Pressable
          onPress={() => toggleFavorite()}
          accessibilityRole="button"
          accessibilityLabel="Adaugă la favorite"
          accessibilityState={{ selected: favorite }}
          style={({ pressed }) => [styles.roundBtn, pressed && styles.dimmed]}
        >
          <Heart size={20} color={colors.pink} fill={favorite ? colors.pink : "transparent"} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Playerul */}
        <View style={[styles.player, { height: playerHeight }]}>
          {kid && timeUp ? (
            <Image transition={250} source={video.thumbnail} style={StyleSheet.absoluteFill} contentFit="cover" />
          ) : !online ? (
            // Fără internet: imaginea videoclipului și „Reîncearcă”; playerul pornește singur când revine.
            <View style={styles.playerFallback}>
              <Image transition={250} source={video.thumbnail} style={StyleSheet.absoluteFill} contentFit="cover" />
              <View style={styles.dim} />
              <WifiOff size={28} color={colors.white} />
              <Text style={[typography.label, { color: colors.white, textAlign: "center" }]}>
                Ai nevoie de internet ca să vezi videoclipul.
              </Text>
              <Button label="Reîncearcă" variant="secondary" onPress={() => retryConnection()} />
            </View>
          ) : failed ? (
            <View style={styles.playerFallback}>
              <Image transition={250} source={video.thumbnail} style={StyleSheet.absoluteFill} contentFit="cover" />
              <View style={styles.dim} />
              <Text style={[typography.label, { color: colors.white, textAlign: "center" }]}>
                {kid ? "Videoclipul nu poate rula acum. Alege altul." : "Videoclipul nu poate rula aici. Îl poți vedea pe YouTube."}
              </Text>
              {!kid && (
                <Button label="Deschide pe YouTube" onPress={() => openExternal(youtubeUrl(video.youtubeId))} />
              )}
            </View>
          ) : (
            <>
              <YoutubePlayer
                key={video.youtubeId}
                height={playerHeight}
                width={playerWidth}
                videoId={video.youtubeId}
                initialPlayerParams={{ rel: false, modestbranding: true }}
                onReady={() => setReady(true)}
                onError={() => setFailed(true)}
                onChangeState={(state: string) => {
                  if (state === "playing") setPlaying(true);
                  else if (state === "paused" || state === "ended" || state === "unstarted") setPlaying(false);
                  // Muzica se oprește cât rulează videoclipul.
                  if (state === "playing" && music.playing) music.togglePlay();
                }}
              />
              {!ready && (
                <View style={styles.loading} pointerEvents="none">
                  <Image transition={250} source={video.thumbnail} style={StyleSheet.absoluteFill} contentFit="cover" />
                  <ActivityIndicator color={colors.white} size="large" />
                </View>
              )}
            </>
          )}
        </View>

        <View style={styles.details}>
          <View style={styles.tags}>
            <View style={[styles.tag, { backgroundColor: colors.yellow }]}>
              <Text style={[styles.tagText, { color: colors.ink }]}>{video.kind}</Text>
            </View>
            <View style={[styles.tag, { backgroundColor: DARK }]}>
              <Text style={[styles.tagText, { color: colors.paper }]}>{shortDate(video.published)}</Text>
            </View>
          </View>
          <Text style={styles.title}>{video.title}</Text>
          <Text style={[typography.body, { fontSize: 15, lineHeight: 22, color: colors.border }]}>{video.description}</Text>

          <View style={styles.actions}>
            <Pressable
              onPress={() => toggleFavorite()}
              accessibilityRole="button"
              accessibilityState={{ selected: favorite }}
              hitSlop={{ top: 2, bottom: 2 }}
              style={[styles.pill, { backgroundColor: colors.pink }]}
            >
              <Heart size={16} color={colors.paper} fill={favorite ? colors.paper : "transparent"} />
              <Text style={styles.pillText}>{favorite ? "La favorite" : "Favorit"}</Text>
            </Pressable>
            {!kid && (
              <Pressable
                onPress={() => openExternal(youtubeUrl(video.youtubeId))}
                accessibilityRole="link"
                accessibilityLabel="Pe YouTube. Se deschide în afara aplicației"
                hitSlop={{ top: 2, bottom: 2 }}
                style={[styles.pill, { backgroundColor: DARK }]}
              >
                <Text style={styles.pillText}>Pe YouTube</Text>
                <ArrowUpRight size={16} color={colors.paper} />
              </Pressable>
            )}
          </View>

          {/* Povestea biblică cu același subiect */}
          {story && (
            <Pressable
              onPress={() => router.push({ pathname: "/poveste/[slug]", params: { slug: story.slug } })}
              accessibilityRole="button"
              accessibilityLabel={`Citește și povestea ${story.title}`}
              style={({ pressed }) => [styles.storyLink, pressed && styles.dimmed]}
            >
              <View style={styles.storyCover}>
                <Image transition={250} source={story.image} style={StyleSheet.absoluteFill} contentFit="cover" />
              </View>
              <View style={styles.storyText}>
                <Text style={styles.storyEyebrow}>CITEȘTE ȘI POVESTEA</Text>
                <Text style={[typography.buttonSmall, { fontSize: 15, lineHeight: 20, color: colors.paper }]}>{story.title}</Text>
              </View>
              <ChevronRight size={20} color={colors.border} />
            </Pressable>
          )}

          {/* Urmează */}
          <Text style={[typography.h2, { color: colors.paper }]}>Urmează</Text>
          <View style={styles.list}>
            {next.map((v) => (
              <Pressable
                key={v.youtubeId}
                onPress={() => router.replace({ pathname: "/video/[id]", params: { id: v.youtubeId } })}
                accessibilityRole="button"
                accessibilityLabel={`${v.title}, ${v.kind}`}
                style={({ pressed }) => [styles.nextRow, pressed && styles.dimmed]}
              >
                <View style={styles.nextThumb}>
                  <Image transition={250} source={v.thumbnail} style={StyleSheet.absoluteFill} contentFit="cover" />
                  <View style={styles.smallPlay}>
                    <Play size={12} color={colors.pink} fill={colors.pink} style={{ marginLeft: 1 }} />
                  </View>
                </View>
                <View style={styles.flex}>
                  <Text style={[typography.buttonSmall, { fontSize: 15, lineHeight: 20, color: colors.paper }]} numberOfLines={2}>
                    {v.title}
                  </Text>
                  <Text style={[typography.caption, { color: colors.border }]}>
                    {v.kind} · {shortDate(v.published)}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.ink },
  missing: { flex: 1, backgroundColor: colors.warm, alignItems: "center", justifyContent: "center", gap: 16, padding: 24 },
  flex: { flex: 1, gap: 3 },
  dimmed: { opacity: 0.7 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xs,
    paddingBottom: 18,
  },
  roundBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: DARK, alignItems: "center", justifyContent: "center" },
  topTitle: { ...typography.display, fontSize: 20, lineHeight: 26, color: colors.paper },
  content: { paddingBottom: 40, gap: 18 },
  player: { overflow: "hidden", backgroundColor: colors.ink },
  loading: { ...StyleSheet.absoluteFill, alignItems: "center", justifyContent: "center" },
  playerFallback: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, padding: 16 },
  dim: { ...StyleSheet.absoluteFill, backgroundColor: "rgba(23,23,29,0.6)" },
  details: { paddingHorizontal: spacing.xl, gap: 16 },
  tags: { flexDirection: "row", gap: 6 },
  tag: { borderRadius: 10, paddingHorizontal: 9, paddingVertical: 4 },
  tagText: { ...typography.buttonSmall, fontSize: 12, lineHeight: 16 },
  title: { ...typography.display, fontSize: 32, lineHeight: 34, color: colors.paper },
  actions: { flexDirection: "row", gap: 10 },
  pill: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 16, paddingVertical: 11, borderRadius: 22 },
  pillText: { ...typography.buttonSmall, fontSize: 14, lineHeight: 19, color: colors.paper },
  storyLink: { flexDirection: "row", alignItems: "center", gap: 12, padding: 10, borderRadius: 20, backgroundColor: DARK },
  storyCover: { width: 60, height: 60, borderRadius: 14, overflow: "hidden", backgroundColor: colors.pinkSoft },
  storyText: { flex: 1, gap: 2 },
  storyEyebrow: { ...typography.buttonSmall, fontSize: 11, lineHeight: 15, color: colors.yellow },
  list: { gap: 12 },
  nextRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  nextThumb: {
    width: 132,
    height: 74,
    borderRadius: 14,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.violetSoft,
  },
  smallPlay: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.paper, alignItems: "center", justifyContent: "center" },
});
