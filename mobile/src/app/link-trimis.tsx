// Link trimis (Figma: „Link trimis”, buildLinkSent2): confirmarea de după „Trimite linkul”.
// „Retrimite linkul” are o pauză de 45 de secunde, ca să nu fie apăsat la nesfârșit.
import { router, useLocalSearchParams } from "expo-router";
import { CircleAlert, Mail } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthBlobs, Confetti } from "@/components/auth-parts";
import { Button } from "@/components/ui";
import { colors, typography } from "@/theme";

const RESEND_SECONDS = 45;

export default function LinkSent() {
  const { email } = useLocalSearchParams<{ email?: string }>();
  const [left, setLeft] = useState(RESEND_SECONDS);

  // Numărătoarea inversă pentru „Retrimite linkul”.
  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  const resendLabel =
    left > 0 ? `Retrimite linkul (0:${String(left).padStart(2, "0")})` : "Retrimite linkul";

  return (
    <View style={styles.screen}>
      <AuthBlobs />
      <Confetti />
      <SafeAreaView style={styles.content}>
        <View style={styles.flex} />
        <View style={styles.icon}>
          <Mail size={50} color={colors.cyanDark} />
        </View>
        <View style={styles.head}>
          <Text style={styles.title}>Verifică emailul</Text>
          <Text style={styles.sub}>
            Ți-am trimis un link{email ? ` la ${email}` : ""}. Deschide-l de pe acest telefon ca să alegi o parolă
            nouă.
          </Text>
        </View>
        <View style={styles.tip}>
          <CircleAlert size={18} color={colors.muted} />
          <Text style={styles.tipText}>Nu îl găsești? Verifică și folderul Spam.</Text>
        </View>
        <View style={styles.flex} />
        <View style={styles.actions}>
          <Button
            label="Deschide aplicația de email"
            onPress={() => Linking.openURL("mailto:").catch(() => {})}
          />
          <Button
            label={resendLabel}
            variant="secondary"
            disabled={left > 0}
            onPress={() => setLeft(RESEND_SECONDS)}
          />
        </View>
        <Pressable onPress={() => router.back()} accessibilityRole="link" style={styles.bottom}>
          <Text style={styles.link}>Ai greșit emailul? Schimbă-l</Text>
        </Pressable>
        <Pressable onPress={() => router.dismissTo("/login")} accessibilityRole="link" style={styles.bottom}>
          <Text style={[styles.link, { color: colors.muted }]}>Înapoi la login</Text>
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm, overflow: "hidden" },
  flex: { flex: 1 },
  content: { flex: 1, alignItems: "center", paddingHorizontal: 20, paddingBottom: 14, gap: 18 },
  icon: {
    width: 124,
    height: 124,
    borderRadius: 62,
    borderWidth: 6,
    borderColor: colors.paper,
    backgroundColor: colors.cyanSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  head: { alignSelf: "stretch", gap: 6 },
  title: { ...typography.display, fontSize: 28, lineHeight: 31, color: colors.ink, textAlign: "center" },
  sub: { ...typography.body, fontSize: 15, lineHeight: 22, color: colors.muted, textAlign: "center" },
  tip: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: colors.paper,
  },
  tipText: { ...typography.body, fontSize: 13, lineHeight: 18, color: colors.muted, flex: 1 },
  actions: { alignSelf: "stretch", gap: 12 },
  bottom: { alignItems: "center", minHeight: 36, justifyContent: "center", marginTop: -8 },
  link: { ...typography.buttonSmall, fontSize: 14, lineHeight: 19, color: colors.pinkText },
});
