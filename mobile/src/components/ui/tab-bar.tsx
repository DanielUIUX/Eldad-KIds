import { BookOpen, House, LucideIcon, Music, Tv, User } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, radius, spacing, typography } from "@/theme";

export type TabKey = "acasa" | "muzica" | "video" | "povesti" | "cont";

export const TABS: { key: TabKey; label: string; Icon: LucideIcon }[] = [
  { key: "acasa", label: "Acasă", Icon: House },
  { key: "muzica", label: "Muzică", Icon: Music },
  { key: "video", label: "Video", Icon: Tv },
  { key: "povesti", label: "Povești", Icon: BookOpen },
  { key: "cont", label: "Cont", Icon: User },
];

type Props = {
  active: TabKey;
  onSelect?: (key: TabKey) => void;
  /** Taburi ascunse (în modul copil: Cont și secțiunile oprite de părinte). */
  hidden?: TabKey[];
};

/**
 * Tab Bar din Figma: 5 taburi. Tabul activ are fundal pink-soft și text ExtraBold
 * pink-text. Se lipește de marginea de jos și ține cont de bara de gesturi a telefonului.
 */
export function TabBar({ active, onSelect, hidden }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, spacing.md) }]} accessibilityRole="tablist">
      {TABS.filter((t) => !hidden?.includes(t.key)).map(({ key, label, Icon }) => {
        const on = key === active;
        return (
          <Pressable
            key={key}
            onPress={() => onSelect?.(key)}
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected: on }}
            style={[styles.tab, on && styles.tabActive]}
          >
            <Icon size={22} color={on ? colors.pinkText : colors.muted} strokeWidth={on ? 2.4 : 2} />
            <Text
              style={[
                typography.caption,
                on ? styles.labelActive : { color: colors.muted },
              ]}
              numberOfLines={1}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: colors.paper,
    borderTopWidth: 1,
    borderTopColor: colors.soft,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.sm,
    gap: spacing["2xs"],
  },
  tab: {
    flex: 1,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    borderRadius: radius.md,
  },
  tabActive: { backgroundColor: colors.pinkSoft },
  labelActive: {
    fontFamily: typography.button.fontFamily, // Nunito ExtraBold
    color: colors.pinkText,
  },
});
