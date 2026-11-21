// Cont (Figma 65:11732): „Contul meu”, profilul, bannerul comunității, Modul copil,
// „Activitatea mea”, „Eldad Kids”, „Ajutor și setări”, Ieși din cont și versiunea.
// Fără cont: o invitație să-și facă unul, plus ce merge și fără cont.
import { router, type Href } from "expo-router";
import {
  CalendarDays,
  ChevronRight,
  Download,
  Heart,
  Info,
  LogOut,
  Mail,
  Palette,
  Pencil,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Smile,
  Users,
  Wrench,
} from "lucide-react-native";
import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LogoutDialog } from "@/components/logout-dialog";
import { SettingRow, SettingsGroup } from "@/components/settings";
import { Button } from "@/components/ui";
import { useFavorites } from "@/context/favorites";
import { initials, useSession } from "@/context/session";
import { colors, spacing, typography } from "@/theme";

const soon = (what: string) => () => Alert.alert(what, "Ecranul acesta vine într-un pas următor.");
const go = (href: Href) => () => router.push(href);

export default function Account() {
  const { mode, parent } = useSession();
  const { keys } = useFavorites();
  const [logoutOpen, setLogoutOpen] = useState(false);
  const isParent = mode === "parent" && !!parent;

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Contul meu</Text>
          <Pressable
            onPress={go("/cont/setari")}
            accessibilityRole="button"
            accessibilityLabel="Setări"
            style={({ pressed }) => [styles.iconBtn, pressed && { backgroundColor: colors.soft }]}
          >
            <Settings size={22} color={colors.ink} />
          </Pressable>
        </View>

        {isParent ? (
          <Pressable
            onPress={go("/cont/profil")}
            accessibilityRole="button"
            accessibilityLabel={`${parent.name}, ${parent.email}. Editează profilul`}
            style={({ pressed }) => [styles.profile, pressed && { backgroundColor: colors.soft }]}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials(parent.name)}</Text>
              <View style={styles.avatarEdit}>
                <Pencil size={12} color={colors.ink} />
              </View>
            </View>
            <View style={styles.flex}>
              <Text style={[typography.cardTitle, { color: colors.ink }]} numberOfLines={1}>
                {parent.name}
              </Text>
              <Text style={[typography.caption, { color: colors.muted }]} numberOfLines={1}>
                {parent.email}
              </Text>
              <View style={styles.badge}>
                <ShieldCheck size={12} color={colors.pinkText} />
                <Text
                  style={[typography.caption, { fontFamily: typography.button.fontFamily, color: colors.pinkText }]}
                >
                  Cont de părinte
                </Text>
              </View>
            </View>
            <ChevronRight size={20} color={colors.muted} />
          </Pressable>
        ) : (
          <View style={styles.guest}>
            <Text style={[typography.cardTitle, { color: colors.ink }]}>Explorezi fără cont</Text>
            <Text style={[typography.body, { color: colors.muted }]}>
              Cu un cont de părinte îți salvăm favoritele, descărcările și înscrierile la evenimente.
            </Text>
            <Button label="Creează cont de părinte" onPress={go("/register")} />
            <Button label="Am deja cont" variant="secondary" onPress={go("/login")} />
          </View>
        )}

        {/* Comunitatea părinților */}
        {isParent && (
          <Pressable
            onPress={go("/parinti")}
            accessibilityRole="button"
            accessibilityLabel="Comunitatea părinților. Comunitate WhatsApp: sfaturi, evenimente, tabere"
            style={({ pressed }) => [styles.community, pressed && { transform: [{ scale: 0.98 }] }]}
          >
            <View style={styles.communityDeco} />
            <View style={styles.communityIcon}>
              <Users size={24} color={colors.white} />
            </View>
            <View style={styles.flex}>
              <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink }]}>Comunitatea părinților</Text>
              <Text style={[typography.caption, { color: colors.muted }]}>
                Comunitate WhatsApp: sfaturi, evenimente, tabere
              </Text>
            </View>
            <View style={styles.communityGo}>
              <Text style={[typography.buttonSmall, { fontSize: 14, color: colors.violetDark }]}>Intră</Text>
            </View>
          </Pressable>
        )}

        {/* Modul copil */}
        <Pressable
          onPress={go("/cont/modul-copil")}
          accessibilityRole="button"
          style={({ pressed }) => [styles.kid, pressed && { transform: [{ scale: 0.98 }] }]}
        >
          <View style={styles.kidIcon}>
            <Smile size={24} color={colors.yellowDark} />
          </View>
          <View style={styles.flex}>
            <View style={styles.kidTitle}>
              <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink }]}>Modul copil</Text>
              <View style={styles.newBadge}>
                <Text style={[typography.caption, { fontFamily: typography.button.fontFamily, color: colors.ink }]}>
                  NOU
                </Text>
              </View>
            </View>
            <Text style={[typography.caption, { color: colors.ink }]}>
              Un spațiu sigur doar pentru copii, cu timp de ecran
            </Text>
          </View>
          <ChevronRight size={20} color={colors.yellowDark} />
        </Pressable>

        {isParent && (
          <SettingsGroup title="Activitatea mea">
            <SettingRow
              Icon={Heart}
              label="Favorite"
              bg={colors.pinkSoft}
              fg={colors.pink}
              right={keys.length ? String(keys.length) : "chev"}
              onPress={go("/cont/favorite")}
            />
            <SettingRow
              Icon={Download}
              label="Descărcările mele"
              bg={colors.cyanSoft}
              fg={colors.cyanDark}
              onPress={soon("Descărcările mele")}
            />
            <SettingRow
              Icon={CalendarDays}
              label="Înscrierile mele"
              bg={colors.yellowSoft}
              fg={colors.yellowDark}
              onPress={go("/cont/inscrieri")}
              last
            />
          </SettingsGroup>
        )}

        <SettingsGroup title="Eldad Kids">
          <SettingRow
            Icon={ShoppingBag}
            label="Shop Kids"
            bg={colors.pinkSoft}
            fg={colors.pink}
            onPress={go("/shop")}
          />
          <SettingRow
            Icon={CalendarDays}
            label="Evenimente & tabere"
            bg={colors.yellowSoft}
            fg={colors.yellowDark}
            onPress={go("/evenimente")}
            last
          />
        </SettingsGroup>

        <SettingsGroup title="Ajutor și setări">
          <SettingRow Icon={Settings} label="Setări" onPress={go("/cont/setari")} />
          <SettingRow
            Icon={ShieldCheck}
            label="Siguranță & confidențialitate"
            bg={colors.cyanSoft}
            fg={colors.cyanDark}
            onPress={go("/cont/siguranta")}
          />
          <SettingRow Icon={Info} label="Despre Eldad Kids" onPress={go("/despre")} />
          <SettingRow Icon={Mail} label="Contact" onPress={go("/contact")} last />
        </SettingsGroup>

        {isParent ? (
          <Pressable
            onPress={() => setLogoutOpen(true)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.logout, pressed && { backgroundColor: colors.pinkSoft }]}
          >
            <LogOut size={18} color={colors.pinkText} />
            <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.pinkText }]}>Ieși din cont</Text>
          </Pressable>
        ) : null}

        <Text style={styles.version}>Eldad Kids · versiunea 1.0</Text>

        {/* Ecranele de test: se văd doar cât lucrăm la aplicație (Expo Go), nu în aplicația instalată. */}
        {__DEV__ && (
          <SettingsGroup title="Pentru dezvoltare">
            <SettingRow Icon={Wrench} label="Componente" onPress={go("/components")} />
            <SettingRow Icon={Palette} label="Design System" onPress={go("/design-system")} last />
          </SettingsGroup>
        )}
      </ScrollView>

      <LogoutDialog visible={logoutOpen} onClose={() => setLogoutOpen(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing["2xl"], gap: 14 },
  flex: { flex: 1, gap: 2 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  title: { ...typography.display, fontSize: 34, lineHeight: 42, color: colors.ink },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.paper,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  profile: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderRadius: 24,
    backgroundColor: colors.paper,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.cyanSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { ...typography.display, fontSize: 26, lineHeight: 32, color: colors.cyanDark },
  avatarEdit: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.paper,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    alignSelf: "flex-start",
    marginTop: 4,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: colors.pinkSoft,
  },
  guest: { gap: 12, padding: 16, borderRadius: 24, backgroundColor: colors.paper },
  community: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: colors.violetSoft,
  },
  communityDeco: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    top: -60,
    right: -40,
    backgroundColor: colors.violet,
    opacity: 0.15,
  },
  communityIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: colors.violetDark,
    alignItems: "center",
    justifyContent: "center",
  },
  communityGo: { borderRadius: 17, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: colors.paper },
  kid: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 22,
    backgroundColor: colors.yellowSoft,
  },
  kidIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  kidTitle: { flexDirection: "row", alignItems: "center", gap: 8 },
  newBadge: { borderRadius: 8, paddingHorizontal: 6, paddingVertical: 1, backgroundColor: colors.yellow },
  logout: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 24,
    marginTop: 4,
  },
  version: { ...typography.caption, color: colors.muted, textAlign: "center" },
});
