// Piese comune pentru evenimente (Figma: datePill, statusPill, evMini din plugin).
import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import { AppEvent, eventMeta } from "@/data/events";
import { colors, typography } from "@/theme";
import { roomy } from "@/utils/text";

/** Culoarea evenimentului, după tip. */
export function eventTone(e: AppEvent) {
  switch (e.type) {
    case "copii":
      return { soft: colors.yellowSoft, dark: colors.yellowDark, main: colors.yellow };
    case "muzica":
      return { soft: colors.cyanSoft, dark: colors.cyanDark, main: colors.cyan };
    case "evanghelizare":
      return { soft: colors.pinkSoft, dark: colors.pinkText, main: colors.pink };
    default:
      return { soft: colors.violetSoft, dark: colors.violetDark, main: colors.violet };
  }
}

/** Blocul alb cu data („24 / OCT”), pus peste ilustrație. */
export function DatePill({ e }: { e: AppEvent }) {
  const [day, month] = e.dateLabel.split(" ");
  return (
    <View style={styles.datePill}>
      <Text style={[styles.day, day.length > 2 && { fontSize: 16, lineHeight: 20 }]}>{day}</Text>
      <Text style={styles.month}>{month}</Text>
    </View>
  );
}

/** „Înscrieri deschise” (verde), „În curând” (galben), „Complet” (gri). */
export function StatusPill({ e }: { e: AppEvent }) {
  const full = e.status === "full" || e.seatsLeft === 0;
  const look = full
    ? { bg: colors.soft, fg: colors.muted, label: "Complet" }
    : e.status === "open"
      ? { bg: "#DFF3E1", fg: colors.success, label: e.statusLabel || "Înscrieri deschise" }
      : { bg: colors.yellowSoft, fg: colors.yellowDark, label: e.statusLabel || "În curând" };
  return (
    <View style={[styles.pill, { backgroundColor: look.bg }]}>
      <Text style={[styles.pillText, { color: look.fg }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
        {roomy(look.label)}
      </Text>
    </View>
  );
}

/** Rezumatul evenimentului, sus pe ecranul de înscriere și pe bilet. */
export function EventMini({ e }: { e: AppEvent }) {
  const t = eventTone(e);
  return (
    <View style={[styles.mini, { backgroundColor: t.soft }]}>
      <View style={styles.miniArt}>
        <Image transition={250} source={e.image} style={StyleSheet.absoluteFill} contentFit="cover" />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[typography.buttonSmall, { fontSize: 16, color: colors.ink }]}>{e.title}</Text>
        <Text style={[typography.caption, { color: colors.ink }]}>
          {e.dateLabel} · {eventMeta(e)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  datePill: {
    position: "absolute",
    top: 14,
    left: 14,
    minWidth: 54,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: colors.paper,
    alignItems: "center",
  },
  day: { ...typography.h1, fontSize: 22, lineHeight: 24, color: colors.ink },
  month: { ...typography.buttonSmall, fontSize: 11, lineHeight: 14, color: colors.pinkText },
  pill: { alignSelf: "flex-start", borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3 },
  pillText: { ...typography.buttonSmall, fontSize: 12, lineHeight: 16 },
  mini: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 20 },
  miniArt: { width: 56, height: 56, borderRadius: 14, overflow: "hidden", backgroundColor: colors.paper },
});
