// Înscrierile mele (Figma: buildEnrollments): Viitoare / Trecute, cardul fiecărei înscrieri
// (dată, loc, copil, „Confirmată”), „Adaugă în calendar” și „Anulează înscrierea” (cu confirmare).
// Fără înscrieri: „Nu ai înscrieri încă” + „Vezi evenimente”.
import { Image } from "expo-image";
import { router } from "expo-router";
import { CalendarDays, Check, ShieldCheck, User } from "lucide-react-native";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

import { eventTone } from "@/components/events";
import { Segmented } from "@/components/settings";
import { SubScreen } from "@/components/sub-screen";
import { Button } from "@/components/ui";
import { useEnrollments } from "@/context/enrollments";
import { eventMeta, getEvent } from "@/data/events";
import { addEventToCalendar } from "@/utils/calendar";
import { colors, typography } from "@/theme";

export default function EnrollmentsScreen() {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const { list, cancel } = useEnrollments();
  const today = new Date().toISOString().slice(0, 10);

  const items = list
    .map((en) => ({ en, e: getEvent(en.eventSlug) }))
    .filter((x): x is { en: (typeof list)[number]; e: NonNullable<ReturnType<typeof getEvent>> } => !!x.e)
    .filter(({ e }) => (tab === "upcoming" ? e.start >= today : e.start < today));
  const upcomingCount = list.filter((en) => (getEvent(en.eventSlug)?.start ?? "") >= today).length;

  function confirmCancel(id: string, child: string) {
    Alert.alert("Anulezi înscrierea?", `Locul lui ${child} se eliberează pentru alt copil.`, [
      { text: "Păstrează", style: "cancel" },
      { text: "Anulează înscrierea", style: "destructive", onPress: () => cancel(id) },
    ]);
  }

  return (
    <SubScreen title="Înscrierile mele">
      <Segmented
        value={tab}
        onChange={setTab}
        options={[
          { value: "upcoming", label: upcomingCount ? `Viitoare · ${upcomingCount}` : "Viitoare" },
          { value: "past", label: "Trecute" },
        ]}
      />

      {items.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.icon}>
            <CalendarDays size={44} color={colors.yellowDark} />
          </View>
          <Text style={styles.title}>{tab === "upcoming" ? "Nu ai înscrieri încă" : "Nu ai înscrieri trecute"}</Text>
          <Text style={[typography.body, { color: colors.muted, textAlign: "center" }]}>
            Când îți înscrii copilul la un eveniment sau o tabără, înscrierea apare aici.
          </Text>
          <View style={styles.action}>
            <Button label="Vezi evenimente" onPress={() => router.push("/evenimente")} />
          </View>
        </View>
      ) : (
        items.map(({ en, e }) => {
          const t = eventTone(e);
          const [day, month] = e.dateLabel.split(" ");
          return (
            <View key={en.id} style={styles.card}>
              <Pressable
                onPress={() => router.push({ pathname: "/eveniment/[slug]", params: { slug: e.slug } })}
                accessibilityRole="button"
                style={styles.top}
              >
                <View style={[styles.date, { backgroundColor: t.soft }]}>
                  <Text style={[typography.h1, { fontSize: 24, lineHeight: 26, color: t.dark }]}>{day}</Text>
                  <Text style={[typography.buttonSmall, { fontSize: 11, lineHeight: 14, color: t.dark }]}>{month}</Text>
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={[typography.h1, { fontSize: 19, lineHeight: 22, color: colors.ink }]}>{e.title}</Text>
                  <Text style={[typography.caption, { fontSize: 13, color: colors.muted }]}>
                    {eventMeta(e)} · {e.location}
                  </Text>
                </View>
                <View style={styles.thumb}>
                  <Image transition={250} source={e.image} style={StyleSheet.absoluteFill} contentFit="cover" />
                </View>
              </Pressable>
              <View style={styles.child}>
                <User size={18} color={colors.ink} />
                <Text style={[typography.label, { fontSize: 14, color: colors.ink, flex: 1 }]}>
                  {en.childName} · {en.childAge} ani
                </Text>
                <View style={styles.status}>
                  <Check size={12} color={colors.success} strokeWidth={3} />
                  <Text style={[typography.buttonSmall, { fontSize: 12, lineHeight: 16, color: colors.success }]}>
                    Confirmată
                  </Text>
                </View>
              </View>
              <View style={styles.actions}>
                <Pressable
                  onPress={() => addEventToCalendar(e)}
                  accessibilityRole="button"
                  style={styles.calendar}
                >
                  <CalendarDays size={16} color={colors.ink} />
                  <Text style={[typography.buttonSmall, { fontSize: 13, color: colors.ink }]}>Adaugă în calendar</Text>
                </Pressable>
                {tab === "upcoming" && (
                  <Pressable
                    onPress={() => confirmCancel(en.id, en.childName)}
                    accessibilityRole="button"
                    style={styles.cancel}
                  >
                    <Text style={[typography.buttonSmall, { fontSize: 13, color: colors.pinkText }]}>
                      Anulează înscrierea
                    </Text>
                  </Pressable>
                )}
              </View>
            </View>
          );
        })
      )}

      <View style={styles.note}>
        <ShieldCheck size={20} color={colors.cyanDark} />
        <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.ink, flex: 1 }]}>
          Detaliile finale despre program și preluare vor fi comunicate înainte de eveniment.
        </Text>
      </View>
      {items.length > 0 && (
        <Button label="Vezi alte evenimente" variant="secondary" onPress={() => router.push("/evenimente")} />
      )}
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, paddingVertical: 32 },
  icon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.yellowSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  title: { ...typography.display, fontSize: 26, lineHeight: 30, color: colors.ink, textAlign: "center" },
  action: { alignSelf: "stretch", marginTop: 8 },
  card: { gap: 12, padding: 14, borderRadius: 22, backgroundColor: colors.paper },
  top: { flexDirection: "row", gap: 12, alignItems: "center" },
  date: { width: 60, height: 64, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  thumb: { width: 48, height: 48, borderRadius: 12, overflow: "hidden" },
  child: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: colors.soft,
  },
  status: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: "#DFF3E1",
  },
  actions: { flexDirection: "row", gap: 10, alignItems: "center", flexWrap: "wrap" },
  calendar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 40,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.paper,
  },
  cancel: { minHeight: 40, paddingHorizontal: 8, justifyContent: "center" },
  note: { flexDirection: "row", gap: 10, padding: 14, borderRadius: 18, backgroundColor: colors.cyanSoft },
});
