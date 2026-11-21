// 03 Register (Figma 65:12329). Validează câmpurile ca în specificație (secțiunea 7),
// apoi te duce la „Cont creat”. Nu creează încă un cont real.
import { router } from "expo-router";
import { Info } from "lucide-react-native";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SocialButtons } from "@/components/auth-parts";
import { Button, CheckboxRow, Logo, TextField, TopBar } from "@/components/ui";
import { useSession } from "@/context/session";
import { colors, spacing, typography } from "@/theme";

export default function Register() {
  const { signIn } = useSession();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isParent, setIsParent] = useState(false);
  const [terms, setTerms] = useState(false);
  const [news, setNews] = useState(false); // opțional, nebifat implicit (GDPR)
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const errors = {
    name: !name.trim() ? "Completează numele." : undefined,
    email: !email.trim()
      ? "Completează adresa de email."
      : !/^\S+@\S+\.\S+$/.test(email.trim())
        ? "Adresa de email nu pare corectă."
        : undefined,
    password: password.length < 8 ? "Parola are nevoie de cel puțin 8 caractere." : undefined,
    consent: !isParent || !terms ? "Confirmă că ești părinte sau tutore și acceptă Termenii ca să continui." : undefined,
  };
  const show = (e?: string) => (submitted ? e : undefined);

  function submit() {
    setSubmitted(true);
    if (Object.values(errors).some(Boolean)) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      signIn({ name: name.trim(), email: email.trim() });
      if (router.canDismiss()) router.dismissAll();
      router.replace("/cont-creat");
    }, 700);
  }

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <TopBar center={<Logo width={92} />} />
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.head}>
            <Text style={[typography.display, { color: colors.ink }]}>Cont de părinte</Text>
            <Text style={[typography.body, { color: colors.muted }]}>
              Durează un minut. Îți salvăm favoritele, descărcările și înscrierile.
            </Text>
          </View>

          <SocialButtons />

          <TextField
            label="Nume"
            placeholder="Numele tău"
            value={name}
            onChangeText={setName}
            autoComplete="name"
            textContentType="name"
            error={show(errors.name)}
          />
          <TextField
            label="Email"
            placeholder="nume@exemplu.ro"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
            error={show(errors.email)}
          />
          <View style={styles.passwordBlock}>
            <TextField
              label="Parolă"
              placeholder="Alege o parolă"
              value={password}
              onChangeText={setPassword}
              autoComplete="new-password"
              textContentType="newPassword"
              password
              error={show(errors.password)}
            />
            {!show(errors.password) && (
              <View style={styles.hint}>
                <Info size={14} color={colors.muted} />
                <Text style={[typography.caption, { color: colors.muted }]}>Cel puțin 8 caractere, cu o cifră</Text>
              </View>
            )}
          </View>

          <View>
            <CheckboxRow
              label="Confirm că sunt părinte sau tutore"
              checked={isParent}
              onChange={setIsParent}
              error={submitted && !isParent}
            />
            <CheckboxRow
              label="Accept Termenii și Politica de confidențialitate"
              checked={terms}
              onChange={setTerms}
              error={submitted && !terms}
            />
            <CheckboxRow label="Vreau noutăți despre evenimente (opțional)" checked={news} onChange={setNews} />
            {show(errors.consent) && (
              <Text style={[typography.caption, { color: colors.pinkText }]}>{errors.consent}</Text>
            )}
          </View>

          <Button label="Creează contul" onPress={submit} loading={loading} />

          <Pressable onPress={() => router.replace("/login")} accessibilityRole="link" style={styles.switch}>
            <Text style={[typography.label, { color: colors.pinkText }]}>Ai deja cont? Intră</Text>
          </Pressable>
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
  passwordBlock: { gap: spacing.xs },
  hint: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
  switch: { alignItems: "center", minHeight: 44, justifyContent: "center" },
});
