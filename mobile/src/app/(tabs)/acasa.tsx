// Acasă (Figma 55:7363). Deocamdată: salut + scurtături spre celelalte ecrane.
import { router } from "expo-router";
import { CalendarDays, Mail, ShoppingBag, Users } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { MenuRow } from "@/components/menu-row";
import { PlaceholderNote, Screen } from "@/components/screen";
import { firstName, useSession } from "@/context/session";
import { colors, spacing, typography } from "@/theme";

export default function Home() {
  const { mode, parent } = useSession();
  const greeting = mode === "parent" && parent ? `Salut, ${firstName(parent.name)}!` : "Salut!";

  return (
    <Screen title={greeting} subtitle="Ce ascultăm azi?">
      <PlaceholderNote text="Pagina Acasă completă (căutare, Explorează, caruseluri) vine la pasul 5." />

      <Text style={styles.section}>Scurtături</Text>
      <View style={styles.list}>
        <MenuRow label="Shop Kids" Icon={ShoppingBag} tone="pink" onPress={() => router.push("/shop")} />
        {mode === "parent" && (
          <MenuRow label="Comunitatea părinților" Icon={Users} tone="violet" onPress={() => router.push("/parinti")} />
        )}
        <MenuRow label="Evenimente & tabere" Icon={CalendarDays} tone="yellow" onPress={() => router.push("/evenimente")} />
        <MenuRow label="Contact" Icon={Mail} tone="cyan" onPress={() => router.push("/contact")} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { ...typography.h2, color: colors.ink, marginTop: spacing.md },
  list: { gap: spacing.sm },
});
