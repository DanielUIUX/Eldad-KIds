// „Cântece noi” (Figma: hSongs): coperți mari de 148 px, cu buton play alb.
import { Image } from "expo-image";
import { router } from "expo-router";
import { Music, Pause, Play } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Carousel } from "@/components/home/carousel";
import { SectionHeader } from "@/components/home/section-header";
import { useMusicPlayer } from "@/context/music-player";
import { colors, spacing, tones, typography } from "@/theme";

/** Cântecele din Figma, în aceeași ordine (după id-urile din src/data/music.ts). */
const NEW_SONG_IDS = [2, 3, 10, 5, 4, 1];

export function NewSongs() {
  const music = useMusicPlayer();
  const list = NEW_SONG_IDS.map((id) => music.tracks.find((t) => t.id === id)!).filter(Boolean);

  return (
    <View style={styles.wrap}>
      <SectionHeader title="Cântece noi" link="Vezi tot" onLink={() => router.navigate("/muzica")} />
      <Carousel itemWidth={148}>
        {list.map((t) => {
          const isCurrent = music.current?.id === t.id;
          const playing = isCurrent && music.playing;
          return (
            <Pressable
              key={t.id}
              onPress={() => music.playTrack(t)}
              accessibilityRole="button"
              accessibilityLabel={playing ? `Pauză ${t.title}` : `Redă ${t.title}`}
              style={({ pressed }) => [styles.card, pressed && { transform: [{ scale: 0.97 }] }]}
            >
              <View style={[styles.cover, { backgroundColor: tones[t.tone].soft }]}>
                {t.cover ? (
                  <Image source={t.cover} style={StyleSheet.absoluteFill} contentFit="cover" transition={250} />
                ) : (
                  <Music size={36} color={t.tone === "pink" ? tones.pink.main : tones[t.tone].dark} />
                )}
                <View style={[styles.play, isCurrent && { backgroundColor: colors.pink }]}>
                  {playing ? (
                    <Pause size={15} color={colors.white} fill={colors.white} />
                  ) : (
                    <Play size={15} color={isCurrent ? colors.white : colors.pink} fill={isCurrent ? colors.white : colors.pink} style={{ marginLeft: 2 }} />
                  )}
                </View>
              </View>
              <Text style={styles.title} numberOfLines={1}>
                {t.title}
              </Text>
              <Text style={[typography.caption, { color: colors.muted }]} numberOfLines={1}>
                {t.category} · {t.duration}
              </Text>
            </Pressable>
          );
        })}
      </Carousel>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.md },
  card: { width: 148, gap: 6 },
  cover: { width: 148, height: 148, borderRadius: 22, overflow: "hidden", alignItems: "center", justifyContent: "center" },
  play: {
    position: "absolute",
    right: 8,
    bottom: 8,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { ...typography.buttonSmall, fontSize: 15, lineHeight: 20, color: colors.ink },
});
