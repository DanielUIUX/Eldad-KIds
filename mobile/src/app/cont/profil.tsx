// Profil (Figma: buildProfile): poza, nume, email, telefon (opțional), „Copiii mei”
// (doar nume și vârstă, pentru înscrieri; fără cont de copil), „Schimbă parola”
// și butonul fix „Salvează modificările”.
import { router } from "expo-router";
import { Camera, Plus, X } from "lucide-react-native";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

import { SubScreen } from "@/components/sub-screen";
import { Button, TextField } from "@/components/ui";
import { Child, initials, useSession } from "@/context/session";
import { colors, typography } from "@/theme";

export default function ProfileScreen() {
  const session = useSession();
  const parent = session.parent;
  const [name, setName] = useState(parent?.name ?? "");
  const [email, setEmail] = useState(parent?.email ?? "");
  const [phone, setPhone] = useState(parent?.phone ?? "");
  const [kids, setKids] = useState<Child[]>(session.children);
  const [adding, setAdding] = useState(false);
  const [kidName, setKidName] = useState("");
  const [kidAge, setKidAge] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const nameError = submitted && !name.trim() ? "Completează numele." : undefined;
  const emailError = submitted && !/^\S+@\S+\.\S+$/.test(email.trim()) ? "Adresa de email nu pare corectă." : undefined;

  function addKid() {
    const age = parseInt(kidAge, 10);
    if (!kidName.trim() || !(age >= 1 && age <= 17)) {
      Alert.alert("Copilul meu", "Completează numele și o vârstă între 1 și 17 ani.");
      return;
    }
    setKids((k) => [...k, { name: kidName.trim(), age }]);
    setKidName("");
    setKidAge("");
    setAdding(false);
  }

  function save() {
    setSubmitted(true);
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) return;
    session.updateParent({ name: name.trim(), email: email.trim(), phone: phone.trim() || undefined });
    session.setChildren(kids);
    router.back();
  }

  return (
    <SubScreen title="Profil" footer={<Button label="Salvează modificările" onPress={save} />}>
      <View style={styles.avatarBlock}>
        <Pressable
          onPress={() => Alert.alert("Poza de profil", "Alegerea unei poze vine într-un pas următor.")}
          accessibilityRole="button"
          accessibilityLabel="Schimbă poza"
          style={styles.avatar}
        >
          <Text style={styles.avatarText}>{initials(name || "?")}</Text>
          <View style={styles.camera}>
            <Camera size={16} color={colors.ink} />
          </View>
        </Pressable>
        <Text style={[typography.buttonSmall, { fontSize: 14, color: colors.pinkText }]}>Schimbă poza</Text>
      </View>

      <TextField label="Nume" value={name} onChangeText={setName} autoComplete="name" error={nameError} />
      <TextField
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        error={emailError}
      />
      <TextField
        label="Telefon (opțional)"
        placeholder="07xx xxx xxx"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        autoComplete="tel"
      />

      <View style={{ gap: 6 }}>
        <Text style={[typography.h2, { color: colors.ink }]}>Copiii mei</Text>
        <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.muted }]}>
          Îi completăm automat la înscrierea la evenimente. Nu creăm conturi pentru copii.
        </Text>
      </View>

      {kids.map((k, i) => (
        <View key={`${k.name}-${i}`} style={styles.kid}>
          <View style={styles.kidAvatar}>
            <Text style={[typography.h2, { fontSize: 20, color: colors.yellowDark }]}>{k.name[0]?.toUpperCase()}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink }]}>{k.name}</Text>
            <Text style={[typography.caption, { color: colors.muted }]}>{k.age} ani</Text>
          </View>
          <Pressable
            onPress={() => setKids((list) => list.filter((_, j) => j !== i))}
            accessibilityRole="button"
            accessibilityLabel={`Scoate ${k.name}`}
            hitSlop={10}
            style={styles.remove}
          >
            <X size={18} color={colors.muted} />
          </Pressable>
        </View>
      ))}

      {adding ? (
        <View style={styles.addForm}>
          <TextField label="Numele copilului" value={kidName} onChangeText={setKidName} autoFocus />
          <TextField label="Vârsta" value={kidAge} onChangeText={setKidAge} keyboardType="number-pad" maxLength={2} />
          <View style={styles.addActions}>
            <View style={{ flex: 1 }}>
              <Button label="Anulează" variant="secondary" onPress={() => setAdding(false)} />
            </View>
            <View style={{ flex: 1 }}>
              <Button label="Adaugă" onPress={addKid} />
            </View>
          </View>
        </View>
      ) : (
        <Pressable onPress={() => setAdding(true)} accessibilityRole="button" style={styles.addKid}>
          <Plus size={18} color={colors.pinkText} />
          <Text style={[typography.buttonSmall, { fontSize: 14, color: colors.pinkText }]}>Adaugă un copil</Text>
        </Pressable>
      )}

      <Pressable
        onPress={() => Alert.alert("Schimbă parola", "Schimbarea parolei vine odată cu conturile reale.")}
        accessibilityRole="button"
        style={styles.password}
      >
        <Text style={[typography.buttonSmall, { fontSize: 14, color: colors.ink }]}>Schimbă parola</Text>
      </Pressable>
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  avatarBlock: { alignItems: "center", gap: 8 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.cyanSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { ...typography.display, fontSize: 34, lineHeight: 40, color: colors.cyanDark },
  camera: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.paper,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  kid: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 18,
    backgroundColor: colors.paper,
  },
  kidAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.yellowSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  remove: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  addKid: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 18,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: colors.border,
  },
  addForm: { gap: 12, padding: 14, borderRadius: 18, backgroundColor: colors.paper },
  addActions: { flexDirection: "row", gap: 10 },
  password: { minHeight: 44, alignItems: "center", justifyContent: "center" },
});
