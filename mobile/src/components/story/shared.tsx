// Bucăți comune cărții și ecranului „Ascultă”: culorile hârtiei, butonul rotund și comutatorul Citește/Ascultă.
import { BookOpen, Headphones } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, typography } from "@/theme";

/** Culorile „de carte” din Figma (bookShell, modeSwitch). */
export const BOOK = {
  bg: "#EFE7D6", // fundalul ecranului, ca o masă de lemn deschis
  switchBg: "#E2D9C6",
  edge1: "#E2D9C6", // marginile paginilor de dedesubt
  edge2: "#ECE5D6",
  dotIdle: "#D9CFBB",
};

export type Mode = "read" | "listen";

export function RoundButton({ label, onPress, children }: { label: string; onPress: () => void; children: React.ReactNode }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.round, pressed && { backgroundColor: colors.soft }]}
    >
      {children}
    </Pressable>
  );
}

export function ModeSwitch({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  return (
    <View style={styles.switch} accessibilityRole="tablist">
      {(
        [
          ["read", "Citește", BookOpen],
          ["listen", "Ascultă", Headphones],
        ] as const
      ).map(([key, label, Icon]) => {
        const on = key === mode;
        return (
          <Pressable
            key={key}
            onPress={() => onChange(key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            style={[styles.segment, on && styles.segmentOn]}
          >
            <Icon size={16} color={on ? (key === "listen" ? colors.pink : colors.violetDark) : colors.muted} />
            <Text style={[on ? typography.buttonSmall : typography.label, { fontSize: 14, color: on ? colors.ink : colors.muted }]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  round: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.paper, alignItems: "center", justifyContent: "center" },
  switch: { flexDirection: "row", gap: 2, padding: 4, borderRadius: 22, backgroundColor: BOOK.switchBg },
  segment: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, minHeight: 36, borderRadius: 18 },
  segmentOn: { backgroundColor: colors.paper },
});
