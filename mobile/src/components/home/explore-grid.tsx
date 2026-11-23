// Grila „Explorează” 2×2 (Figma: hExplore): Muzică, Povești, Video, Shop Kids.
import { router, type Href } from "expo-router";
import { BookOpen, LucideIcon, Music, Play, ShoppingBag } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { SectionHeader } from "@/components/home/section-header";
import { type KidSection, useKidAccess } from "@/context/kid-mode";
import { useVideos } from "@/data/videos";
import { colors, spacing, Tone, tones, typography } from "@/theme";

const TILES: { name: string; sub: string; tone: Tone; Icon: LucideIcon; href: Href }[] = [
  { name: "Muzică", sub: "11 cântece", tone: "cyan", Icon: Music, href: "/muzica" },
  { name: "Povești", sub: "6 povești din Biblie", tone: "yellow", Icon: BookOpen, href: "/povesti" },
  { name: "Video", sub: "4 videoclipuri", tone: "violet", Icon: Play, href: "/video" },
  { name: "Shop Kids", sub: "Cărți pentru copii", tone: "pink", Icon: ShoppingBag, href: "/shop" },
];

const SECTION: Partial<Record<string, KidSection>> = { "/muzica": "music", "/povesti": "stories", "/video": "video" };

export function ExploreGrid() {
  // În modul copil: fără Shop și fără secțiunile oprite de părinte.
  const { kid, can } = useKidAccess();
  const videoCount = useVideos().length;
  const tiles = TILES.filter(({ href }) => {
    const section = SECTION[href as string];
    return section ? can(section) : !kid;
  });

  return (
    <View style={styles.wrap}>
      <SectionHeader title="Explorează" />
      <View style={styles.grid}>
        {tiles.map(({ name, sub, tone, Icon, href }) => {
          const t = tones[tone];
          // Figma (TONE): iconița e roz aprins pe dala roz și nuanța închisă pe celelalte.
          const iconColor = tone === "pink" ? t.main : t.dark;
          return (
            <Pressable
              key={name}
              onPress={() => (href === "/shop" ? router.push(href) : router.navigate(href))}
              accessibilityRole="button"
              accessibilityLabel={`${name}, ${sub}`}
              style={({ pressed }) => [styles.tile, { backgroundColor: t.soft }, pressed && styles.pressed]}
            >
              <View style={[styles.deco, { backgroundColor: t.main }]} />
              <View style={styles.icon}>
                <Icon size={20} color={iconColor} fill={Icon === Play ? iconColor : "transparent"} />
              </View>
              <View style={styles.flex} />
              <Text style={styles.name}>{name}</Text>
              <Text style={styles.sub}>{href === "/video" ? `${videoCount} videoclipuri` : sub}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.md },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  tile: {
    width: "48%",
    flexGrow: 1,
    minHeight: 124,
    borderRadius: 22,
    padding: 14,
    gap: 2,
    overflow: "hidden",
  },
  pressed: { transform: [{ scale: 0.97 }] },
  deco: { position: "absolute", width: 96, height: 96, borderRadius: 48, top: -30, right: -27, opacity: 0.22 },
  icon: { width: 40, height: 40, borderRadius: 13, backgroundColor: colors.paper, alignItems: "center", justifyContent: "center" },
  flex: { flex: 1, minHeight: 12 },
  name: { ...typography.h1, fontSize: 20, lineHeight: 22, color: colors.ink },
  sub: { ...typography.caption, fontFamily: typography.label.fontFamily, color: colors.muted },
});
