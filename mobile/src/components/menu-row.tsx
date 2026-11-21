import { ChevronRight, LucideIcon } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, Tone, tones, typography } from "@/theme";

type Props = {
  label: string;
  Icon: LucideIcon;
  tone?: Tone;
  onPress: () => void;
  /** Pentru „Ieși din cont”: text roz, fără săgeată. */
  danger?: boolean;
};

/** Rând de meniu (ecranul Cont, scurtături): iconiță colorată, text, săgeată. */
export function MenuRow({ label, Icon, tone = "pink", onPress, danger }: Props) {
  const t = tones[tone];
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.soft }]}
    >
      <View style={[styles.icon, { backgroundColor: t.soft }]}>
        <Icon size={20} color={t.dark} />
      </View>
      <Text style={[typography.body, styles.label, danger && { color: colors.pinkText }]}>{label}</Text>
      {!danger && <ChevronRight size={20} color={colors.muted} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.border,
  },
  icon: { width: 36, height: 36, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  label: { flex: 1, color: colors.ink, fontFamily: typography.label.fontFamily },
});
