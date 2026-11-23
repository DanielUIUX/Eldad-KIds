// 03 Register (Figma 65:12329). Validează câmpurile ca în specificație (secțiunea 7),
// apoi te duce la „Cont creat”. Nu creează încă un cont real.
import { router } from "expo-router";
import { Check } from "lucide-react-native";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthHead, AuthTopBar, SocialButtons } from "@/components/auth-parts";
import { Button, CheckboxRow, TextField } from "@/components/ui";
import { useSession } from "@/context/session";
import { colors, typography } from "@/theme";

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

  // Bifa de sub parolă se face verde când parola respectă regula.
  const passwordOk = password.length >= 8 && /\d/.test(password);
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
        <AuthTopBar />
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <AuthHead title="Cont de părinte" sub="Durează un minut. Îți salvăm favoritele, descărcările și înscrierile." />

          <SocialButtons />

          <View style={styles.form}>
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
              placeholder="Minimum 8 caractere"
              value={password}
              onChangeText={setPassword}
              autoComplete="new-password"
              textContentType="newPassword"
              password
              error={show(errors.password)}
            />
            {!show(errors.password) && (
              <View style={styles.hint}>
                <Check size={14} color={passwordOk ? colors.success : colors.muted} strokeWidth={3} />
                <Text style={styles.hintText}>Cel puțin 8 caractere, cu o cifră</Text>
              </View>
            )}
          </View>
          </View>

          {/* Acordurile, pe un card alb (Figma: „Consents”) */}
          <View style={styles.consents}>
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
              <Text style={[typography.label, { fontSize: 12, color: colors.pinkText }]}>{errors.consent}</Text>
            )}
          </View>

          <Button label="Creează contul" onPress={submit} loading={loading} />

          <Pressable onPress={() => router.replace("/login")} accessibilityRole="link" style={styles.switch}>
            <Text style={styles.link}>Ai deja cont? Intră</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  flex: { flex: 1 },
  // Figma (buildRegister2): margini 20, 20 între blocuri, 14 între câmpuri.
  content: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 34, gap: 20 },
  form: { gap: 14 },
  passwordBlock: { gap: 8 },
  hint: { flexDirection: "row", alignItems: "center", gap: 6 },
  hintText: { ...typography.label, fontSize: 12, lineHeight: 16, color: colors.muted },
  consents: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18, backgroundColor: colors.paper },
  link: { ...typography.buttonSmall, fontSize: 14, lineHeight: 19, color: colors.pinkText },
  switch: { alignItems: "center", minHeight: 44, justifyContent: "center" },
});
