import { Pressable, StyleSheet, Text } from "react-native";

import { colors, sizes, spacing, typography } from "@/theme";

type Props = {
  label: string;
  active?: boolean;
  onPress?: () => void;
};

/** Chip de filtru: 34 px. Activ = ink cu text alb, inactiv = alb cu contur. */
export function Chip({ label, active, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!active }}
      // Chipul are 34 px vizibil, dar zona de atingere ajunge la 44 px.
      hitSlop={{ top: 5, bottom: 5 }}
      style={({ pressed }) => [
        styles.chip,
        active ? styles.active : styles.inactive,
        pressed && !active && { backgroundColor: colors.soft },
      ]}
    >
      <Text style={[typography.label, { color: active ? colors.white : colors.ink }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: sizes.chip,
    paddingHorizontal: spacing.lg,
    borderRadius: sizes.chip / 2,
    alignItems: "center",
    justifyContent: "center",
  },
  active: { backgroundColor: colors.ink },
  inactive: {
    backgroundColor: colors.paper,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
});
