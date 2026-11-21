// „Evenimente”: următorul eveniment (Figma: hEvent).
import { router } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { SectionHeader } from "@/components/home/section-header";
import { eventMeta, nextEvent, seatsLabel } from "@/data/events";
import { colors, spacing, typography } from "@/theme";

export function NextEvent() {
  const e = nextEvent();
  // „24 OCT” → zi + lună; „27–30 DEC” → „27–30” + „DEC”.
  const [day, month] = e.dateLabel.split(" ");
  const full = e.status === "full" || e.seatsLeft === 0;

  return (
    <View style={styles.wrap}>
      <SectionHeader title="Evenimente" link="Toate" onLink={() => router.push("/evenimente")} />
      <Pressable
        onPress={() => router.push({ pathname: "/eveniment/[slug]", params: { slug: e.slug } })}
        accessibilityRole="button"
        accessibilityLabel={`${e.title}, ${e.dateLabel}, ${eventMeta(e)}`}
        style={({ pressed }) => [styles.row, pressed && { transform: [{ scale: 0.98 }] }]}
      >
        <View style={styles.date}>
          <Text style={[styles.day, day.length > 2 && { fontSize: 18, lineHeight: 20 }]}>{day}</Text>
          <Text style={styles.month}>{month}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.title}>{e.title}</Text>
          <Text style={[typography.caption, { color: colors.muted }]}>{eventMeta(e)}</Text>
          <View style={[styles.seats, full && { backgroundColor: colors.soft }]}>
            <Text style={[styles.seatsText, full && { color: colors.muted }]}>{seatsLabel(e)}</Text>
          </View>
        </View>
        <ChevronRight size={20} color={colors.muted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.md },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 12,
    borderRadius: 22,
    backgroundColor: colors.paper,
  },
  date: {
    width: 64,
    height: 72,
    borderRadius: 18,
    backgroundColor: colors.yellowSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  day: { ...typography.h1, fontSize: 26, lineHeight: 26, color: colors.yellowDark },
  month: { ...typography.buttonSmall, fontSize: 12, lineHeight: 15, color: colors.yellowDark },
  info: { flex: 1, gap: 4, alignItems: "flex-start" },
  title: { ...typography.buttonSmall, color: colors.ink },
  seats: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: colors.pinkSoft },
  seatsText: { ...typography.buttonSmall, fontSize: 11, lineHeight: 14, color: colors.pinkText },
});
