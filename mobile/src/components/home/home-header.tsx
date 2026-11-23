// Partea de sus a ecranului Acasă: logo, clopoțel, avatar, salut și căutare (Figma: hHeader, hSearch).
import { router } from "expo-router";
import { Bell, Search, User } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Logo } from "@/components/ui";
import { useKidAccess } from "@/context/kid-mode";
import { useUnreadCount } from "@/data/notifications";
import { firstName, initials, useSession } from "@/context/session";
import { colors, sizes, spacing, typography } from "@/theme";

function greetingFor(hour: number) {
  if (hour < 12) return "Bună dimineața,";
  if (hour < 18) return "Bună ziua,";
  return "Bună seara,";
}

export function HomeHeader() {
  const { mode, parent } = useSession();
  const isParent = mode === "parent" && !!parent;
  const unread = useUnreadCount();
  const { kid } = useKidAccess();

  return (
    <View style={styles.wrap}>
      <View style={styles.top}>
        <Logo width={104} />
        {/* Notificările și contul sunt pentru părinte: în modul copil nu apar. */}
        {!kid && (
          <View style={styles.actions}>
            <Pressable
              onPress={() => router.push("/notificari")}
              accessibilityRole="button"
              accessibilityLabel={
                unread
                  ? `Notificări, ${unread} ${unread === 1 ? "nouă" : "noi"}`
                  : "Notificări"
              }
              style={({ pressed }) => [
                styles.iconBtn,
                pressed && { backgroundColor: colors.soft },
              ]}
            >
              <Bell size={22} color={colors.ink} />
              {unread > 0 && <View style={styles.dot} />}
            </Pressable>
            <Pressable
              onPress={() => router.navigate("/cont")}
              accessibilityRole="button"
              accessibilityLabel="Contul meu"
              style={styles.avatar}
            >
              {isParent ? (
                <Text style={styles.avatarText}>{initials(parent.name)}</Text>
              ) : (
                <User size={22} color={colors.violetDark} />
              )}
            </Pressable>
          </View>
        )}
      </View>

      {/* Cine explorează fără cont nu vede salutul personalizat (specificația 5.5). */}
      {isParent ? (
        <View>
          <Text style={[typography.body, styles.hello]}>
            {greetingFor(new Date().getHours())}
          </Text>
          <Text style={styles.name}>{firstName(parent.name)} 👋</Text>
        </View>
      ) : (
        <Text style={styles.name}>Salut! 👋</Text>
      )}

      <Pressable
        onPress={() => router.push("/cautare")}
        accessibilityRole="search"
        accessibilityLabel="Caută cântece, povești, video"
        style={styles.search}
      >
        <Search size={20} color={colors.muted} />
        <Text style={[typography.body, { color: colors.muted }]}>
          Caută cântece, povești, video…
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  // 22 = spațiul dintre blocurile ecranului (Figma: body(s, 22)).
  wrap: { gap: 22 },
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  actions: { flexDirection: "row", alignItems: "center", gap: 10 },
  iconBtn: {
    width: sizes.touchMin,
    height: sizes.touchMin,
    borderRadius: 22,
    backgroundColor: colors.paper,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    position: "absolute",
    // Figma: punct de 10 la x 28, y 8, cu contur alb de 2 în afară → 14 cu tot cu contur.
    // Pozițiile pornesc din interiorul conturului de 1,5 al butonului.
    top: 4.5,
    right: 2.5,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.pink,
    borderWidth: 2,
    borderColor: colors.paper,
  },
  avatar: {
    width: sizes.touchMin,
    height: sizes.touchMin,
    borderRadius: 22,
    backgroundColor: colors.violetSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    ...typography.buttonSmall,
    fontSize: 15,
    color: colors.violetDark,
  },
  hello: { fontFamily: typography.label.fontFamily, color: colors.muted },
  name: {
    ...typography.display,
    fontSize: 32,
    lineHeight: 36,
    color: colors.ink,
  },
  search: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: spacing.lg,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.paper,
  },
});
