// Comunitatea părinților (Figma: buildCommunity2 + specificația 5.11): hero violet,
// „Ce primești”, regulile (inclusiv că numărul de telefon rămâne privat), întrebări frecvente
// și „Intră în comunitate”. E o comunitate WhatsApp de anunțuri, nu un grup obișnuit:
// membrii primesc noutățile, dar nu își văd unii altora numerele de telefon.
import { LinearGradient } from "expo-linear-gradient";
import { CalendarDays, ChevronDown, EyeOff, Heart, ShieldCheck, Users } from "lucide-react-native";
import { useState } from "react";
import { Alert, LayoutAnimation, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { TopBar } from "@/components/ui";
import { useSession } from "@/context/session";
import { openExternal } from "@/utils/external";
import { colors, spacing, typography } from "@/theme";
import { roomy } from "@/utils/text";

/** Linkul de invitație în comunitate (încă nefurnizat). Când îl avem, îl punem aici. */
const WHATSAPP_INVITE = "";

const BENEFITS = [
  { Icon: Heart, title: "Sfaturi și resurse pentru acasă", sub: "Idei pentru a vorbi cu copilul despre credință" },
  { Icon: CalendarDays, title: "Afli primul de evenimente și tabere", sub: "Anunțuri și locuri disponibile" },
  { Icon: Users, title: "La curent cu tot ce se întâmplă", sub: "Noutăți Eldad Kids, direct pe WhatsApp" },
];

// Întrebările de pe site (pagina Părinți), adaptate pentru aplicație.
const FAQ = [
  {
    q: "Copilul are nevoie de cont pentru a folosi Eldad Kids?",
    a: "Nu. Copiii folosesc aplicația fără cont. Contul e doar pentru părinte: favorite, descărcări și înscrieri.",
  },
  {
    q: "Pot vedea înainte ce urmărește sau ascultă copilul?",
    a: "Da. Cântecele, videoclipurile și poveștile au titlu, descriere, vârstă recomandată și durată acolo unde informația este disponibilă.",
  },
  {
    q: "Cum funcționează înscrierea la evenimente?",
    a: "Înscrierea o face părintele sau tutorele, din contul lui, în câțiva pași. Înscrierile le găsești în Cont → Înscrierile mele.",
  },
  {
    q: "Copiii pot comenta sau discuta între ei?",
    a: "Nu. Nu avem comentarii publice, chat între copii sau profiluri publice. Comunitatea WhatsApp e doar pentru adulți.",
  },
  {
    q: "Poveștile sunt din Biblie?",
    a: "Da. Sunt întâmplări biblice repovestite pe înțelesul copiilor, cu referința biblică, morala și întrebări pentru familie.",
  },
];

export default function ParentsScreen() {
  const { markCommunityJoined } = useSession();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState<number | null>(0);

  function join() {
    if (!WHATSAPP_INVITE) {
      Alert.alert("Comunitatea WhatsApp", "Linkul de invitație încă nu a fost primit. Îl adăugăm când îl avem.");
      return;
    }
    openExternal(WHATSAPP_INVITE, { app: true });
    // De acum nu mai apare invitația „Bine ai revenit!” după conectare.
    markCommunityJoined();
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <TopBar title="Părinți" />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 28 }]}>
        <LinearGradient
          colors={[colors.violet, colors.violetDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={[styles.deco, { width: 200, height: 200, top: -80, right: -60, opacity: 0.12 }]} />
          <View style={[styles.deco, { width: 120, height: 120, bottom: -40, left: -40, opacity: 0.08 }]} />
          <View style={styles.heroIcon}>
            <Users size={30} color={colors.white} />
          </View>
          <Text style={styles.heroTitle}>Comunitatea părinților Eldad Kids</Text>
          <Text style={[typography.body, { fontSize: 14, color: "rgba(255,255,255,0.92)" }]}>
            O comunitate WhatsApp doar pentru părinți, unde ești la curent cu tot ce se întâmplă: sfaturi, evenimente și tabere.
          </Text>
        </LinearGradient>

        <Text style={[typography.h2, { color: colors.ink }]}>Ce primești</Text>
        <View style={styles.card}>
          {BENEFITS.map(({ Icon, title, sub }, i) => (
            <View key={title} style={[styles.benefit, i < BENEFITS.length - 1 && styles.divider]}>
              <View style={styles.benefitIcon}>
                <Icon size={20} color={colors.violetDark} />
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink }]}>{title}</Text>
                <Text style={[typography.caption, { color: colors.muted }]}>{sub}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.rules}>
          <ShieldCheck size={20} color={colors.cyanDark} />
          <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.ink, flex: 1 }]}>
            Comunitatea e doar pentru adulți. Copiii nu au acces la ea din aplicație.
          </Text>
        </View>
        <View style={styles.phone}>
          <EyeOff size={20} color={colors.cyanDark} />
          <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.ink, flex: 1 }]}>
            Nu e un grup obișnuit, ci o comunitate de anunțuri:{" "}
            <Text style={{ fontFamily: typography.button.fontFamily }}>
              numărul tău de telefon nu e vizibil celorlalți părinți
            </Text>
            .
          </Text>
        </View>

        <Text style={[typography.h2, { color: colors.ink }]}>Întrebări frecvente</Text>
        <View style={styles.card}>
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <View key={f.q} style={[i < FAQ.length - 1 && styles.divider]}>
                <Pressable
                  onPress={() => {
                    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                    setOpen(isOpen ? null : i);
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: isOpen }}
                  style={styles.faqHead}
                >
                  <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink, flex: 1 }]}>{f.q}</Text>
                  <ChevronDown
                    size={20}
                    color={colors.muted}
                    style={{ transform: [{ rotate: isOpen ? "180deg" : "0deg" }] }}
                  />
                </Pressable>
                {isOpen && (
                  <Text style={[typography.body, { color: colors.muted, paddingHorizontal: 12, paddingBottom: 14 }]}>
                    {f.a}
                  </Text>
                )}
              </View>
            );
          })}
        </View>

        <Pressable
          onPress={join}
          accessibilityRole="link"
          accessibilityLabel="Intră în comunitatea WhatsApp. Se deschide în afara aplicației"
          style={({ pressed }) => [
            styles.cta,
            pressed && { backgroundColor: colors.pinkText, transform: [{ scale: 0.98 }] },
          ]}
        >
          <Users size={20} color={colors.white} />
          <Text
            style={[typography.button, { color: colors.white }]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            {roomy("Intră în comunitate")}
          </Text>
        </Pressable>
        <Text style={[typography.caption, { color: colors.muted, textAlign: "center" }]}>
          Se deschide WhatsApp, în afara aplicației.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, gap: 18 },
  hero: { borderRadius: 30, padding: 22, gap: 12, overflow: "hidden" },
  deco: { position: "absolute", borderRadius: 999, backgroundColor: colors.white },
  heroIcon: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroTitle: { ...typography.display, fontSize: 28, lineHeight: 30, color: colors.white },
  card: { borderRadius: 22, paddingHorizontal: 6, paddingVertical: 4, backgroundColor: colors.paper, marginTop: -6 },
  benefit: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 10, paddingVertical: 12 },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.soft },
  benefitIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: colors.violetSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  rules: { flexDirection: "row", gap: 10, padding: 14, borderRadius: 18, backgroundColor: colors.cyanSoft },
  phone: {
    flexDirection: "row",
    gap: 10,
    padding: 14,
    borderRadius: 18,
    backgroundColor: colors.cyanSoft,
    marginTop: -8,
  },
  faqHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    minHeight: 56,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  cta: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingHorizontal: 20,
    borderRadius: 28,
    backgroundColor: colors.pink,
  },
});
