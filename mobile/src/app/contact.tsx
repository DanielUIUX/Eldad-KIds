// Contact (Figma: buildContact2 + specificația 5.13): „Suntem aici.”, trimitere spre Despre,
// subiect (o singură alegere), nume, email, mesaj (minimum 10 caractere) și „Trimite mesajul”.
// Ca și pe site, formularul nu trimite încă nicăieri: confirmă primirea. Trimiterea reală vine cu serverul.
import { router } from "expo-router";
import { Check, ChevronRight, Star } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { SubScreen } from "@/components/sub-screen";
import { Button, Chip, TextField } from "@/components/ui";
import { useSession } from "@/context/session";
import { colors, radius, typography } from "@/theme";

const SUBJECTS = ["Conținut", "Evenimente", "Shop Kids", "Colaborări"];

export default function ContactScreen() {
  const { parent } = useSession();
  const [subject, setSubject] = useState<string | null>(null);
  const [name, setName] = useState(parent?.name ?? "");
  const [email, setEmail] = useState(parent?.email ?? "");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);

  const errors = {
    subject: !subject ? "Alege subiectul mesajului." : undefined,
    name: !name.trim() ? "Completează numele." : undefined,
    email: !/^\S+@\S+\.\S+$/.test(email.trim()) ? "Adresa de email nu pare corectă." : undefined,
    message: message.trim().length < 10 ? "Mesajul are nevoie de cel puțin 10 caractere." : undefined,
  };
  const show = (m?: string) => (submitted ? m : undefined);

  function send() {
    setSubmitted(true);
    if (Object.values(errors).some(Boolean)) return;
    setSent(true);
  }

  if (sent) {
    return (
      <SubScreen title="Contact" fixed>
        <View style={styles.sent}>
          <View style={styles.success}>
            <Check size={40} color={colors.white} strokeWidth={3} />
          </View>
          <Text style={styles.title}>Mulțumim, {name.trim().split(/\s+/)[0]}!</Text>
          <Text style={[typography.body, { color: colors.muted, textAlign: "center" }]}>
            Am primit mesajul despre „{subject}”. Îți răspundem pe {email.trim()} cât de repede putem.
          </Text>
          <View style={{ alignSelf: "stretch", marginTop: 12 }}>
            <Button label="Gata" onPress={() => (router.canGoBack() ? router.back() : router.replace("/acasa"))} />
          </View>
        </View>
      </SubScreen>
    );
  }

  return (
    <SubScreen title="Contact" footer={<Button label="Trimite mesajul" onPress={send} />}>
      <View style={{ gap: 8 }}>
        <Text style={styles.title}>Suntem aici.</Text>
        <Text style={[typography.body, { color: colors.muted }]}>
          Scrie-ne despre conținut, evenimente, Shop Kids sau colaborări. Răspundem cât de repede putem.
        </Text>
      </View>

      <Pressable onPress={() => router.push("/despre")} accessibilityRole="button" style={styles.faq}>
        <Star size={18} color={colors.yellowDark} fill={colors.yellowDark} />
        <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.ink, flex: 1 }]}>
          Înainte să scrii: poate răspunsul e deja în pagina Despre.
        </Text>
        <ChevronRight size={18} color={colors.yellowDark} />
      </Pressable>

      <View style={{ gap: 8 }}>
        <Text style={[typography.label, { color: colors.ink }]}>Subiect</Text>
        <View style={styles.chips}>
          {SUBJECTS.map((s) => (
            <Chip key={s} label={s} active={s === subject} onPress={() => setSubject(s)} />
          ))}
        </View>
        {show(errors.subject) ? (
          <Text style={[typography.caption, { color: colors.pinkText }]}>{errors.subject}</Text>
        ) : null}
      </View>

      <TextField label="Nume" value={name} onChangeText={setName} autoComplete="name" error={show(errors.name)} />
      <TextField
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        error={show(errors.email)}
      />
      <View style={{ gap: 6 }}>
        <Text style={[typography.label, { color: colors.ink }]}>Mesaj</Text>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Scrie-ne pe scurt cu ce te putem ajuta…"
          placeholderTextColor={colors.muted}
          multiline
          accessibilityLabel="Mesaj"
          style={[
            typography.body,
            styles.textarea,
            {
              borderColor: show(errors.message) ? colors.pinkText : colors.border,
              borderWidth: show(errors.message) ? 2 : 1.5,
            },
          ]}
        />
        <Text style={[typography.caption, { color: show(errors.message) ? colors.pinkText : colors.muted }]}>
          {show(errors.message) ?? "Mesajul e pentru adulți. Nu cere date despre copil."}
        </Text>
      </View>
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.display, fontSize: 32, lineHeight: 36, color: colors.ink },
  faq: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 14,
    borderRadius: 18,
    backgroundColor: colors.yellowSoft,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  textarea: {
    minHeight: 130,
    borderRadius: radius.md,
    backgroundColor: colors.paper,
    paddingHorizontal: 16,
    paddingVertical: 12,
    textAlignVertical: "top",
    color: colors.ink,
  },
  sent: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  success: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.success,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
});
