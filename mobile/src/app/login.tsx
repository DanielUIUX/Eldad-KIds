// 02 Login (Figma 65:12271). Deocamdată nu verifică un cont real: doar te duce în aplicație.
import { router } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthHead, AuthTopBar, SafetyNote, SocialButtons } from "@/components/auth-parts";
import { Button, CheckboxRow, TextField } from "@/components/ui";
import { useSession } from "@/context/session";
import { colors, typography } from "@/theme";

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
        <AuthTopBar />
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <AuthHead
            title="Bine ai revenit!"
            sub="Intră în contul de părinte ca să-ți vezi favoritele, descărcările și înscrierile."
          />

          <SocialButtons />

          <View style={styles.form}>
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
            placeholder="••••••••"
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
              onPress={() => router.push({ pathname: "/resetare-parola", params: { email: email.trim() } })}
              accessibilityRole="link"
              hitSlop={10}
            >
              <Text style={styles.link}>Ai uitat parola?</Text>
            </Pressable>
          </View>
          </View>

          <Button label="Intră în cont" onPress={submit} loading={loading} />

          <Pressable onPress={() => router.replace("/register")} accessibilityRole="link" style={styles.switch}>
            <Text style={styles.link}>Nu ai cont? Creează unul</Text>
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
  // Figma (buildLogin2): margini 20, 20 între blocuri, 14 între câmpuri.
  content: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 34, gap: 20 },
  form: { gap: 14 },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  link: { ...typography.buttonSmall, fontSize: 14, lineHeight: 19, color: colors.pinkText },
  switch: { alignItems: "center", minHeight: 44, justifyContent: "center" },
});
