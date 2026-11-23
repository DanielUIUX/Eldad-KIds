// Evenimente (Figma: buildEvents2): filtre pe tip, următorul eveniment mare,
// lista „Urmează” și nota pentru părinți. Arată doar evenimentele de azi încolo.
import { Image } from "expo-image";
import { router } from "expo-router";
import { CalendarDays, Check, ChevronRight, Clock, MapPin, ShieldCheck, Users } from "lucide-react-native";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { DatePill, eventTone, StatusPill } from "@/components/events";
import { Chip, TopBar } from "@/components/ui";
import { AppEvent, capacityOf, EVENT_FILTERS, eventWhen, upcomingEvents } from "@/data/events";
import { colors, spacing, typography } from "@/theme";
import { roomy } from "@/utils/text";

const openEvent = (e: AppEvent) => router.push({ pathname: "/eveniment/[slug]", params: { slug: e.slug } });

export default function EventsScreen() {
  // Spațiu jos pentru butoanele telefonului (înapoi, acasă), ca ultimul element să nu stea sub ele.
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState<(typeof EVENT_FILTERS)[number]["id"]>("toate");
  const list = upcomingEvents().filter((e) => filter === "toate" || e.type === filter);
  const [first, ...rest] = list;

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <TopBar title="Evenimente" />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 28 }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.bleed}
          contentContainerStyle={styles.chips}
        >
          {EVENT_FILTERS.map((f) => (
            <Chip key={f.id} label={f.label} active={f.id === filter} onPress={() => setFilter(f.id)} />
          ))}
        </ScrollView>

        {!first && (
          <View style={styles.empty}>
            <CalendarDays size={40} color={colors.yellowDark} />
            <Text style={[typography.cardTitle, { color: colors.ink, textAlign: "center" }]}>
              Nu sunt evenimente în categoria asta acum
            </Text>
            <Text style={[typography.body, { color: colors.muted, textAlign: "center" }]}>
              Revino curând: anunțăm evenimentele noi și în aplicație.
            </Text>
          </View>
        )}

        {first && <Featured e={first} />}

        {rest.length > 0 && (
          <>
            <View style={styles.sectionRow}>
              <Text style={[typography.h2, { color: colors.ink }]}>Urmează</Text>
              <Text style={[typography.label, { color: colors.muted }]}>{rest.length}</Text>
            </View>
            <View style={{ gap: 12 }}>
              {rest.map((e) => (
                <Row key={e.slug} e={e} />
              ))}
            </View>
          </>
        )}

        <View style={styles.note}>
          <ShieldCheck size={20} color={colors.cyanDark} />
          <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.ink, flex: 1 }]}>
            Copilul se înscrie prin părinte sau tutore. Înscrierile tale le găsești în Cont → Înscrierile mele.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Featured({ e }: { e: AppEvent }) {
  const t = eventTone(e);
  const cap = capacityOf(e);
  const filled = cap && e.seatsLeft !== undefined ? (cap - e.seatsLeft) / cap : undefined;
  return (
    <Pressable
      onPress={() => openEvent(e)}
      accessibilityRole="button"
      accessibilityLabel={`${e.title}, ${eventWhen(e)}`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.art, { backgroundColor: t.soft }]}>
        <Image transition={250} source={e.image} style={StyleSheet.absoluteFill} contentFit="cover" />
        <DatePill e={e} />
      </View>
      <View style={styles.info}>
        <View style={styles.tags}>
          <StatusPill e={e} />
          <View style={styles.typeTag}>
            <Text style={styles.typeText}>{e.typeLabel}</Text>
          </View>
        </View>
        <Text style={[typography.h1, { fontSize: 24, lineHeight: 26, color: colors.ink }]}>{e.title}</Text>
        <View style={{ gap: 6 }}>
          <Meta Icon={Clock} text={eventWhen(e)} />
          <Meta Icon={MapPin} text={`${e.location}, ${e.city}`} />
          <Meta Icon={Users} text={e.age} />
        </View>
        {filled !== undefined && (
          <View style={styles.bar}>
            <View style={[styles.barFill, { width: `${filled * 100}%` }]} />
          </View>
        )}
        <View style={styles.bottom}>
          <Text style={[typography.buttonSmall, { fontSize: 13, color: colors.pinkText, flex: 1 }]}>
            {e.availabilityLabel}
          </Text>
          {e.status === "open" && (
            <View style={styles.enroll}>
              <Check size={16} color={colors.white} strokeWidth={3} />
              <Text
                style={[typography.buttonSmall, { fontSize: 14, color: colors.white, flexShrink: 1 }]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.8}
              >
                {roomy("Înscrie copilul")}
              </Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

function Row({ e }: { e: AppEvent }) {
  const t = eventTone(e);
  return (
    <Pressable
      onPress={() => openEvent(e)}
      accessibilityRole="button"
      accessibilityLabel={`${e.title}, ${e.dateLabel}, ${e.city}`}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={[styles.rowArt, { backgroundColor: t.soft }]}>
        <Image transition={250} source={e.image} style={StyleSheet.absoluteFill} contentFit="cover" />
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={[typography.buttonSmall, { fontSize: 11, lineHeight: 14, color: t.dark }]}>
          {e.dateLabel} · {e.typeLabel.toUpperCase()}
        </Text>
        <Text style={[typography.buttonSmall, { color: colors.ink }]}>{e.title}</Text>
        <Text style={[typography.caption, { color: colors.muted }]}>
          {e.city} · {e.time} · {e.age}
        </Text>
        <StatusPill e={e} />
      </View>
      <ChevronRight size={18} color={colors.muted} />
    </Pressable>
  );
}

function Meta({ Icon, text }: { Icon: typeof Clock; text: string }) {
  return (
    <View style={styles.meta}>
      <Icon size={16} color={colors.muted} />
      <Text style={[typography.caption, { fontSize: 13, color: colors.muted, flex: 1 }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing["2xl"], gap: 18 },
  bleed: { marginHorizontal: -spacing.xl },
  chips: { gap: spacing.sm, paddingHorizontal: spacing.xl, paddingVertical: 5 },
  pressed: { transform: [{ scale: 0.98 }] },
  empty: { alignItems: "center", gap: 10, paddingVertical: 40 },
  card: { borderRadius: 26, overflow: "hidden", backgroundColor: colors.paper },
  art: { height: 180 },
  info: { padding: 16, gap: 10 },
  tags: { flexDirection: "row", gap: 6, alignItems: "center", flexWrap: "wrap" },
  typeTag: { borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: colors.soft },
  typeText: { ...typography.buttonSmall, fontSize: 12, lineHeight: 16, color: colors.ink },
  meta: { flexDirection: "row", alignItems: "center", gap: 8 },
  bar: { height: 8, borderRadius: 4, backgroundColor: colors.soft, overflow: "hidden" },
  barFill: { height: 8, borderRadius: 4, backgroundColor: colors.yellow },
  bottom: { flexDirection: "row", alignItems: "center", gap: 10 },
  enroll: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: colors.pink,
  },
  sectionRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 10,
    borderRadius: 22,
    backgroundColor: colors.paper,
  },
  rowArt: { width: 92, height: 92, borderRadius: 16, overflow: "hidden" },
  note: { flexDirection: "row", gap: 10, padding: 14, borderRadius: 18, backgroundColor: colors.cyanSoft },
});
