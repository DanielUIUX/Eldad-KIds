import { router } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, sizes, spacing, typography } from "@/theme";

type Props = {
  /** Titlul din mijloc (opțional). */
  title?: string;
  /** Ce stă în centru în locul titlului, ex. logoul. */
  center?: React.ReactNode;
  onBack?: () => void;
  /** Buton opțional în dreapta (ex. Favorit). */
  right?: React.ReactNode;
};

/** Bara de sus cu buton Înapoi, pentru ecranele deschise peste taburi. */
export function TopBar({ title, center, onBack, right }: Props) {
  return (
    <View style={styles.bar}>
      <Pressable
        onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace("/")))}
        accessibilityRole="button"
        accessibilityLabel="Înapoi"
        style={({ pressed }) => [styles.back, pressed && { backgroundColor: colors.soft }]}
      >
        <ChevronLeft size={24} color={colors.ink} />
      </Pressable>
      <View style={styles.center}>
        {center ?? (title ? <Text style={[typography.h2, { color: colors.ink }]} numberOfLines={1}>{title}</Text> : null)}
      </View>
      {/* În dreapta: butonul dat sau un spațiu egal cu „Înapoi”, ca centrul să fie chiar la mijloc. */}
      {right ?? <View style={styles.spacer} />}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xs,
    gap: spacing.sm,
  },
  back: {
    width: sizes.touchMin,
    height: sizes.touchMin,
    borderRadius: sizes.touchMin / 2,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  center: { flex: 1, alignItems: "center" },
  spacer: { width: sizes.touchMin },
});
