// 02 Login (Figma 65:12271). Deocamdată nu verifică un cont real: doar te duce în aplicație.
import { router } from "expo-router";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SafetyNote, SocialButtons } from "@/components/auth-parts";
import { Button, CheckboxRow, Logo, TextField, TopBar } from "@/components/ui";
import { useSession } from "@/context/session";
import { colors, spacing, typography } from "@/theme";

export default function Login() {
  const { signIn, askCommunity } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const emailError = !submitted
    ? undefined
    : !email.trim()
      ? "Completează adresa de email."
      : !/^\S+@\S+\.\S+$/.test(email.trim())
        ? "Adresa de email nu pare corectă."
        : undefined;
  const passwordError = submitted && !password ? "Completează parola." : undefined;

  function submit() {
    setSubmitted(true);
    const okEmail = /^\S+@\S+\.\S+$/.test(email.trim());
    if (!okEmail || !password) return;
    setLoading(true);
    // Simulăm o mică așteptare, ca la un login adevărat.
    setTimeout(() => {
      setLoading(false);
      signIn({ name: "Părinte", email: email.trim() });
      // Pe Acasă apare „Bine ai revenit!”, dacă părintele nu e încă în comunitate.
      askCommunity();
      if (router.canDismiss()) router.dismissAll();
      router.replace("/acasa");
    }, 700);
  }

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <TopBar center={<Logo width={92} />} />
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.head}>
            <Text style={[typography.display, { color: colors.ink }]}>Bine ai revenit!</Text>
            <Text style={[typography.body, { color: colors.muted }]}>
              Intră în contul de părinte ca să-ți vezi favoritele, descărcările și înscrierile.
            </Text>
          </View>

          <SocialButtons />

          <TextField
            label="Email"
            placeholder="nume@exemplu.ro"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
            error={emailError}
          />
          <TextField
            label="Parolă"
            placeholder="Parola ta"
            value={password}
            onChangeText={setPassword}
            autoComplete="current-password"
            textContentType="password"
            password
            error={passwordError}
          />

          <View style={styles.row}>
            <View style={styles.flex}>
              <CheckboxRow label="Ține-mă minte" checked={remember} onChange={setRemember} />
            </View>
            <Pressable
              onPress={() => Alert.alert("Resetare parolă", "Ecranul de resetare a parolei vine la pasul 5.")}
              accessibilityRole="link"
              hitSlop={10}
            >
              <Text style={[typography.label, { color: colors.pinkText }]}>Ai uitat parola?</Text>
            </Pressable>
          </View>

          <Button label="Intră în cont" onPress={submit} loading={loading} />

          <Pressable onPress={() => router.replace("/register")} accessibilityRole="link" style={styles.switch}>
            <Text style={[typography.label, { color: colors.pinkText }]}>Nu ai cont? Creează unul</Text>
          </Pressable>

          <SafetyNote text="Contul e doar pentru părinți. Copiii folosesc aplicația din Modul copil." />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  flex: { flex: 1 },
  content: { paddingHorizontal: spacing.xl, paddingBottom: spacing["2xl"], gap: spacing.lg },
  head: { gap: spacing.sm, marginTop: spacing.sm },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  switch: { alignItems: "center", minHeight: 44, justifyContent: "center" },
});
