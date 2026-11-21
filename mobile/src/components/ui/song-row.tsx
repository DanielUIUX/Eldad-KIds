import { Image } from "expo-image";
import { Music, Pause, Play } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, sizes, spacing, Tone, tones, typography } from "@/theme";

type Props = {
  title: string;
  /** Rândul mic de sub titlu, ex. „Eldad Kids · 2:52”. */
  details: string;
  tone?: Tone;
  /** Coperta reală. Fără ea se folosește blocul colorat cu iconiță. */
  cover?: number | string;
  /** Cântecul încărcat în player: rândul primește fundal pink-soft. */
  current?: boolean;
  /** Se aude acum (butonul arată pauză). */
  playing?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
};

/** Song Row din Figma (componenta 3:2): 68 px, copertă 52 px, buton play roz de 40 px. */
export function SongRow({ title, details, tone = "pink", cover, current, playing, onPress, onLongPress }: Props) {
  const t = tones[tone];
  const showPause = current && playing;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityLabel={showPause ? `Pauză ${title}` : `Redă ${title}`}
      accessibilityState={{ selected: !!current }}
      style={({ pressed }) => [
        styles.row,
        current && styles.rowCurrent,
        pressed && !current && { backgroundColor: colors.soft },
      ]}
    >
      <View style={[styles.cover, { backgroundColor: t.soft }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {cover ? (
          <Image source={cover} style={StyleSheet.absoluteFill} contentFit="cover" transition={150} />
        ) : (
          <Music size={24} color={t.main} />
        )}
      </View>

      <View style={styles.text}>
        <Text style={[typography.cardTitle, { color: colors.ink }]} numberOfLines={1}>
          {title}
        </Text>
        <Text style={[styles.details, { color: current ? colors.pinkText : colors.muted }]} numberOfLines={1}>
          {current ? (playing ? "Se redă" : "Pe pauză") : details}
        </Text>
      </View>

      <View style={styles.play}>
        {showPause ? (
          <Pause size={18} color={colors.white} fill={colors.white} />
        ) : (
          <Play size={18} color={colors.white} fill={colors.white} style={styles.playIcon} />
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: sizes.songRow,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingLeft: spacing.sm,
    paddingRight: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.paper,
  },
  rowCurrent: {
    backgroundColor: colors.pinkSoft,
    borderColor: colors.pinkSoft,
  },
  cover: {
    width: 52,
    height: 52,
    borderRadius: 14,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  text: { flex: 1, gap: 2 },
  details: {
    ...typography.caption,
    fontSize: 13,
  },
  play: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.pink,
    alignItems: "center",
    justifyContent: "center",
  },
  // Triunghiul play pare descentrat optic; îl mutăm puțin spre dreapta.
  playIcon: { marginLeft: 2 },
});
