import { Check } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, sizes, spacing, typography } from "@/theme";

type Props = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: boolean;
};

/** Checkbox de 24 px cu raza 7. Zona de atingere e tot rândul (minimum 44 px). */
export function CheckboxRow({ label, checked, onChange, error }: Props) {
  return (
    <Pressable
      onPress={() => onChange(!checked)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={label}
      style={styles.row}
    >
      <View
        style={[
          styles.box,
          checked ? styles.boxOn : { borderColor: error ? colors.pinkText : colors.border },
        ]}
      >
        {checked && <Check size={16} color={colors.white} strokeWidth={3} />}
      </View>
      <Text style={[typography.body, styles.label]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: sizes.touchMin,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  box: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 1.5,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  boxOn: { backgroundColor: colors.pink, borderColor: colors.pink },
  // Figma (checkRow): Nunito SemiBold 14.
  label: { flex: 1, color: colors.ink, fontSize: 14, lineHeight: 20 },
});
