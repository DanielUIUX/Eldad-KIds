import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, sizes, spacing, typography } from "@/theme";

type Props = {
  label: string;
  onPress?: () => void;
  /** primary = roz plin (CTA), secondary = alb cu contur. */
  variant?: "primary" | "secondary";
  loading?: boolean;
  disabled?: boolean;
  /** Iconiță opțională înaintea textului (ex. <Mail size={20} color=... />). */
  icon?: React.ReactNode;
};

/** Button/Primary și Button/Secondary din Figma: 52 px înălțime, lățime plină. */
export function Button({ label, onPress, variant = "primary", loading, disabled, icon }: Props) {
  const primary = variant === "primary";
  const inactive = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled, busy: !!loading }}
      style={({ pressed }) => [
        styles.base,
        primary ? styles.primary : styles.secondary,
        pressed && (primary ? styles.primaryPressed : styles.secondaryPressed),
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator size={20} color={primary ? colors.white : colors.ink} />
      ) : (
        <View style={styles.content}>
          {icon}
          <Text
            style={[
              primary ? typography.button : typography.buttonSmall,
              { color: primary ? colors.white : colors.ink },
            ]}
            numberOfLines={1}
          >
            {label}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: sizes.button,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.xl,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "stretch",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  primary: { backgroundColor: colors.pink },
  primaryPressed: { backgroundColor: colors.pinkText },
  secondary: {
    backgroundColor: colors.paper,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  secondaryPressed: { backgroundColor: colors.soft },
  pressed: { transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.4 },
});
