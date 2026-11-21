import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, sizes, spacing, typography } from "@/theme";

type Props = {
  label: string;
  onPress?: () => void;
  /** primary = roz plin (CTA), secondary = alb cu contur, dark = negru (ex. Apple). */
  variant?: "primary" | "secondary" | "dark";
  loading?: boolean;
  disabled?: boolean;
  /** Iconiță opțională înaintea textului (ex. <Mail size={20} color=... />). */
  icon?: React.ReactNode;
};

/** Button/Primary și Button/Secondary din Figma: 52 px înălțime, lățime plină. */
export function Button({ label, onPress, variant = "primary", loading, disabled, icon }: Props) {
  const primary = variant === "primary";
  const dark = variant === "dark";
  const light = !primary && !dark; // text închis pe fundal alb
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
        primary ? styles.primary : dark ? styles.dark : styles.secondary,
        pressed && (primary ? styles.primaryPressed : dark ? styles.darkPressed : styles.secondaryPressed),
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator size={20} color={light ? colors.ink : colors.white} />
      ) : (
        <View style={styles.content}>
          {icon}
          <Text
            style={[
              primary ? typography.button : typography.buttonSmall,
              { color: light ? colors.ink : colors.white, flexShrink: 1 },
            ]}
            numberOfLines={1}
            // Pe unele telefoane (text mărit din setări) eticheta se strânge puțin în loc să piardă un cuvânt.
            adjustsFontSizeToFit
            minimumFontScale={0.8}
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
  dark: { backgroundColor: colors.ink },
  darkPressed: { backgroundColor: "#000000" },
  pressed: { transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.4 },
});
