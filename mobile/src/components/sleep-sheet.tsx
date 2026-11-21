// Temporizatorul de somn: foaie care urcă de jos în playerul mare. Muzica se oprește singură
// după 15, 30, 45 de minute, o oră sau la sfârșitul cântecului (bun pentru culcare).
// Înainte de oprire, sunetul se stinge treptat, ca să nu-l trezească pe copil.
import { Check, Moon, X } from "lucide-react-native";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useMusicPlayer } from "@/context/music-player";
import { colors, radius, spacing, typography } from "@/theme";

const OPTIONS: { label: string; value: number | "track" | null }[] = [
  { label: "Oprit", value: null },
  { label: "15 minute", value: 15 },
  { label: "30 de minute", value: 30 },
  { label: "45 de minute", value: 45 },
  { label: "O oră", value: 60 },
  { label: "La sfârșitul cântecului", value: "track" },
];

/** „Se oprește în 12 min” / „La sfârșitul cântecului” / null când e oprit. */
export function sleepLabel(sleep: ReturnType<typeof useMusicPlayer>["sleep"], minutesLeft: number | null) {
  if (!sleep) return null;
  if (sleep.kind === "track") return "La sfârșitul cântecului";
  return `Se oprește în ${minutesLeft ?? sleep.minutes} min`;
}

export function SleepSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const music = useMusicPlayer();
  const insets = useSafeAreaInsets();
  const selected = music.sleep === null ? null : music.sleep.kind === "track" ? "track" : music.sleep.minutes;
  const status = sleepLabel(music.sleep, music.sleepMinutesLeft);

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.root}>
        <Pressable style={styles.scrim} onPress={onClose} accessibilityLabel="Închide temporizatorul" />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
          <View style={styles.handle} />
          <View style={styles.head}>
            <View style={styles.icon}>
              <Moon size={22} color={colors.violetDark} fill={colors.violetDark} />
            </View>
            <View style={styles.flex}>
              <Text style={[typography.h2, { color: colors.ink }]}>Temporizator</Text>
              <Text style={[typography.caption, { color: status ? colors.pinkText : colors.muted }]}>
                {status ?? "Muzica se oprește singură, încet"}
              </Text>
            </View>
            <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Închide" style={styles.close}>
              <X size={20} color={colors.ink} />
            </Pressable>
          </View>

          <View style={styles.list}>
            {OPTIONS.map((o) => {
              const on = o.value === selected;
              return (
                <Pressable
                  key={o.label}
                  onPress={() => {
                    music.setSleepTimer(o.value);
                    onClose();
                  }}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on }}
                  style={({ pressed }) => [
                    styles.row,
                    on && { backgroundColor: colors.pinkSoft },
                    pressed && !on && { backgroundColor: colors.soft },
                  ]}
                >
                  <Text style={[styles.label, { color: on ? colors.pinkText : colors.ink }]}>{o.label}</Text>
                  {on && <Check size={20} color={colors.pink} strokeWidth={3} />}
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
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
  icon: { width: 44, height: 44, borderRadius: 14, backgroundColor: colors.violetSoft, alignItems: "center", justifyContent: "center" },
  flex: { flex: 1 },
  close: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.paper, alignItems: "center", justifyContent: "center" },
  list: { paddingHorizontal: spacing.md, gap: 4 },
  row: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
  },
  label: { ...typography.buttonSmall, fontSize: 16, lineHeight: 21 },
});
