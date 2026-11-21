import { Image } from "expo-image";
import { ChevronUp, Moon, Music, Pause, Play, X } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, sizes, spacing, Tone, tones, typography } from "@/theme";

type Props = {
  title: string;
  /** Ex. „Eldad Kids · 1:09 / 4:30”. */
  details: string;
  tone?: Tone;
  cover?: number | string;
  playing: boolean;
  /** Tap pe player: deschide playerul mare. */
  onPress?: () => void;
  onTogglePlay?: () => void;
  /** X: oprește redarea și ascunde playerul. */
  onClose?: () => void;
  /** Temporizatorul de somn, ex. „12 min” (lipsește când e oprit). */
  sleepBadge?: string;
};

/** Mini Player din Figma (componenta 14:269): 60 px, fundal ink, deasupra tab bar-ului. */
export function MiniPlayer({ title, details, tone = "pink", cover, playing, onPress, onTogglePlay, onClose, sleepBadge }: Props) {
  const t = tones[tone];

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, deschide playerul`}
      style={styles.player}
    >
      <View style={[styles.cover, { backgroundColor: t.soft }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {cover ? (
          <Image transition={250} source={cover} style={StyleSheet.absoluteFill} contentFit="cover" />
        ) : (
          <Music size={20} color={t.dark} />
        )}
      </View>

      <View style={styles.text}>
        {/* Săgeata în sus arată că, apăsând pe player, se deschide playerul mare. */}
        <View style={styles.titleRow}>
          <Text style={[styles.title, styles.flexShrink]} numberOfLines={1}>
            {title}
          </Text>
          <ChevronUp size={16} color={colors.border} strokeWidth={2.6} />
        </View>
        <Text style={[typography.caption, styles.details]} numberOfLines={1}>
          {details}
        </Text>
      </View>

      {sleepBadge ? (
        <View style={styles.badge} accessibilityLabel={`Temporizator: ${sleepBadge}`}>
          <Moon size={12} color={colors.violetDark} fill={colors.violetDark} />
          <Text style={styles.badgeText}>{sleepBadge}</Text>
        </View>
      ) : null}

      <Pressable
        onPress={onTogglePlay}
        accessibilityRole="button"
        accessibilityLabel={playing ? "Pauză" : `Redă ${title}`}
        hitSlop={2}
        style={({ pressed }) => [styles.playButton, pressed && { opacity: 0.8 }]}
      >
        {playing ? (
          <Pause size={18} color={colors.ink} fill={colors.ink} />
        ) : (
          <Play size={18} color={colors.ink} fill={colors.ink} style={{ marginLeft: 2 }} />
        )}
      </Pressable>

      <Pressable
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="Oprește redarea"
        style={styles.close}
      >
        <X size={18} color={colors.muted} strokeWidth={2.4} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  player: {
    minHeight: sizes.miniPlayer,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingLeft: spacing.sm,
    paddingRight: spacing["2xs"],
    borderRadius: radius.md,
    backgroundColor: colors.ink,
  },
  cover: {
    width: 44,
    height: 44,
    borderRadius: 10,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  text: { flex: 1, gap: 1 },
  title: {
    ...typography.buttonSmall, // Nunito ExtraBold
    fontSize: 15,
    lineHeight: 20,
    color: colors.white,
  },
  details: { color: colors.border },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  flexShrink: { flexShrink: 1 },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: colors.violetSoft,
  },
  badgeText: { ...typography.buttonSmall, fontSize: 12, lineHeight: 15, color: colors.violetDark },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  // X are 18 px vizibil, dar zona de atingere e 44 × 44.
  close: {
    width: sizes.touchMin,
    height: sizes.touchMin,
    alignItems: "center",
    justifyContent: "center",
  },
});
