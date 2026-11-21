// Cont (Figma 65:11732). Fără cont: invitație la login. Cu cont: profil + meniuri.
import { router } from "expo-router";
import { CalendarDays, Heart, Info, LogOut, Mail, Palette, ShieldCheck, ShoppingBag, Users, Wrench } from "lucide-react-native";
import { Alert, StyleSheet, Text, View } from "react-native";

import { MenuRow } from "@/components/menu-row";
import { Screen } from "@/components/screen";
import { Button } from "@/components/ui";
import { useSession } from "@/context/session";
import { colors, radius, spacing, typography } from "@/theme";

const soon = (what: string) => () => Alert.alert(what, "Ecranul acesta vine la pasul 5.");

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

export default function Account() {
  const { mode, parent, signOut } = useSession();

  function confirmSignOut() {
    Alert.alert("Ieși din cont?", "Favoritele și descărcările rămân salvate în cont.", [
      { text: "Rămân", style: "cancel" },
      {
        text: "Ieși din cont",
        style: "destructive",
        onPress: () => {
          signOut();
          router.replace("/welcome");
        },
      },
    ]);
  }

  return (
    <Screen title="Cont">
      {mode === "parent" && parent ? (
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Text style={[typography.h2, { color: colors.pinkText }]}>{initials(parent.name)}</Text>
          </View>
          <View style={styles.flex}>
            <Text style={[typography.cardTitle, { color: colors.ink }]} numberOfLines={1}>
              {parent.name}
            </Text>
            <Text style={[typography.caption, { color: colors.muted }]} numberOfLines={1}>
              {parent.email}
            </Text>
            <View style={styles.badge}>
              <Text style={[typography.caption, { color: colors.pinkText }]}>Cont de părinte</Text>
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.guest}>
          <Text style={[typography.cardTitle, { color: colors.ink }]}>Explorezi fără cont</Text>
          <Text style={[typography.body, { color: colors.muted }]}>
            Cu un cont de părinte îți salvăm favoritele, descărcările și înscrierile la evenimente.
          </Text>
          <Button label="Creează cont de părinte" onPress={() => router.push("/register")} />
          <Button label="Am deja cont" variant="secondary" onPress={() => router.push("/login")} />
        </View>
      )}

      <View style={styles.list}>
        {mode === "parent" && <MenuRow label="Favorite" Icon={Heart} tone="pink" onPress={soon("Favorite")} />}
        {mode === "parent" && (
          <MenuRow label="Înscrierile mele" Icon={CalendarDays} tone="yellow" onPress={soon("Înscrierile mele")} />
        )}
        <MenuRow label="Shop Kids" Icon={ShoppingBag} tone="pink" onPress={() => router.push("/shop")} />
        <MenuRow label="Evenimente & tabere" Icon={CalendarDays} tone="yellow" onPress={() => router.push("/evenimente")} />
        {mode === "parent" && (
          <MenuRow label="Comunitatea părinților" Icon={Users} tone="violet" onPress={() => router.push("/parinti")} />
        )}
      </View>

      <View style={styles.list}>
        <MenuRow label="Despre Eldad Kids" Icon={Info} tone="cyan" onPress={soon("Despre Eldad Kids")} />
        <MenuRow label="Contact" Icon={Mail} tone="cyan" onPress={() => router.push("/contact")} />
        <MenuRow label="Siguranță & confidențialitate" Icon={ShieldCheck} tone="violet" onPress={soon("Siguranță & confidențialitate")} />
        {mode === "parent" && <MenuRow label="Ieși din cont" Icon={LogOut} tone="pink" danger onPress={confirmSignOut} />}
        {mode !== "parent" && (
          <MenuRow
            label="Înapoi la ecranul de început"
            Icon={LogOut}
            tone="pink"
            danger
            onPress={() => {
              signOut();
              router.replace("/welcome");
            }}
          />
        )}
      </View>

      {/* Doar cât lucrăm la aplicație: ecranele de test de la pașii 2 și 3. */}
      <Text style={styles.devTitle}>Pentru dezvoltare</Text>
      <View style={styles.list}>
        <MenuRow label="Componente" Icon={Wrench} tone="cyan" onPress={() => router.push("/components")} />
        <MenuRow label="Design System" Icon={Palette} tone="cyan" onPress={() => router.push("/design-system")} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, gap: 2 },
  profile: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.lg,
    backgroundColor: colors.paper,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.pinkSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: colors.pinkSoft,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    marginTop: spacing.xs,
  },
  guest: {
    gap: spacing.md,
    backgroundColor: colors.paper,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  list: { gap: spacing.sm, marginTop: spacing.md },
  devTitle: { ...typography.label, color: colors.muted, marginTop: spacing["2xl"] },
});
