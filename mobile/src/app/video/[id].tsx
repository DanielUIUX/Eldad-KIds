// Player video (Figma 65:11392, construit în plugin de buildPlayer):
// videoclipul rulează în aplicație, apoi etichetele, titlul, descrierea, Favorit,
// „Pe YouTube ↗”, povestea biblică legată și lista „Urmează”.
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { ArrowUpRight, ChevronRight, Heart, Play, WifiOff } from "lucide-react-native";
import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import YoutubePlayer from "react-native-youtube-iframe";

import { Button, TopBar } from "@/components/ui";
import { useKidAccess, useKidMode } from "@/context/kid-mode";
import { useMusicPlayer } from "@/context/music-player";
import { useFavorite } from "@/context/favorites";
import { getStory } from "@/data/stories";
import { getVideo, shortDate, videos, youtubeUrl } from "@/data/videos";
import { colors, spacing, typography } from "@/theme";
import { retryConnection, useOnline } from "@/utils/connection";

export default function VideoPlayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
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

  if (!video) {
    return (
      <SafeAreaView style={[styles.screen, styles.missing]}>
        <Text style={[typography.h2, { color: colors.ink }]}>Nu am găsit videoclipul.</Text>
        <Button label="Înapoi la Video" onPress={() => router.replace("/video")} />
      </SafeAreaView>
    );
  }

  const story = video.storySlug && can("stories") ? getStory(video.storySlug) : undefined;
  const next = videos.filter((v) => v.youtubeId !== video.youtubeId);
  const playerWidth = width - spacing.xl * 2;
  const playerHeight = Math.round((playerWidth * 9) / 16);

  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <TopBar
        title="Video"
        right={
          <Pressable
            onPress={() => toggleFavorite()}
            accessibilityRole="button"
            accessibilityLabel="Adaugă la favorite"
            accessibilityState={{ selected: favorite }}
            style={styles.fav}
          >
            <Heart size={22} color={colors.pink} fill={favorite ? colors.pink : "transparent"} />
          </Pressable>
        }
      />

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
                <Button label="Deschide pe YouTube" onPress={() => WebBrowser.openBrowserAsync(youtubeUrl(video.youtubeId))} />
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

        {/* Titlu și descriere */}
        <View style={styles.titleBlock}>
          <View style={styles.tags}>
            <View style={[styles.tag, { backgroundColor: colors.yellowSoft }]}>
              <Text style={styles.tagText}>{video.kind}</Text>
            </View>
            <View style={[styles.tag, { backgroundColor: colors.soft }]}>
              <Text style={styles.tagText}>{shortDate(video.published)}</Text>
            </View>
          </View>
          <Text style={styles.title}>{video.title}</Text>
          <Text style={[typography.body, { fontSize: 15, lineHeight: 22, color: colors.muted }]}>{video.description}</Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={() => toggleFavorite()}
            accessibilityRole="button"
            accessibilityState={{ selected: favorite }}
            style={[styles.pill, { backgroundColor: colors.pinkSoft }]}
          >
            <Heart size={16} color={colors.pink} fill={favorite ? colors.pink : "transparent"} />
            <Text style={[styles.pillText, { color: colors.pinkText }]}>{favorite ? "La favorite" : "Favorit"}</Text>
          </Pressable>
          {!kid && (
          <Pressable
            onPress={() => WebBrowser.openBrowserAsync(youtubeUrl(video.youtubeId))}
            accessibilityRole="link"
            accessibilityLabel="Pe YouTube. Se deschide în afara aplicației"
            style={[styles.pill, styles.pillOutline]}
          >
            <Text style={[styles.pillText, { color: colors.ink }]}>Pe YouTube</Text>
            <ArrowUpRight size={16} color={colors.ink} />
          </Pressable>
          )}
        </View>

        {/* Povestea biblică cu același subiect */}
        {story && (
          <Pressable
            onPress={() => router.push({ pathname: "/poveste/[slug]", params: { slug: story.slug } })}
            accessibilityRole="button"
            accessibilityLabel={`Citește și povestea ${story.title}`}
            style={styles.storyLink}
          >
            <View style={styles.storyCover}>
              <Image transition={250} source={story.image} style={StyleSheet.absoluteFill} contentFit="cover" />
            </View>
            <View style={styles.flex}>
              <Text style={[typography.label, { fontSize: 12, color: colors.muted }]}>Citește și povestea</Text>
              <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink }]}>{story.title}</Text>
            </View>
            <ChevronRight size={20} color={colors.muted} />
          </Pressable>
        )}

        {/* Urmează */}
        <Text style={[typography.h2, { color: colors.ink }]}>Urmează</Text>
        <View style={styles.list}>
          {next.map((v) => (
            <Pressable
              key={v.youtubeId}
              onPress={() => router.replace({ pathname: "/video/[id]", params: { id: v.youtubeId } })}
              accessibilityRole="button"
              accessibilityLabel={`${v.title}, ${v.kind}`}
              style={({ pressed }) => [styles.nextRow, pressed && { backgroundColor: colors.soft }]}
            >
              <View style={styles.nextThumb}>
                <Image transition={250} source={v.thumbnail} style={StyleSheet.absoluteFill} contentFit="cover" />
                <View style={styles.smallPlay}>
                  <Play size={12} color={colors.pink} fill={colors.pink} style={{ marginLeft: 1 }} />
                </View>
              </View>
              <View style={styles.flex}>
                <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink }]} numberOfLines={2}>
                  {v.title}
                </Text>
                <Text style={[typography.caption, { color: colors.muted }]}>
                  {v.kind} · {shortDate(v.published)}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  missing: { alignItems: "center", justifyContent: "center", gap: 16, padding: 24 },
  flex: { flex: 1, gap: 3 },
  fav: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.paper, alignItems: "center", justifyContent: "center" },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing["2xl"], gap: 18 },
  player: { borderRadius: 22, overflow: "hidden", backgroundColor: colors.ink },
  loading: { ...StyleSheet.absoluteFill, alignItems: "center", justifyContent: "center" },
  playerFallback: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, padding: 16 },
  dim: { ...StyleSheet.absoluteFill, backgroundColor: "rgba(23,23,29,0.6)" },
  titleBlock: { gap: 8 },
  tags: { flexDirection: "row", gap: 6 },
  tag: { borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4 },
  tagText: { ...typography.buttonSmall, fontSize: 12, lineHeight: 16, color: colors.ink },
  title: { ...typography.display, fontSize: 30, lineHeight: 34, color: colors.ink },
  actions: { flexDirection: "row", gap: 10 },
  pill: { flexDirection: "row", alignItems: "center", gap: 8, minHeight: 44, paddingHorizontal: 14, borderRadius: 22 },
  pillOutline: { backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.border },
  pillText: { ...typography.buttonSmall, fontSize: 14 },
  storyLink: { flexDirection: "row", alignItems: "center", gap: 12, padding: 10, borderRadius: 18, backgroundColor: colors.paper },
  storyCover: { width: 56, height: 56, borderRadius: 14, overflow: "hidden", backgroundColor: colors.pinkSoft },
  list: { gap: 10 },
  nextRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 10, borderRadius: 18, backgroundColor: colors.paper },
  nextThumb: {
    width: 120,
    height: 68,
    borderRadius: 12,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.violetSoft,
  },
  smallPlay: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.paper, alignItems: "center", justifyContent: "center" },
});
