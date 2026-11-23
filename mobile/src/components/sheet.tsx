// Foaie care urcă de jos (ca lista de redare și temporizatorul): titlu, rânduri de acțiuni
// sau de alegeri. Se închide cu X, cu „înapoi” sau atingând fundalul întunecat.
import { Check, type LucideIcon, X } from "lucide-react-native";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, radius, spacing, typography } from "@/theme";

export function Sheet({
  visible,
  onClose,
  title,
  sub,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  title: string;
  sub?: string;
  children: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.root}>
        <Pressable style={styles.scrim} onPress={onClose} accessibilityLabel="Închide" />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
          <View style={styles.handle} />
          <View style={styles.head}>
            <View style={{ flex: 1 }}>
              <Text style={[typography.h2, { color: colors.ink }]}>{title}</Text>
              {sub ? <Text style={[typography.caption, { color: colors.muted }]}>{sub}</Text> : null}
            </View>
            <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Închide" style={styles.close}>
              <X size={20} color={colors.ink} />
            </Pressable>
          </View>
          <View style={styles.body}>{children}</View>
        </View>
      </View>
    </Modal>
  );
}

/** Un rând cu iconiță: „Adaugă la favorite”, „Mergi la Muzică”… */
export function SheetAction({
  Icon,
  label,
  onPress,
  active,
  danger,
}: {
  Icon: LucideIcon;
  label: string;
  onPress: () => void;
  /** Ex. favoritul deja pus: iconița e plină, roz. */
  active?: boolean;
  danger?: boolean;
}) {
  const fg = danger ? colors.pinkText : colors.ink;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.soft }]}
    >
      <View style={styles.icon}>
        <Icon size={20} color={active ? colors.pink : fg} fill={active ? colors.pink : "transparent"} />
      </View>
      <Text style={[styles.label, { color: fg }]}>{label}</Text>
    </Pressable>
  );
}

/** O alegere dintr-o listă (bifă la cea aleasă). */
export function SheetChoice({
  label,
  sub,
  selected,
  disabled,
  onPress,
}: {
  label: string;
  sub?: string;
  selected: boolean;
  disabled?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled }}
      style={({ pressed }) => [
        styles.row,
        selected && { backgroundColor: colors.pinkSoft },
        pressed && !selected && { backgroundColor: colors.soft },
        disabled && { opacity: 0.45 },
      ]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.label, { color: selected ? colors.pinkText : colors.ink }]}>{label}</Text>
        {sub ? <Text style={[typography.caption, { color: colors.muted }]}>{sub}</Text> : null}
      </View>
      {selected && <Check size={20} color={colors.pink} strokeWidth={3} />}
    </Pressable>
  );
}

/** Un text mic de lămurire, sub alegeri. */
export function SheetNote({ children }: { children: React.ReactNode }) {
  return <Text style={[typography.body, styles.note]}>{children}</Text>;
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: "flex-end" },
  scrim: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, backgroundColor: colors.overlay },
  sheet: {
    backgroundColor: colors.warm,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingTop: spacing.sm,
  },
  handle: { alignSelf: "center", width: 40, height: 5, borderRadius: 3, backgroundColor: colors.border, marginBottom: spacing.sm },
  head: { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingHorizontal: spacing.xl, paddingBottom: spacing.md },
  close: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.paper, alignItems: "center", justifyContent: "center" },
  body: { paddingHorizontal: spacing.md, gap: 4 },
  row: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: spacing.lg,
    paddingVertical: 8,
    borderRadius: radius.md,
  },
  icon: { width: 24, alignItems: "center" },
  label: { ...typography.buttonSmall, fontSize: 16, lineHeight: 21 },
  note: { fontSize: 13, lineHeight: 18, color: colors.muted, paddingHorizontal: spacing.lg, paddingTop: 8 },
});
