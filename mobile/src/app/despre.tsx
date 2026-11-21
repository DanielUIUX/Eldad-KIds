// Despre (Figma: buildAbout2): logo și motto, misiunea, cele trei principii,
// cardul „Familia rămâne în centru”, ce găsești în aplicație și „Scrie-ne”.
import { router, type Href } from "expo-router";
import { BookOpen, Music, Play, ShieldCheck, Users } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { Button, Logo, TopBar } from "@/components/ui";
import { colors, spacing, tones, typography } from "@/theme";

const PILLARS = [
  {
    title: "Credință pe înțelesul copiilor",
    text: "Povești biblice, muzică și video prezentate într-un limbaj simplu, potrivit vârstei.",
    tone: "yellow" as const,
    Icon: BookOpen,
  },
  {
    title: "Experiență pentru familie",
    text: "Părintele înțelege rapid ce urmează să vadă sau să asculte copilul.",
    tone: "cyan" as const,
    Icon: Users,
  },
  {
    title: "Siguranță înainte de complexitate",
    text: "Fără conturi publice, chat sau mecanici sociale pentru copii. Acțiunile importante rămân în zona adultului.",
    tone: "violet" as const,
    Icon: ShieldCheck,
  },
];

const WORLDS: { label: string; sub: string; tone: keyof typeof tones; Icon: typeof Music; href: Href }[] = [
  { label: "Muzică", sub: "11 cântece", tone: "cyan", Icon: Music, href: "/muzica" },
  { label: "Povești", sub: "6 povești", tone: "yellow", Icon: BookOpen, href: "/povesti" },
  { label: "Video", sub: "4 videoclipuri", tone: "violet", Icon: Play, href: "/video" },
  { label: "Comunitate", sub: "pentru părinți", tone: "pink", Icon: Users, href: "/parinti" },
];

export default function AboutScreen() {
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <TopBar title="Despre" />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 28 }]}>
        <View style={styles.hero}>
          <Logo width={200} />
          <View style={styles.tagline}>
            <Text style={[typography.buttonSmall, { fontSize: 13, color: colors.pinkText }]}>
              Credință · Bucurie · Aventură
            </Text>
          </View>
          <Text style={styles.mission}>
            Conținut creștin pentru copii și familie, într-o experiență digitală simplă și clară.
          </Text>
        </View>

        {PILLARS.map(({ title, text, tone, Icon }) => (
          <View key={title} style={[styles.pillar, { backgroundColor: tones[tone].soft }]}>
            <View style={styles.pillarIcon}>
              <Icon size={22} color={tones[tone].dark} />
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={[typography.h1, { fontSize: 18, lineHeight: 21, color: colors.ink }]}>{title}</Text>
              <Text style={[typography.body, { fontSize: 13, lineHeight: 19, color: colors.ink }]}>{text}</Text>
            </View>
          </View>
        ))}

        <View style={styles.family}>
          <View style={styles.familyDeco} />
          <Text
            style={[
              typography.buttonSmall,
              { fontSize: 11, lineHeight: 14, color: colors.pinkSoft, letterSpacing: 0.6 },
            ]}
          >
            FAMILIA RĂMÂNE ÎN CENTRU
          </Text>
          <Text style={[typography.display, { fontSize: 24, lineHeight: 27, color: colors.white }]}>
            Copilul explorează. Părintele păstrează controlul.
          </Text>
        </View>

        <Text style={[typography.h2, { color: colors.ink }]}>Ce găsești în aplicație</Text>
        <View style={styles.worlds}>
          {WORLDS.map(({ label, sub, tone, Icon, href }) => (
            <Pressable
              key={label}
              onPress={() => (href === "/parinti" ? router.push(href) : router.navigate(href))}
              accessibilityRole="button"
              accessibilityLabel={`${label}, ${sub}`}
              style={({ pressed }) => [
                styles.world,
                { backgroundColor: tones[tone].soft },
                pressed && { transform: [{ scale: 0.97 }] },
              ]}
            >
              <View style={styles.worldIcon}>
                <Icon size={18} color={tones[tone].dark} fill={Icon === Play ? tones[tone].dark : "transparent"} />
              </View>
              <Text style={[typography.h1, { fontSize: 18, lineHeight: 21, color: colors.ink }]}>{label}</Text>
              <Text style={[typography.caption, { fontFamily: typography.label.fontFamily, color: colors.muted }]}>
                {sub}
              </Text>
            </Pressable>
          ))}
        </View>

        <Button label="Scrie-ne" variant="secondary" onPress={() => router.push("/contact")} />
        <Text style={[typography.caption, { color: colors.muted, textAlign: "center" }]}>
          Eldad Kids · versiunea 1.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, gap: 16 },
  hero: {
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderRadius: 28,
    backgroundColor: colors.paper,
  },
  tagline: { borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: colors.pinkSoft },
  mission: { ...typography.h2, fontSize: 21, lineHeight: 25, color: colors.ink, textAlign: "center" },
  pillar: { flexDirection: "row", gap: 14, padding: 16, borderRadius: 22 },
  pillarIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  family: { gap: 8, padding: 22, borderRadius: 26, overflow: "hidden", backgroundColor: colors.ink },
  familyDeco: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    top: -60,
    right: -40,
    backgroundColor: colors.pink,
    opacity: 0.25,
  },
  worlds: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 10, marginTop: -4 },
  world: { width: "48.5%", gap: 6, padding: 14, borderRadius: 20 },
  worldIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
});
