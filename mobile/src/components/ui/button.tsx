import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius, sizes, spacing, typography } from "@/theme";
import { roomy } from "@/utils/text";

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
          {/*
            Pe unele telefoane Android textul e desenat puțin mai lat decât a fost măsurat, iar
            ultimul cuvânt dispărea („Am deja” în loc de „Am deja cont”). De aceea eticheta fără
            iconiță ocupă toată lățimea butonului, iar cea cu iconiță are un mic spațiu de rezervă.
          */}
          <Text
            style={[
              primary ? typography.button : typography.buttonSmall,
              { color: light ? colors.ink : colors.white, textAlign: "center" },
              icon ? styles.labelBesideIcon : styles.labelAlone,
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.75}
          >
            {icon ? roomy(label) : label}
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
    justifyContent: "center",
    gap: spacing.sm,
    alignSelf: "stretch",
  },
  labelAlone: { flex: 1 },
  labelBesideIcon: { flexShrink: 1 },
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
