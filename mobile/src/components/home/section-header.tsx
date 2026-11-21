import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, typography } from "@/theme";

/** Titlu de secțiune (Baloo Bold 21) cu link opțional în dreapta („Vezi tot”, „Toate”). */
export function SectionHeader({ title, link, onLink }: { title: string; link?: string; onLink?: () => void }) {
  return (
    <View style={styles.row}>
      <Text style={[typography.h2, { color: colors.ink }]} accessibilityRole="header">
        {title}
      </Text>
      {link ? (
        <Pressable onPress={onLink} accessibilityRole="link" hitSlop={12}>
          <Text style={styles.link}>{link}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  link: { ...typography.buttonSmall, fontSize: 14, color: colors.pinkText },
});
