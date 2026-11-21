import { Music, Pause, Play } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, sizes, spacing, Tone, tones, typography } from "@/theme";

type Props = {
  title: string;
  details: string;
  tone?: Tone;
  /** Cântecul care se redă acum: rândul primește fundal pink-soft. */
  playing?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
};

/** Song Row din Figma: 68 px, copertă de 52 px în culoarea tonului, buton play de 40 px. */
export function SongRow({ title, details, tone = "pink", playing, onPress, onLongPress }: Props) {
  const t = tones[tone];

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityLabel={playing ? `${title}, se redă` : `Redă ${title}`}
      style={({ pressed }) => [
        styles.row,
        playing && { backgroundColor: colors.pinkSoft },
        pressed && !playing && { backgroundColor: colors.soft },
      ]}
    >
      <View style={[styles.cover, { backgroundColor: t.soft }]}>
        <Music size={24} color={t.dark} />
      </View>

      <View style={styles.text}>
        <Text style={[typography.cardTitle, styles.title]} numberOfLines={1}>
          {title}
        </Text>
        <Text style={[typography.caption, { color: playing ? colors.pinkText : colors.muted }]} numberOfLines={1}>
          {playing ? "Se redă" : details}
        </Text>
      </View>

      <View style={[styles.play, { backgroundColor: playing ? colors.pink : colors.pinkSoft }]}>
        {playing ? (
          <Pause size={18} color={colors.white} fill={colors.white} />
        ) : (
          <Play size={18} color={colors.pinkText} fill={colors.pinkText} style={styles.playIcon} />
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
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderRadius: radius.lg,
  },
  cover: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  text: { flex: 1, gap: 2 },
  title: { color: colors.ink },
  play: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  // Triunghiul play pare descentrat optic; îl mutăm puțin spre dreapta.
  playIcon: { marginLeft: 2 },
});
