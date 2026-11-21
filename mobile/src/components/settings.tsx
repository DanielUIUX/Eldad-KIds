// Piese comune pentru ecranele din Cont (Figma: group / setRow / toggle / Segmented din plugin).
import { ArrowUpRight, ChevronRight, LucideIcon } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, typography } from "@/theme";

/** Comutator 48 × 28: verde când e pornit. */
export function Toggle({ on, onChange, label }: { on: boolean; onChange: (on: boolean) => void; label: string }) {
  return (
    <Pressable
      onPress={() => onChange(!on)}
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: on }}
      hitSlop={8}
      style={[
        styles.toggle,
        { backgroundColor: on ? colors.success : colors.border, alignItems: on ? "flex-end" : "flex-start" },
      ]}
    >
      <View style={styles.knob} />
    </Pressable>
  );
}

type RowProps = {
  Icon: LucideIcon;
  label: string;
  sub?: string;
  /** Fundalul și culoarea iconiței. */
  bg?: string;
  fg?: string;
  /** Ce stă în dreapta: săgeată (implicit), link extern, un comutator, o valoare sau nimic. */
  right?: "chev" | "ext" | "none" | { toggle: boolean; onChange: (on: boolean) => void } | string;
  danger?: boolean;
  onPress?: () => void;
  last?: boolean;
};

export function SettingRow({
  Icon,
  label,
  sub,
  bg = colors.soft,
  fg = colors.ink,
  right = "chev",
  danger,
  onPress,
  last,
}: RowProps) {
  const isToggle = typeof right === "object";
  const content = (
    <>
      <View style={[styles.icon, { backgroundColor: bg }]}>
        <Icon size={18} color={fg} />
      </View>
      <View style={styles.text}>
        <Text
          style={[
            danger ? typography.buttonSmall : typography.label,
            styles.label,
            danger && { color: colors.pinkText },
          ]}
        >
          {label}
        </Text>
        {sub ? <Text style={[typography.caption, { color: colors.muted }]}>{sub}</Text> : null}
      </View>
      {isToggle ? (
        <Toggle on={right.toggle} onChange={right.onChange} label={label} />
      ) : right === "chev" ? (
        <ChevronRight size={18} color={colors.muted} />
      ) : right === "ext" ? (
        <ArrowUpRight size={18} color={colors.muted} />
      ) : right === "none" ? null : (
        <View style={styles.value}>
          <Text style={[typography.body, { color: colors.muted, fontSize: 14 }]}>{right}</Text>
          <ChevronRight size={16} color={colors.muted} />
        </View>
      )}
    </>
  );
  const rowStyle = [styles.row, !last && styles.divider];
  if (isToggle || !onPress) return <View style={rowStyle}>{content}</View>;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={right === "ext" ? "link" : "button"}
      accessibilityLabel={right === "ext" ? `${label}. Se deschide în afara aplicației` : label}
      style={({ pressed }) => [...rowStyle, pressed && { backgroundColor: colors.soft }]}
    >
      {content}
    </Pressable>
  );
}

/** Un grup de rânduri pe card alb, cu titlu mic deasupra (ex. „ACTIVITATEA MEA”). */
export function SettingsGroup({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <View style={styles.group}>
      {title ? <Text style={styles.groupTitle}>{title.toUpperCase()}</Text> : null}
      <View style={styles.card}>{children}</View>
    </View>
  );
}

/** Comutator cu segmente (ex. „Viitoare / Trecute”, „Toate / Cântece / Povești / Video”). */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <View style={styles.seg} accessibilityRole="tablist">
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            style={[styles.segItem, on && styles.segOn]}
          >
            <Text
              style={[
                on ? typography.buttonSmall : typography.label,
                { fontSize: 13, color: on ? colors.ink : colors.muted },
              ]}
            >
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  toggle: { width: 48, height: 28, borderRadius: 14, padding: 3, justifyContent: "center" },
  knob: { width: 22, height: 22, borderRadius: 11, backgroundColor: colors.paper },
  row: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.soft },
  icon: { width: 36, height: 36, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  text: { flex: 1, gap: 2 },
  label: { fontSize: 15, lineHeight: 20, color: colors.ink },
  value: { flexDirection: "row", alignItems: "center", gap: 4 },
  group: { gap: 8 },
  groupTitle: { ...typography.buttonSmall, fontSize: 12, lineHeight: 16, letterSpacing: 0.6, color: colors.muted },
  card: { backgroundColor: colors.paper, borderRadius: 22, paddingHorizontal: 6, paddingVertical: 4 },
  seg: { flexDirection: "row", gap: 4, padding: 4, borderRadius: 16, backgroundColor: colors.soft },
  segItem: { flex: 1, minHeight: 38, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  segOn: { backgroundColor: colors.paper },
});
