import { ScrollView, StyleSheet } from "react-native";

import { spacing } from "@/theme";

/**
 * Carusel orizontal: cardurile pornesc de la marginea de 20 px și sunt tăiate
 * la dreapta, ca să se vadă că se poate derula. Se oprește pe card (snap).
 */
export function Carousel({ children, itemWidth, gap = 12 }: { children: React.ReactNode; itemWidth: number; gap?: number }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={itemWidth + gap}
      decelerationRate="fast"
      style={styles.bleed}
      contentContainerStyle={[styles.content, { gap }]}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Iese din marginile ecranului, ca să ajungă până la marginea telefonului.
  bleed: { marginHorizontal: -spacing.xl },
  content: { paddingHorizontal: spacing.xl },
});
