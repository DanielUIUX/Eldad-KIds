// 04 Cont creat · CTA Comunitate (Figma 79:3748). Apare o singură dată, după înregistrare.
import { router } from "expo-router";
import { Check, Users } from "lucide-react-native";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button, Logo } from "@/components/ui";
import { firstName, useSession } from "@/context/session";
import { colors, radius, spacing, typography } from "@/theme";

const BENEFITS = [
  "Sfaturi și resurse pentru acasă",
  "Afli primul de evenimente și tabere",
  "Numărul tău de telefon rămâne privat",
];

export default function AccountCreated() {
  const { parent } = useSession();
  const name = parent ? firstName(parent.name) : "";

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.top}>
          <Logo width={120} />
          <View style={styles.success}>
            <Check size={36} color={colors.white} strokeWidth={3} />
          </View>
          <Text style={[typography.display, styles.center]}>Contul e gata{name ? `, ${name}` : ""}!</Text>
          <Text style={[typography.body, styles.center, { color: colors.muted }]}>Mai e un pas care face diferența:</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHead}>
            <View style={styles.cardIcon}>
              <Users size={22} color={colors.white} />
            </View>
            <Text style={[typography.cardTitle, { color: colors.ink, flex: 1 }]}>Comunitatea părinților Eldad Kids</Text>
          </View>
          {BENEFITS.map((b) => (
            <View key={b} style={styles.benefit}>
              <View style={styles.benefitIcon}>
                <Check size={14} color={colors.violetDark} strokeWidth={3} />
              </View>
              <Text style={[typography.body, { color: colors.ink, flex: 1 }]}>{b}</Text>
            </View>
          ))}
          <Button
            label="Intră în comunitate"
            onPress={() =>
              Alert.alert("Comunitatea WhatsApp", "Linkul de invitație încă nu a fost primit. Îl adăugăm când îl avem.")
            }
          />
        </View>

        <View style={styles.bottom}>
          <Button
            label="Mai târziu · mergi la aplicație"
            variant="secondary"
            onPress={() => router.replace("/acasa")}
          />
          <Text style={[typography.caption, styles.center, { color: colors.muted }]}>
            Se deschide WhatsApp. Comunitatea e doar pentru părinți, iar numărul tău rămâne privat.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  content: { flexGrow: 1, paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, gap: spacing["2xl"] },
  top: { alignItems: "center", gap: spacing.md },
  center: { textAlign: "center", color: colors.ink },
  success: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.success,
    alignItems: "center",
    justifyContent: "center",
  },
  card: { backgroundColor: colors.violetSoft, borderRadius: radius.xl, padding: spacing.xl, gap: spacing.md },
  cardHead: { flexDirection: "row", alignItems: "center", gap: spacing.md, marginBottom: spacing.xs },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.violet,
    alignItems: "center",
    justifyContent: "center",
  },
  benefit: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  benefitIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  bottom: { marginTop: "auto", gap: spacing.sm },
});
