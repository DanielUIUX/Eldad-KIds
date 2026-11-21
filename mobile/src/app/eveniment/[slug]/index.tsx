// Eveniment · Detaliu (Figma: buildEventDetail2): ilustrația mare cu Înapoi și Salvează,
// apoi foaia cu titlu, descriere, fapte, locuri, „Ce vor face copiii”, program, nota pentru părinți
// și bara fixă cu „Înscrie copilul” (sau „Intră pe listă” când e plin).
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { CalendarDays, Check, ChevronLeft, Clock, Heart, MapPin, ShieldCheck, Users } from "lucide-react-native";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { eventTone, StatusPill } from "@/components/events";
import { Button } from "@/components/ui";
import { useFavorite } from "@/context/favorites";
import { capacityOf, getEvent, shortWhen } from "@/data/events";
import { colors, spacing, typography } from "@/theme";

export default function EventDetail() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const e = getEvent(slug);
  const insets = useSafeAreaInsets();
  const [saved, toggleSaved] = useFavorite("event", slug);

  if (!e) {
    return (
      <SafeAreaView style={[styles.screen, styles.missing]}>
        <Text style={[typography.h2, { color: colors.ink }]}>Nu am găsit evenimentul.</Text>
        <Button label="Înapoi la Evenimente" onPress={() => router.replace("/evenimente")} />
      </SafeAreaView>
    );
  }

  const t = eventTone(e);
  const cap = capacityOf(e);
  const full = e.status === "full" || e.seatsLeft === 0;
  const enrolled = cap && e.seatsLeft !== undefined ? cap - e.seatsLeft : undefined;
  const back = () => (router.canGoBack() ? router.back() : router.replace("/evenimente"));

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} bounces={false}>
        <View style={[styles.hero, { backgroundColor: t.soft }]}>
          <Image transition={250} source={e.image} style={StyleSheet.absoluteFill} contentFit="cover" />
          <View style={[styles.heroBar, { top: insets.top + 8 }]}>
            <Pressable onPress={back} accessibilityRole="button" accessibilityLabel="Înapoi" style={styles.round}>
              <ChevronLeft size={24} color={colors.ink} />
            </Pressable>
            <Pressable
              onPress={toggleSaved}
              accessibilityRole="button"
              accessibilityLabel="Salvează evenimentul"
              accessibilityState={{ selected: saved }}
              style={styles.round}
            >
              <Heart size={22} color={colors.pink} fill={saved ? colors.pink : "transparent"} />
            </Pressable>
          </View>
        </View>

        <View style={styles.sheet}>
          <View style={styles.tags}>
            <StatusPill e={e} />
            <View style={styles.typeTag}>
              <Text style={styles.typeText}>{e.typeLabel}</Text>
            </View>
          </View>
          <Text style={styles.title}>{e.title}</Text>
          <Text style={[typography.body, { color: colors.muted, lineHeight: 22 }]}>{e.description}</Text>

          <View style={styles.facts}>
            <Fact Icon={CalendarDays} label="Data" value={shortWhen(e)} soft={t.soft} dark={t.dark} />
            <Fact Icon={Clock} label="Ora" value={e.time} soft={t.soft} dark={t.dark} />
            <Fact Icon={MapPin} label="Locul" value={e.city} soft={t.soft} dark={t.dark} />
            <Fact Icon={Users} label="Vârsta" value={e.age} soft={t.soft} dark={t.dark} />
          </View>

          <View style={styles.seats}>
            <View style={styles.seatsHead}>
              <Text style={[typography.buttonSmall, { fontSize: 14, color: colors.ink }]}>Locuri</Text>
              <Text style={[typography.buttonSmall, { fontSize: 14, color: full ? colors.muted : colors.pinkText }]}>
                {e.seatsLeft !== undefined && cap ? `${e.seatsLeft} libere din ${cap}` : e.capacityLabel}
              </Text>
            </View>
            {enrolled !== undefined && cap ? (
              <View style={styles.bar}>
                <View
                  style={[
                    styles.barFill,
                    { width: `${(enrolled / cap) * 100}%`, backgroundColor: full ? colors.muted : colors.yellow },
                  ]}
                />
              </View>
            ) : null}
            <Text style={[typography.caption, { color: colors.muted }]}>
              {enrolled !== undefined ? `${enrolled} de copii înscriși · se umple repede` : e.availabilityLabel}
            </Text>
          </View>

          <Text style={styles.section}>Ce vor face copiii</Text>
          <View style={{ gap: 10 }}>
            {e.highlights.map((h) => (
              <View key={h} style={styles.highlight}>
                <View style={[styles.ok, { backgroundColor: t.soft }]}>
                  <Check size={15} color={t.dark} strokeWidth={3} />
                </View>
                <Text style={[typography.body, { color: colors.ink, flex: 1 }]}>{h}</Text>
              </View>
            ))}
          </View>

          {e.schedule.length > 0 && (
            <>
              <Text style={styles.section}>Program</Text>
              <View>
                {e.schedule.map((s, i) => (
                  <View key={s.time + s.title} style={styles.slot}>
                    <View style={styles.rail}>
                      <View style={[styles.dot, { backgroundColor: t.main }]} />
                      {i < e.schedule.length - 1 && <View style={styles.line} />}
                    </View>
                    <View style={{ flex: 1, gap: 2, paddingBottom: 16 }}>
                      <Text style={[typography.buttonSmall, { fontSize: 12, lineHeight: 16, color: t.dark }]}>
                        {s.time}
                      </Text>
                      <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink }]}>{s.title}</Text>
                      <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.muted }]}>
                        {s.detail}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </>
          )}

          <View style={styles.note}>
            <ShieldCheck size={20} color={colors.cyanDark} />
            <Text style={[typography.body, { fontSize: 13, lineHeight: 19, color: colors.ink, flex: 1 }]}>
              {e.parentNote}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bara fixă de jos */}
      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <View style={{ flexShrink: 1 }}>
          <Text style={[typography.buttonSmall, { fontSize: 15, color: full ? colors.pinkText : colors.ink }]}>
            {full ? "Locuri epuizate" : e.seatsLeft !== undefined ? `${e.seatsLeft} locuri libere` : e.statusLabel}
          </Text>
          <Text style={[typography.caption, { color: colors.muted }]}>
            {shortWhen(e)} · {e.time}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          {e.status === "open" && !full ? (
            <Button
              label="Înscrie copilul"
              onPress={() => router.push({ pathname: "/eveniment/[slug]/inscriere", params: { slug: e.slug } })}
            />
          ) : full ? (
            <Button
              label="Intră pe listă"
              variant="secondary"
              onPress={() => Alert.alert("Listă de așteptare", "Lista de așteptare vine odată cu înscrierile reale.")}
            />
          ) : (
            <Button label="În curând" variant="secondary" disabled />
          )}
        </View>
      </View>
    </View>
  );
}

function Fact({
  Icon,
  label,
  value,
  soft,
  dark,
}: {
  Icon: typeof Clock;
  label: string;
  value: string;
  soft: string;
  dark: string;
}) {
  return (
    <View style={styles.fact}>
      <View style={[styles.factIcon, { backgroundColor: soft }]}>
        <Icon size={16} color={dark} />
      </View>
      <Text style={[typography.caption, { fontFamily: typography.label.fontFamily, color: colors.muted }]}>
        {label}
      </Text>
      <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink }]} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  missing: { alignItems: "center", justifyContent: "center", gap: 16, padding: 24 },
  hero: { height: 300 },
  heroBar: {
    position: "absolute",
    left: spacing.xl,
    right: spacing.xl,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  sheet: {
    marginTop: -32,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: colors.warm,
    paddingHorizontal: spacing.xl,
    paddingTop: 24,
    gap: 18,
  },
  tags: { flexDirection: "row", gap: 6, alignItems: "center" },
  typeTag: { borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: colors.soft },
  typeText: { ...typography.buttonSmall, fontSize: 12, lineHeight: 16, color: colors.ink },
  title: { ...typography.display, fontSize: 30, lineHeight: 32, color: colors.ink },
  facts: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  fact: { width: "48%", flexGrow: 1, gap: 6, padding: 12, borderRadius: 18, backgroundColor: colors.paper },
  factIcon: { width: 32, height: 32, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  seats: { gap: 8, padding: 14, borderRadius: 18, backgroundColor: colors.paper },
  seatsHead: { flexDirection: "row", justifyContent: "space-between" },
  bar: { height: 8, borderRadius: 4, backgroundColor: colors.soft, overflow: "hidden" },
  barFill: { height: 8, borderRadius: 4 },
  section: { ...typography.h2, color: colors.ink },
  highlight: { flexDirection: "row", alignItems: "center", gap: 10 },
  ok: { width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  slot: { flexDirection: "row", gap: 14 },
  rail: { alignItems: "center", width: 14 },
  dot: { width: 14, height: 14, borderRadius: 7, borderWidth: 3, borderColor: colors.paper, marginTop: 2 },
  line: { flex: 1, width: 2, backgroundColor: colors.border },
  note: { flexDirection: "row", gap: 10, padding: 14, borderRadius: 18, backgroundColor: colors.cyanSoft },
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: spacing.xl,
    paddingTop: 12,
    backgroundColor: colors.paper,
    borderTopWidth: 1,
    borderTopColor: colors.soft,
  },
});
