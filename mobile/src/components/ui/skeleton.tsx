// Schelet de încărcare (Figma: „Skeleton”): o formă gri-deschis care pulsează ușor,
// în locul conținutului care încă vine de pe internet.
import { useEffect } from "react";
import { type DimensionValue, StyleSheet, type StyleProp, type ViewStyle } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";

import { colors } from "@/theme";

type Props = {
  width?: DimensionValue;
  height?: DimensionValue;
  radius?: number;
  style?: StyleProp<ViewStyle>;
};

export function Skeleton({ width = "100%", height = 16, radius = 12, style }: Props) {
  const pulse = useSharedValue(1);

  useEffect(() => {
    pulse.set(withRepeat(withTiming(0.45, { duration: 750, easing: Easing.inOut(Easing.quad) }), -1, true));
  }, [pulse]);

  const animated = useAnimatedStyle(() => ({ opacity: pulse.get() }));

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.base, { width, height, borderRadius: radius }, animated, style]}
    />
  );
}

const styles = StyleSheet.create({
  base: { backgroundColor: colors.soft },
});
