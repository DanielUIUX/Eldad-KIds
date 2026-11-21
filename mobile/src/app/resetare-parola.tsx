// Resetare parolă (Figma: „Resetare parolă”, buildForgot2): scrii emailul contului și primești
// un link. Deocamdată nu există conturi reale, deci nu se trimite niciun email.
import { router, useLocalSearchParams } from "expo-router";
import { Lock } from "lucide-react-native";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthBlobs, AuthTopBar } from "@/components/auth-parts";
import { Button, TextField } from "@/components/ui";
import { colors, typography } from "@/theme";

export default function ForgotPassword() {
  const params = useLocalSearchParams<{ email?: string }>();
  const [email, setEmail] = useState(params.email ?? "");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const ok = /^\S+@\S+\.\S+$/.test(email.trim());
  const error = submitted && !ok ? (email.trim() ? "Adresa de email nu pare corectă." : "Completează emailul.") : undefined;

  function submit() {
    setSubmitted(true);
    if (!ok) return;
    setLoading(true);
    // Simulăm o mică așteptare, ca la o trimitere adevărată.
    setTimeout(() => {
      setLoading(false);
      router.push({ pathname: "/link-trimis", params: { email: email.trim() } });
    }, 600);
  }

  return (
    <View style={styles.screen}>
      <AuthBlobs />
      <SafeAreaView style={styles.flex}>
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <AuthTopBar />
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            <View style={styles.icon}>
              <Lock size={32} color={colors.pink} />
            </View>
            <View style={styles.head}>
              <Text style={styles.title}>Ai uitat parola?</Text>
              <Text style={styles.sub}>
                Scrie emailul contului de părinte și îți trimitem un link ca să alegi o parolă nouă.
              </Text>
            </View>
            <TextField
              label="Email"
              placeholder="nume@exemplu.ro"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
              error={error}
            />
            <View style={styles.flex} />
            <Button label="Trimite linkul" onPress={submit} loading={loading} />
            <Pressable onPress={() => router.back()} accessibilityRole="link" style={styles.bottom}>
              <Text style={styles.link}>Mi-am amintit · Înapoi la login</Text>
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm, overflow: "hidden" },
  flex: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 34, gap: 22 },
  icon: {
    width: 72,
    height: 72,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  head: { gap: 6 },
  title: { ...typography.display, fontSize: 28, lineHeight: 31, color: colors.ink },
  sub: { ...typography.body, fontSize: 15, lineHeight: 22, color: colors.muted },
  bottom: { alignItems: "center", minHeight: 44, justifyContent: "center", marginTop: -8 },
  link: { ...typography.buttonSmall, fontSize: 15, lineHeight: 20, color: colors.pinkText },
});
