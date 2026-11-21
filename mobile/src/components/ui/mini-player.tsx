import { Music, Pause, Play, X } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, sizes, spacing, Tone, tones, typography } from "@/theme";

type Props = {
  title: string;
  details: string;
  tone?: Tone;
  playing: boolean;
  /** Tap pe player: deschide Muzică. */
  onPress?: () => void;
  onTogglePlay?: () => void;
  /** X: oprește redarea și ascunde playerul. */
  onClose?: () => void;
};

/** Mini Player din Figma: 60 px, fundal ink, stă deasupra tab bar-ului cât rulează audio. */
export function MiniPlayer({ title, details, tone = "pink", playing, onPress, onTogglePlay, onClose }: Props) {
  const t = tones[tone];

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, deschide Muzică`}
      style={styles.player}
    >
      <View style={[styles.cover, { backgroundColor: t.soft }]}>
        <Music size={20} color={t.dark} />
      </View>

      <View style={styles.text}>
        <Text style={[typography.label, { color: colors.white }]} numberOfLines={1}>
          {title}
        </Text>
        <Text style={[typography.caption, { color: colors.border }]} numberOfLines={1}>
          {details}
        </Text>
      </View>

      <Pressable
        onPress={onTogglePlay}
        accessibilityRole="button"
        accessibilityLabel={playing ? "Pauză" : `Redă ${title}`}
        style={styles.iconButton}
      >
        {playing ? (
          <Pause size={22} color={colors.white} fill={colors.white} />
        ) : (
          <Play size={22} color={colors.white} fill={colors.white} />
        )}
      </Pressable>

      <Pressable
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="Oprește redarea"
        style={styles.iconButton}
      >
        <X size={20} color={colors.border} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  player: {
    minHeight: sizes.miniPlayer,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingLeft: spacing.sm,
    paddingRight: spacing["2xs"],
    borderRadius: radius.lg,
    backgroundColor: colors.ink,
  },
  cover: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  text: { flex: 1, gap: 1 },
  // 44 × 44: ținta minimă de atingere, chiar dacă iconița e mai mică.
  iconButton: {
    width: sizes.touchMin,
    height: sizes.touchMin,
    alignItems: "center",
    justifyContent: "center",
  },
});
