import { CircleAlert, Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";

import { colors, radius, sizes, spacing, typography } from "@/theme";

type Props = Omit<TextInputProps, "style" | "editable"> & {
  label: string;
  /** Mesajul de eroare de sub câmp. Dacă există, câmpul are contur de eroare. */
  error?: string;
  disabled?: boolean;
  /** Câmp de parolă, cu butonul „ochi” care arată sau ascunde textul. */
  password?: boolean;
};

/** Input Field din Figma: eticheta deasupra, câmp de 52 px cu raza 16. */
export function TextField({ label, error, disabled, password, ...inputProps }: Props) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);

  const borderColor = error ? colors.pinkText : focused ? colors.pink : colors.border;
  const borderWidth = error || focused ? 2 : 1.5;

  return (
    <View style={styles.wrap}>
      <Text style={[typography.label, { color: colors.ink }]}>{label}</Text>

      <View
        style={[
          styles.field,
          { borderColor, borderWidth },
          disabled && { backgroundColor: colors.soft },
        ]}
      >
        <TextInput
          {...inputProps}
          editable={!disabled}
          accessibilityLabel={label}
          secureTextEntry={password && hidden}
          placeholderTextColor={colors.muted}
          onFocus={(e) => {
            setFocused(true);
            inputProps.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            inputProps.onBlur?.(e);
          }}
          style={[
            typography.body,
            styles.input,
            { color: disabled ? colors.muted : colors.ink },
          ]}
        />
        {password && (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            accessibilityRole="button"
            accessibilityLabel={hidden ? "Arată parola" : "Ascunde parola"}
            hitSlop={8}
            style={styles.eye}
          >
            {hidden ? <Eye size={22} color={colors.muted} /> : <EyeOff size={22} color={colors.muted} />}
          </Pressable>
        )}
      </View>

      {error ? (
        <View style={styles.errorRow}>
          <CircleAlert size={14} color={colors.pinkText} />
          <Text style={[typography.caption, { color: colors.pinkText, flex: 1 }]}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  field: {
    minHeight: sizes.input,
    borderRadius: radius.md,
    backgroundColor: colors.paper,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.md,
  },
  eye: {
    width: sizes.touchMin,
    height: sizes.touchMin,
    alignItems: "center",
    justifyContent: "center",
  },
  errorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
});
