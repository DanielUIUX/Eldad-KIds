// Starea fără internet (Figma: „Offline Banner”, „Home · offline” și „Fără internet”).
// Muzica și poveștile sunt în aplicație, deci merg mai departe; le arătăm pe acestea în loc
// de „Descărcările mele” din Figma, care vor veni odată cu descărcările.
import { Image } from "expo-image";
import { router } from "expo-router";
import { Play, WifiOff } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui";
import { useKidAccess } from "@/context/kid-mode";
import { useMusicPlayer } from "@/context/music-player";
import { tracks } from "@/data/music";
import { storyOfToday } from "@/data/stories";
import { colors, typography } from "@/theme";
import { retryConnection } from "@/utils/connection";

/** Banda neagră de pe Acasă: „Ești offline”. */
export function OfflineBanner() {
  const { can } = useKidAccess();
  return (
    <View style={styles.banner} accessibilityRole="alert">
      <View style={styles.bannerIcon}>
        <WifiOff size={20} color={colors.paper} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.paper }]}>Ești offline</Text>
        <Text style={[typography.caption, { fontFamily: typography.label.fontFamily, color: colors.border }]}>
          Muzica și poveștile merg și fără internet
        </Text>
      </View>
      {can("music") && (
        <Pressable onPress={() => router.navigate("/muzica")} accessibilityRole="button" style={styles.bannerGo}>
          <Text style={[typography.buttonSmall, { fontSize: 13, color: colors.ink }]}>Muzică</Text>
        </Pressable>
      )}
    </View>
  );
}

/**
 * „Nu ai conexiune la internet”: pentru ecranele care au nevoie de internet (Video, Shop).
 * Arată ce merge și fără internet și butonul „Reîncearcă”.
 */
export function NoInternet({ what = "Video-urile și magazinul au" }: { what?: string }) {
  const music = useMusicPlayer();
  const { can } = useKidAccess();
  const [checking, setChecking] = useState(false);
  const story = storyOfToday();
  const songs = can("music") ? tracks.slice(0, 2) : [];

  async function retry() {
    setChecking(true);
    await retryConnection();
    setChecking(false);
  }

  return (
    <View style={styles.wrap}>
      <View style={styles.illustration}>
        <WifiOff size={54} color={colors.cyanDark} />
      </View>
      <View style={{ gap: 8, alignSelf: "stretch" }}>
        <Text style={styles.title}>Nu ai conexiune la internet</Text>
        <Text style={[typography.body, { color: colors.muted, textAlign: "center" }]}>
          {what} nevoie de internet. Între timp, poți asculta muzica și citi poveștile din aplicație.
        </Text>
      </View>

      {(songs.length > 0 || can("stories")) && (
        <View style={styles.list}>
          {songs.map((t, i) => (
            <OfflineRow
              key={t.id}
              cover={t.cover}
              title={t.title}
              meta={`${t.category} · ${t.duration}`}
              divider={i < songs.length - 1 || can("stories")}
              onPress={() => {
                music.playTrack(t);
                router.push("/player");
              }}
            />
          ))}
          {can("stories") && (
            <OfflineRow
              cover={story.image}
              title={story.title}
              meta={`Povestea zilei · ${story.duration}`}
              onPress={() => router.push({ pathname: "/poveste/[slug]", params: { slug: story.slug } })}
            />
          )}
        </View>
      )}

      <View style={{ gap: 12, alignSelf: "stretch" }}>
        <Button label="Reîncearcă" loading={checking} onPress={retry} />
        {can("music") && (
          <Button label="Mergi la Muzică" variant="secondary" onPress={() => router.navigate("/muzica")} />
        )}
      </View>
    </View>
  );
}

function OfflineRow({
  cover,
  title,
  meta,
  divider,
  onPress,
}: {
  cover?: number | string;
  title: string;
  meta: string;
  divider?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${meta}`}
      style={({ pressed }) => [styles.row, divider && styles.divider, pressed && { backgroundColor: colors.soft }]}
    >
      <View style={styles.cover}>{cover ? <Image transition={250} source={cover} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}</View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink }]} numberOfLines={1}>
          {title}
        </Text>
        <Text style={[typography.caption, { color: colors.muted }]} numberOfLines={1}>
          {meta}
        </Text>
      </View>
      <View style={styles.play}>
        <Play size={14} color={colors.paper} fill={colors.paper} style={{ marginLeft: 2 }} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: colors.ink,
  },
  bannerIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  bannerGo: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, backgroundColor: colors.paper },
  wrap: { alignItems: "center", gap: 18, paddingTop: 12 },
  illustration: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { ...typography.display, fontSize: 28, lineHeight: 32, color: colors.ink, textAlign: "center" },
  list: { alignSelf: "stretch", paddingHorizontal: 6, paddingVertical: 4, borderRadius: 22, backgroundColor: colors.paper },
  row: { flexDirection: "row", alignItems: "center", gap: 12, padding: 10, borderRadius: 16 },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.soft, borderRadius: 0 },
  cover: { width: 48, height: 48, borderRadius: 14, overflow: "hidden", backgroundColor: colors.cyanSoft },
  play: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.pink, alignItems: "center", justifyContent: "center" },
});
