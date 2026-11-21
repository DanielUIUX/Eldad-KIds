// Înscriere confirmată (Figma: buildEnrollDone2): bife, „Te așteptăm pe …!”, biletul,
// indiciul spre comunitate, „Gata” și „Adaugă în calendar”.
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { CalendarDays, Check, MapPin, User, Users } from "lucide-react-native";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { eventTone } from "@/components/events";
import { Button } from "@/components/ui";
import { eventWhen, getEvent } from "@/data/events";
import { colors, typography } from "@/theme";

const CONFETTI = [
  { x: "8%", y: 40, c: colors.pink, r: 0 },
  { x: "22%", y: 110, c: colors.yellow, r: 30 },
  { x: "80%", y: 60, c: colors.cyan, r: -20 },
  { x: "90%", y: 150, c: colors.violet, r: 45 },
  { x: "60%", y: 20, c: colors.yellow, r: 10 },
  { x: "35%", y: 30, c: colors.cyan, r: -40 },
  { x: "70%", y: 120, c: colors.pink, r: 60 },
] as const;

export default function EnrollConfirmed() {
  const { slug, child, age } = useLocalSearchParams<{ slug: string; child?: string; age?: string }>();
  const e = getEvent(slug);
  if (!e) return null;
  const t = eventTone(e);
  const [day, month] = e.dateLong.split(" ");
  const done = () => router.dismissTo("/evenimente");

  return (
    <SafeAreaView style={styles.screen}>
      {/* Confetti */}
      {CONFETTI.map((p, i) => (
        <View
          key={i}
          pointerEvents="none"
          style={[styles.confetti, { left: p.x, top: p.y, backgroundColor: p.c, transform: [{ rotate: `${p.r}deg` }] }]}
        />
      ))}
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.success}>
          <Check size={42} color={colors.white} strokeWidth={3} />
        </View>
        <Text style={styles.title}>
          Te așteptăm pe {day} {month}!
        </Text>
        <Text style={[typography.body, { color: colors.muted, textAlign: "center" }]}>
          Am primit înscrierea {child ? `lui ${child}` : "copilului"}. Îți trimitem detaliile finale pe email înainte de
          eveniment.
        </Text>

        <View style={styles.ticket}>
          <View style={[styles.ticketHead, { backgroundColor: t.soft }]}>
            <View style={styles.ticketArt}>
              <Image transition={250} source={e.image} style={StyleSheet.absoluteFill} contentFit="cover" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[typography.buttonSmall, { color: colors.ink }]}>{e.title}</Text>
              <Text style={[typography.caption, { fontFamily: typography.label.fontFamily, color: colors.success }]}>
                Înscriere confirmată
              </Text>
            </View>
          </View>
          {[
            { Icon: CalendarDays, text: eventWhen(e) },
            { Icon: MapPin, text: `${e.location}, ${e.city}` },
            { Icon: User, text: child ? `${child}${age ? ` · ${age} ani` : ""}` : "Copilul tău" },
          ].map(({ Icon, text }, i, arr) => (
            <View key={text} style={[styles.fact, i < arr.length - 1 && styles.divider]}>
              <View style={styles.factIcon}>
                <Icon size={16} color={colors.ink} />
              </View>
              <Text style={[typography.body, { color: colors.ink, flex: 1 }]}>{text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.community}>
          <Users size={20} color={colors.violetDark} />
          <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.ink, flex: 1 }]}>
            Anunțurile despre eveniment apar și în comunitatea părinților.
          </Text>
        </View>

        <View style={styles.actions}>
          <Button label="Gata" onPress={done} />
          <Button
            label="Adaugă în calendar"
            variant="secondary"
            onPress={() => Alert.alert("Calendar", "Adăugarea în calendar vine într-un pas următor.")}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  content: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 48, paddingBottom: 24, gap: 16, alignItems: "stretch" },
  confetti: { position: "absolute", width: 12, height: 18, borderRadius: 3, opacity: 0.85 },
  success: {
    alignSelf: "center",
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.success,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { ...typography.display, fontSize: 30, lineHeight: 34, color: colors.ink, textAlign: "center" },
  ticket: { borderRadius: 24, overflow: "hidden", backgroundColor: colors.paper },
  ticketHead: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 14, paddingVertical: 12 },
  ticketArt: { width: 52, height: 52, borderRadius: 14, overflow: "hidden", backgroundColor: colors.paper },
  fact: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 14, paddingVertical: 10 },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.soft },
  factIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: colors.soft,
    alignItems: "center",
    justifyContent: "center",
  },
  community: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 14,
    borderRadius: 18,
    backgroundColor: colors.violetSoft,
  },
  actions: { gap: 12, marginTop: "auto" },
});
