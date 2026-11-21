// Ecran de lucru: toate componentele de bază, interactive, ca să le testăm pe telefon.
// Nu face parte din aplicația finală.
import { router } from "expo-router";
import { Mail } from "lucide-react-native";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button, Chip, MiniPlayer, SongRow, TabBar, TabKey, TextField } from "@/components/ui";
import { colors, spacing, Tone, typography } from "@/theme";

const CATEGORIES = ["Toate", "Eldad Kids", "Închinare", "Povești biblice", "Live", "Colind"];

const SONGS: { id: string; title: string; details: string; tone: Tone }[] = [
  { id: "1", title: "Cu toată inima", details: "Eldad Kids · 2:52", tone: "pink" },
  { id: "2", title: "Sunt doar un copil", details: "Eldad Kids · 3:10", tone: "cyan" },
  { id: "3", title: "Lupta de la Gabaon", details: "Povești biblice · 4:14", tone: "yellow" },
  { id: "4", title: "Daniel în Babilon", details: "Cântec animat · 3:01", tone: "violet" },
];

export default function Components() {
  const [category, setCategory] = useState("Toate");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>("1");
  const [playing, setPlaying] = useState(true);
  const [tab, setTab] = useState<TabKey>("acasa");

  const current = SONGS.find((s) => s.id === currentId);
  const emailError = email.length > 0 && !email.includes("@") ? "Adresa de email nu pare corectă." : undefined;

  function fakeSubmit() {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  }

  return (
    <View style={styles.screen}>
      <SafeAreaView style={styles.flex} edges={["top"]}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={[typography.display, { color: colors.pink }]}>Componente</Text>
          <Text style={[typography.body, { color: colors.muted }]}>
            Totul de aici se poate apăsa. Compară cu Figma.
          </Text>

          <Text style={styles.section}>Butoane</Text>
          <Button label="Creează cont de părinte" onPress={fakeSubmit} loading={loading} />
          <Button
            label="Am deja cont"
            variant="secondary"
            icon={<Mail size={20} color={colors.ink} />}
          />
          <Button label="Dezactivat" disabled />
          <Button label="Vezi culorile și fonturile" variant="secondary" onPress={() => router.push("/design-system")} />

          <Text style={styles.section}>Câmpuri</Text>
          <TextField
            label="Adresa de email"
            placeholder="nume@exemplu.ro"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            error={emailError}
          />
          <TextField
            label="Parola"
            placeholder="Cel puțin 8 caractere"
            value={password}
            onChangeText={setPassword}
            password
          />
          <TextField label="Câmp dezactivat" value="Nu se poate modifica" disabled />

          <Text style={styles.section}>Chipuri de filtru</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            {CATEGORIES.map((c) => (
              <Chip key={c} label={c} active={c === category} onPress={() => setCategory(c)} />
            ))}
          </ScrollView>

          <Text style={styles.section}>Cântece</Text>
          <View>
            {SONGS.map((s) => (
              <SongRow
                key={s.id}
                title={s.title}
                details={s.details}
                tone={s.tone}
                playing={playing && s.id === currentId}
                onPress={() => {
                  setCurrentId(s.id);
                  setPlaying(true);
                }}
              />
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* Mini playerul și tab bar-ul stau fixe jos, ca în aplicația reală. */}
      <View style={styles.dock}>
        {current && (
          <View style={styles.miniWrap}>
            <MiniPlayer
              title={current.title}
              details={current.details}
              tone={current.tone}
              playing={playing}
              onTogglePlay={() => setPlaying((p) => !p)}
              onClose={() => {
                setCurrentId(null);
                setPlaying(false);
              }}
            />
          </View>
        )}
        <TabBar active={tab} onSelect={setTab} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  flex: { flex: 1 },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing["2xl"],
    gap: spacing.md,
  },
  section: {
    ...typography.h2,
    color: colors.ink,
    marginTop: spacing["2xl"],
  },
  chips: { gap: spacing.sm, paddingVertical: 5 },
  dock: { backgroundColor: colors.warm },
  miniWrap: { paddingHorizontal: spacing.sm, paddingBottom: spacing.sm },
});
