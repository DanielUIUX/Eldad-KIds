// Cardul roz „Continuă să asculți” (Figma: hContinue). Apare doar când există un cântec în player.
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Headphones, Heart, Pause, Play, SkipBack, SkipForward, Timer } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { SleepSheet, sleepLabel } from "@/components/sleep-sheet";
import { useMusicPlayer } from "@/context/music-player";
import { useFavorite } from "@/context/favorites";
import { formatTime } from "@/data/music";
import { colors, typography } from "@/theme";

const W70 = "rgba(255,255,255,0.9)";

export function ContinueListening() {
  const music = useMusicPlayer();
  const [favorite, toggleFavorite] = useFavorite("song", music.current?.id);
  const [barWidth, setBarWidth] = useState(0);
  const [sleepOpen, setSleepOpen] = useState(false);
  const track = music.current;
  if (!track) return null;

  // Temporizatorul e același ca în playerul mare: cât merge, apare sus, lângă „Se redă”.
  const sleep = sleepLabel(music.sleep, music.sleepMinutesLeft);
  const progress = music.duration > 0 ? Math.min(1, music.currentTime / music.duration) : 0;

  return (
    <Pressable onPress={() => router.push("/player")} accessibilityRole="button" accessibilityLabel={`${track.title}, deschide playerul`}>
      <LinearGradient colors={[colors.pink, colors.pinkText]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
        {/* Cercurile albe, transparente, din fundal */}
        <View style={[styles.deco, { width: 200, height: 200, top: -80, right: -70, opacity: 0.1 }]} />
        <View style={[styles.deco, { width: 110, height: 110, bottom: -40, left: -40, opacity: 0.07 }]} />

        <View style={styles.head}>
          <View style={styles.pill}>
            <Headphones size={14} color={colors.white} />
            <Text style={styles.pillText}>CONTINUĂ SĂ ASCULȚI</Text>
          </View>
          <Text style={styles.status}>{music.playing ? (sleep ?? "Se redă") : `Pauză la ${formatTime(music.currentTime)}`}</Text>
        </View>

        <View style={styles.track}>
          <View style={styles.cover}>
            {track.cover ? (
              <Image transition={250} source={track.cover} style={StyleSheet.absoluteFill} contentFit="cover" />
            ) : null}
          </View>
          <View style={styles.info}>
            <Text style={styles.title} numberOfLines={2}>
              {track.title}
            </Text>
            <Text style={styles.meta}>
              {track.category.includes("Eldad Kids") ? track.category : `Eldad Kids · ${track.category}`}
            </Text>
          </View>
        </View>

        <View>
          {/* Bara de progres: apasă oriunde pe ea ca să sari în piesă. */}
          <Pressable
            onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}
            onPress={(e) => barWidth && music.seek((e.nativeEvent.locationX / barWidth) * music.duration)}
            accessibilityRole="adjustable"
            accessibilityLabel={`${formatTime(music.currentTime)} din ${formatTime(music.duration)}`}
            style={styles.bar}
          >
            <View style={styles.track6} />
            <View style={[styles.fill, { width: `${progress * 100}%` }]} />
            <View style={[styles.knob, { left: `${progress * 100}%` }]} />
          </Pressable>
          <View style={styles.times}>
            <Text style={styles.time}>{formatTime(music.currentTime)}</Text>
            <Text style={styles.time}>{formatTime(music.duration)}</Text>
          </View>
        </View>

        <View style={styles.controls}>
          <Ghost label={favorite ? "Scoate de la favorite" : "Adaugă la favorite"} onPress={() => toggleFavorite()}>
            <Heart size={22} color={colors.white} fill={favorite ? colors.white : "transparent"} />
          </Ghost>
          <Ghost label="Cântecul anterior" onPress={music.previous}>
            <SkipBack size={22} color={colors.white} fill={colors.white} />
          </Ghost>
          <Pressable
            onPress={music.togglePlay}
            accessibilityRole="button"
            accessibilityLabel={music.playing ? "Pauză" : "Redă"}
            style={({ pressed }) => [styles.play, pressed && { transform: [{ scale: 0.96 }] }]}
          >
            {music.playing ? (
              <Pause size={26} color={colors.pink} fill={colors.pink} />
            ) : (
              <Play size={26} color={colors.pink} fill={colors.pink} style={{ marginLeft: 3 }} />
            )}
          </Pressable>
          <Ghost label="Cântecul următor" onPress={music.next}>
            <SkipForward size={22} color={colors.white} fill={colors.white} />
          </Ghost>
          <Ghost label={sleep ?? "Temporizator"} active={!!music.sleep} onPress={() => setSleepOpen(true)}>
            <Timer size={22} color={colors.white} />
          </Ghost>
        </View>
      </LinearGradient>
      <SleepSheet visible={sleepOpen} onClose={() => setSleepOpen(false)} />
    </Pressable>
  );
}

function Ghost({
  label,
  active,
  onPress,
  children,
}: {
  label: string;
  /** Pornit (de ex. temporizatorul): cerc alb transparent în spate. */
  active?: boolean;
  onPress: () => void;
  children: React.ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.ghost,
        active && { backgroundColor: "rgba(255,255,255,0.25)" },
        pressed && { backgroundColor: "rgba(255,255,255,0.15)" },
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 28, padding: 18, gap: 16, overflow: "hidden" },
  deco: { position: "absolute", borderRadius: 999, backgroundColor: colors.white },
  head: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  pillText: { ...typography.buttonSmall, fontSize: 11, lineHeight: 14, color: colors.white },
  status: { ...typography.label, color: W70 },
  track: { flexDirection: "row", alignItems: "center", gap: 14 },
  cover: {
    width: 88,
    height: 88,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: colors.pinkSoft,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.35)",
  },
  info: { flex: 1, gap: 2 },
  title: { ...typography.h1, fontSize: 24, lineHeight: 26, color: colors.white },
  meta: { ...typography.body, fontSize: 14, color: W70 },
  bar: { height: 20, justifyContent: "center" },
  track6: { height: 6, borderRadius: 3, backgroundColor: "rgba(255,255,255,0.3)" },
  fill: { position: "absolute", left: 0, height: 6, borderRadius: 3, backgroundColor: colors.white },
  knob: {
    position: "absolute",
    width: 14,
    height: 14,
    marginLeft: -7,
    borderRadius: 7,
    backgroundColor: colors.white,
  },
  times: { flexDirection: "row", justifyContent: "space-between", marginTop: 2 },
  time: { ...typography.caption, fontFamily: typography.label.fontFamily, color: W70 },
  controls: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  ghost: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  play: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
});
