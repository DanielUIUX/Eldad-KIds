// 04 Cont creat · CTA Comunitate (Figma: buildAccountCreated2). Apare o singură dată, după
// înregistrare: confirmarea contului și invitația în comunitatea părinților.
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { CalendarDays, Check, EyeOff, Heart, type LucideIcon, Users } from "lucide-react-native";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Confetti } from "@/components/auth-parts";
import { Button, Logo } from "@/components/ui";
import { firstName, useSession } from "@/context/session";
import { colors, typography } from "@/theme";
import { roomy } from "@/utils/text";

const BENEFITS: { Icon: LucideIcon; text: string }[] = [
  { Icon: Heart, text: "Sfaturi și resurse pentru acasă" },
  { Icon: CalendarDays, text: "Afli primul de evenimente și tabere" },
  { Icon: EyeOff, text: "Numărul tău de telefon rămâne privat" },
];

const WHITE_20 = "rgba(255,255,255,0.2)";

export default function AccountCreated() {
  const { parent } = useSession();
  const name = parent ? firstName(parent.name) : "";

  return (
    <View style={styles.screen}>
      <Confetti />
      <SafeAreaView style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content}>
          <Logo width={120} />
          <View style={styles.flex} />

          <View style={styles.success}>
            <Check size={44} color={colors.white} strokeWidth={3} />
          </View>
          <View style={styles.head}>
            <Text style={styles.title}>Contul e gata{name ? `, ${name}` : ""}!</Text>
            <Text style={styles.sub}>Mai e un pas care face diferența:</Text>
          </View>

          <LinearGradient
            colors={[colors.violet, colors.violetDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            <View style={styles.deco} />
            <View style={styles.cardHead}>
              <View style={styles.cardIcon}>
                <Users size={24} color={colors.white} />
              </View>
              <Text style={styles.cardTitle}>Comunitatea părinților Eldad Kids</Text>
            </View>
            {BENEFITS.map(({ Icon, text }) => (
              <View key={text} style={styles.benefit}>
                <View style={styles.benefitIcon}>
                  <Icon size={15} color={colors.white} />
                </View>
                <Text style={styles.benefitText}>{text}</Text>
              </View>
            ))}
            <Pressable
              onPress={() =>
                Alert.alert("Comunitatea WhatsApp", "Linkul de invitație încă nu a fost primit. Îl adăugăm când îl avem.")
              }
              accessibilityRole="button"
              accessibilityLabel="Intră în comunitate"
              style={({ pressed }) => [styles.cta, pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] }]}
            >
              <Text style={styles.ctaText} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
                {roomy("Intră în comunitate")}
              </Text>
            </Pressable>
          </LinearGradient>

          <View style={styles.flex} />
          <View style={styles.bottom}>
            <Button
              label="Mai târziu · mergi la aplicație"
              variant="secondary"
              onPress={() => router.replace("/acasa")}
            />
            <Text style={styles.legal}>
              Se deschide WhatsApp. Comunitatea e doar pentru părinți, iar numărul tău rămâne privat.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm, overflow: "hidden" },
  flex: { flex: 1 },
  content: { flexGrow: 1, alignItems: "center", paddingHorizontal: 20, paddingTop: 12, paddingBottom: 14, gap: 16 },
  success: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.success,
    alignItems: "center",
    justifyContent: "center",
  },
  head: { alignSelf: "stretch", gap: 6 },
  title: { ...typography.display, fontSize: 28, lineHeight: 31, color: colors.ink, textAlign: "center" },
  sub: { ...typography.body, fontSize: 15, lineHeight: 22, color: colors.muted, textAlign: "center" },
  card: { alignSelf: "stretch", borderRadius: 28, padding: 18, gap: 12, overflow: "hidden" },
  deco: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    top: -70,
    right: -50,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  cardHead: { flexDirection: "row", alignItems: "center", gap: 12 },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: WHITE_20,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: { ...typography.cardTitle, fontSize: 19, lineHeight: 21, color: colors.white, flex: 1 },
  benefit: { flexDirection: "row", alignItems: "center", gap: 10 },
  benefitIcon: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  benefitText: { ...typography.label, fontSize: 14, lineHeight: 19, color: colors.white, flex: 1 },
  cta: {
    height: 50,
    borderRadius: 24,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    marginTop: 2,
  },
  ctaText: { ...typography.buttonSmall, fontSize: 17, lineHeight: 22, color: colors.violetDark, alignSelf: "stretch", textAlign: "center" },
  bottom: { alignSelf: "stretch", gap: 10 },
  legal: { ...typography.caption, fontSize: 12, lineHeight: 16, color: colors.muted, textAlign: "center" },
});
