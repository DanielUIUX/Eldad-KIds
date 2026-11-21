// Eveniment · Înscriere (Figma: buildEnroll2): rezumatul evenimentului, „Despre copil”
// (nume, vârsta din intervalul evenimentului, alergii), „Părinte sau tutore” (din cont),
// telefon, confirmări și bara fixă „Trimite înscrierea”.
// Fără cont de părinte nu se poate înscrie: arătăm invitația de login.
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { EventMini } from "@/components/events";
import { SubScreen } from "@/components/sub-screen";
import { Button, CheckboxRow, TextField } from "@/components/ui";
import { useEnrollments } from "@/context/enrollments";
import { initials, useSession } from "@/context/session";
import { getEvent } from "@/data/events";
import { colors, radius, typography } from "@/theme";

export default function EnrollScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const e = getEvent(slug);
  const { mode, parent, children: kids } = useSession();
  const { add } = useEnrollments();

  const [childName, setChildName] = useState(kids[0]?.name ?? "");
  const [age, setAge] = useState<number | null>(kids[0]?.age ?? null);
  const [notes, setNotes] = useState("");
  const [phone, setPhone] = useState(parent?.phone ?? "");
  const [isParent, setIsParent] = useState(false);
  const [rules, setRules] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!e) return null;
  const min = e.ageMin ?? 3;
  const max = e.ageMax ?? 14;
  const ages = Array.from({ length: max - min + 1 }, (_, i) => min + i);

  if (mode !== "parent" || !parent) {
    return (
      <SubScreen title="Înscriere">
        <EventMini e={e} />
        <View style={styles.login}>
          <Text style={[typography.cardTitle, { color: colors.ink }]}>Înscrierea se face prin părinte</Text>
          <Text style={[typography.body, { color: colors.muted }]}>
            Intră în contul de părinte ca să-ți înscrii copilul. Durează un minut.
          </Text>
          <Button label="Creează cont de părinte" onPress={() => router.push("/register")} />
          <Button label="Am deja cont" variant="secondary" onPress={() => router.push("/login")} />
        </View>
      </SubScreen>
    );
  }

  const errors = {
    name: !childName.trim() ? "Completează numele copilului." : undefined,
    age: age === null ? "Alege vârsta copilului." : undefined,
    phone: phone.replace(/\D/g, "").length < 9 ? "Scrie un număr de telefon la care te găsim." : undefined,
    consent: !isParent || !rules ? "Confirmă că ești părinte sau tutore și că ai citit regulile." : undefined,
  };
  const show = (m?: string) => (submitted ? m : undefined);

  function submit() {
    setSubmitted(true);
    if (Object.values(errors).some(Boolean) || age === null || !e) return;
    add({
      eventSlug: e.slug,
      childName: childName.trim(),
      childAge: age,
      notes: notes.trim() || undefined,
      phone: phone.trim(),
    });
    router.replace({
      pathname: "/eveniment/[slug]/confirmare",
      params: { slug: e.slug, child: childName.trim(), age: String(age) },
    });
  }

  return (
    <SubScreen
      title="Înscriere"
      footer={
        <View style={{ gap: 8 }}>
          <Button label="Trimite înscrierea" onPress={submit} />
          <Text style={[typography.caption, { color: colors.muted, textAlign: "center" }]}>
            {e.seatsLeft ? `Mai sunt ${e.seatsLeft} locuri · ` : ""}confirmarea vine pe email
          </Text>
        </View>
      }
    >
      <EventMini e={e} />

      <Text style={styles.groupTitle}>DESPRE COPIL</Text>
      <TextField label="Numele copilului" value={childName} onChangeText={setChildName} error={show(errors.name)} />
      {kids.length > 1 && (
        <View style={styles.kidsRow}>
          {kids.map((k) => (
            <Pressable
              key={k.name}
              onPress={() => {
                setChildName(k.name);
                setAge(k.age);
              }}
              style={styles.kidChip}
            >
              <Text style={[typography.label, { color: colors.ink }]}>{k.name}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <View style={{ gap: 8 }}>
        <Text style={[typography.label, { color: colors.ink }]}>Vârsta</Text>
        <View style={styles.ages}>
          {ages.map((a) => {
            const on = a === age;
            return (
              <Pressable
                key={a}
                onPress={() => setAge(a)}
                accessibilityRole="radio"
                accessibilityState={{ selected: on }}
                accessibilityLabel={`${a} ani`}
                style={[
                  styles.age,
                  on ? styles.ageOn : { borderColor: show(errors.age) ? colors.pinkText : colors.border },
                ]}
              >
                <Text style={[typography.buttonSmall, { fontSize: 14, color: on ? colors.white : colors.ink }]}>
                  {a}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={[typography.caption, { color: show(errors.age) ? colors.pinkText : colors.muted }]}>
          {show(errors.age) ?? `Evenimentul e pentru ${e.age}.`}
        </Text>
      </View>

      <View style={{ gap: 8 }}>
        <Text style={[typography.label, { color: colors.ink }]}>Alergii sau nevoi speciale (opțional)</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder="Ex.: alergie la arahide"
          placeholderTextColor={colors.muted}
          multiline
          accessibilityLabel="Alergii sau nevoi speciale"
          style={[typography.body, styles.textarea]}
        />
      </View>

      <Text style={styles.groupTitle}>PĂRINTE SAU TUTORE</Text>
      <View style={styles.parent}>
        <View style={styles.avatar}>
          <Text style={[typography.buttonSmall, { fontSize: 14, color: colors.violetDark }]}>
            {initials(parent.name)}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink }]}>{parent.name}</Text>
          <Text style={[typography.caption, { color: colors.muted }]}>{parent.email} · din contul tău</Text>
        </View>
        <Pressable onPress={() => router.push("/cont/profil")} accessibilityRole="button" hitSlop={10}>
          <Text style={[typography.buttonSmall, { fontSize: 13, color: colors.pinkText }]}>Schimbă</Text>
        </Pressable>
      </View>
      <TextField
        label="Telefon pentru ziua evenimentului"
        placeholder="07xx xxx xxx"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        autoComplete="tel"
        error={show(errors.phone)}
      />

      <View style={styles.consents}>
        <CheckboxRow
          label="Sunt părintele sau tutorele copilului"
          checked={isParent}
          onChange={setIsParent}
          error={submitted && !isParent}
        />
        <CheckboxRow
          label="Am citit regulile evenimentului"
          checked={rules}
          onChange={setRules}
          error={submitted && !rules}
        />
        {show(errors.consent) ? (
          <Text style={[typography.caption, { color: colors.pinkText }]}>{errors.consent}</Text>
        ) : null}
      </View>
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  groupTitle: { ...typography.buttonSmall, fontSize: 12, lineHeight: 16, letterSpacing: 0.6, color: colors.muted },
  login: { gap: 12, padding: 16, borderRadius: 22, backgroundColor: colors.paper },
  kidsRow: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  kidChip: {
    borderRadius: 17,
    paddingHorizontal: 14,
    minHeight: 34,
    justifyContent: "center",
    backgroundColor: colors.paper,
  },
  ages: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  age: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  ageOn: { backgroundColor: colors.pink, borderColor: colors.pink },
  textarea: {
    minHeight: 84,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.paper,
    paddingHorizontal: 16,
    paddingVertical: 12,
    textAlignVertical: "top",
    color: colors.ink,
  },
  parent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 20,
    backgroundColor: colors.paper,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.violetSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  consents: { gap: 4, padding: 14, borderRadius: 18, backgroundColor: colors.paper },
});
