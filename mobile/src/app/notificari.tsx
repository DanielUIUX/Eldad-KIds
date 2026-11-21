// Notificări (Figma: buildNotifications): „Citite toate”, grupate „Azi” / „Mai devreme”,
// cele necitite pe card alb cu punct roz; fiecare deschide ecranul ei.
import { router } from "expo-router";
import { CalendarDays, Play, Settings, ShoppingBag, Users } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { SubScreen } from "@/components/sub-screen";
import { AppNotification, markAllRead, markRead, notifications, readNotifications } from "@/data/notifications";
import { colors, typography } from "@/theme";

const LOOK = {
  event: { Icon: CalendarDays, bg: colors.yellowSoft, fg: colors.yellowDark },
  video: { Icon: Play, bg: colors.violetSoft, fg: colors.violetDark },
  shop: { Icon: ShoppingBag, bg: colors.pinkSoft, fg: colors.pink },
  community: { Icon: Users, bg: colors.violetSoft, fg: colors.violetDark },
};

export default function NotificationsScreen() {
  const read = readNotifications.useValue();
  const anyUnread = notifications.some((n) => !read.includes(n.id));

  const groups: { title: string; items: AppNotification[] }[] = [
    { title: "Azi", items: notifications.filter((n) => n.day === "today") },
    { title: "Mai devreme", items: notifications.filter((n) => n.day === "earlier") },
  ];

  return (
    <SubScreen
      title="Notificări"
      right={
        <Pressable
          onPress={markAllRead}
          disabled={!anyUnread}
          accessibilityRole="button"
          hitSlop={8}
          style={styles.readAll}
        >
          <Text style={[typography.buttonSmall, { fontSize: 13, color: anyUnread ? colors.pinkText : colors.muted }]}>
            Citite toate
          </Text>
        </Pressable>
      }
    >
      {groups.map((g) => (
        <View key={g.title} style={{ gap: 6 }}>
          <Text style={[typography.h2, { fontSize: 18, color: colors.ink }]}>{g.title}</Text>
          {g.items.map((n) => {
            const unread = !read.includes(n.id);
            const { Icon, bg, fg } = LOOK[n.kind];
            return (
              <Pressable
                key={n.id}
                onPress={() => {
                  markRead(n.id);
                  router.push(n.href);
                }}
                accessibilityRole="button"
                accessibilityLabel={`${unread ? "Necitită. " : ""}${n.title}. ${n.sub}. ${n.time}`}
                style={({ pressed }) => [
                  styles.item,
                  unread && styles.unread,
                  pressed && { backgroundColor: colors.soft },
                ]}
              >
                <View style={[styles.icon, { backgroundColor: bg }]}>
                  <Icon size={20} color={fg} fill={n.kind === "video" ? fg : "transparent"} />
                </View>
                <View style={{ flex: 1, gap: 3 }}>
                  <Text
                    style={[
                      unread ? typography.buttonSmall : typography.label,
                      { fontSize: 15, lineHeight: 19, color: colors.ink },
                    ]}
                  >
                    {n.title}
                  </Text>
                  <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.muted }]}>{n.sub}</Text>
                  <Text
                    style={[
                      typography.caption,
                      { fontSize: 11, fontFamily: typography.label.fontFamily, color: colors.muted },
                    ]}
                  >
                    {n.time}
                  </Text>
                </View>
                {unread && <View style={styles.dot} />}
              </Pressable>
            );
          })}
        </View>
      ))}

      <Pressable onPress={() => router.push("/cont/setari")} accessibilityRole="button" style={styles.settings}>
        <Settings size={16} color={colors.muted} />
        <Text style={[typography.buttonSmall, { fontSize: 14, color: colors.muted }]}>
          Alege ce notificări primești
        </Text>
      </Pressable>
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  readAll: { minWidth: 44, minHeight: 44, alignItems: "flex-end", justifyContent: "center" },
  item: { flexDirection: "row", gap: 12, padding: 12, borderRadius: 18 },
  unread: { backgroundColor: colors.paper },
  icon: { width: 42, height: 42, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.pink, marginTop: 6 },
  settings: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    minHeight: 44,
    marginTop: 8,
  },
});
