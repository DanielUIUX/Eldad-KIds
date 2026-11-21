// 01 Welcome (Figma 65:12150): primul ecran pentru cine nu a ales încă un mod.
import { router } from "expo-router";
import { BookOpen, Music, Play } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button, Logo } from "@/components/ui";
import { useSession } from "@/context/session";
import { colors, radius, spacing, typography } from "@/theme";

const BUBBLES = [
  { Icon: Music, bg: colors.cyanSoft, fg: colors.cyanDark, rotate: "-8deg", size: 76 },
  { Icon: BookOpen, bg: colors.yellowSoft, fg: colors.yellowDark, rotate: "0deg", size: 92 },
  { Icon: Play, bg: colors.violetSoft, fg: colors.violet, rotate: "8deg", size: 76 },
];

const STATS = [
  { label: "11 cântece", bg: colors.cyanSoft, fg: colors.cyanDark },
  { label: "6 povești", bg: colors.yellowSoft, fg: colors.yellowDark },
  { label: "4 video", bg: colors.violetSoft, fg: colors.violetDark },
];

export default function Welcome() {
  const { explore } = useSession();

  return (
    <View style={styles.screen}>
      {/* Cercurile colorate din fundal */}
      <View style={[styles.blob, { backgroundColor: colors.pinkSoft, width: 260, height: 260, top: -110, left: -90 }]} />
      <View style={[styles.blob, { backgroundColor: colors.cyanSoft, width: 280, height: 280, top: 70, right: -150 }]} />
      <View style={[styles.blob, { backgroundColor: colors.yellowSoft, width: 220, height: 220, bottom: 120, right: -80 }]} />

      <SafeAreaView style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} bounces={false}>
          <View style={styles.topRow}>
            <Pressable
              onPress={() => {
                explore();
                router.replace("/acasa");
              }}
              accessibilityRole="button"
              style={({ pressed }) => [styles.exploreLink, pressed && { backgroundColor: colors.soft }]}
            >
              <Text style={[typography.label, { color: colors.pinkText }]}>Explorează fără cont</Text>
            </Pressable>
          </View>

          <View style={styles.center}>
            <Logo width={220} />

            <View style={styles.bubbles} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
              {BUBBLES.map(({ Icon, bg, fg, rotate, size }, i) => (
                <View
                  key={i}
                  style={[
                    styles.bubble,
                    { backgroundColor: bg, width: size, height: size, transform: [{ rotate }] },
                  ]}
                >
                  <Icon size={size * 0.42} color={fg} fill={Icon === Play ? fg : "transparent"} />
                </View>
              ))}
            </View>

            <Text style={[typography.display, styles.title]}>Cântece, povești și video despre Isus</Text>
            <Text style={[typography.body, styles.subtitle]}>
              Un loc sigur pentru copii, administrat de părinți.
            </Text>

            <View style={styles.stats}>
              {STATS.map((s) => (
                <View key={s.label} style={[styles.stat, { backgroundColor: s.bg }]}>
                  <Text style={[typography.label, { color: s.fg }]}>{s.label}</Text>
                </View>
              ))}
            </View>

            <View style={styles.dots} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
              <View style={[styles.dot, styles.dotActive]} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
          </View>

          <View style={styles.actions}>
            <Button label="Creează cont de părinte" onPress={() => router.push("/register")} />
            <Button label="Am deja cont" variant="secondary" onPress={() => router.push("/login")} />
            <Text style={[typography.caption, styles.legal]}>
              Continuând, ești de acord cu Termenii și Politica de confidențialitate.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm, overflow: "hidden" },
  flex: { flex: 1 },
  blob: { position: "absolute", borderRadius: 999 },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
  },
  topRow: { alignItems: "flex-end", paddingTop: spacing.lg },
  exploreLink: {
    backgroundColor: colors.paper,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    minHeight: 44,
    justifyContent: "center",
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.md, paddingVertical: spacing.xl },
  bubbles: { flexDirection: "row", alignItems: "center", gap: spacing.md, marginVertical: spacing.sm },
  bubble: { borderRadius: radius.lg, alignItems: "center", justifyContent: "center" },
  title: { color: colors.ink, textAlign: "center" },
  subtitle: { color: colors.muted, textAlign: "center" },
  stats: { flexDirection: "row", gap: spacing.sm, flexWrap: "wrap", justifyContent: "center" },
  stat: { borderRadius: radius.sm, paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  dots: { flexDirection: "row", gap: 6, marginTop: spacing.sm },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border },
  dotActive: { width: 22, backgroundColor: colors.pink },
  actions: { gap: spacing.md },
  legal: { color: colors.muted, textAlign: "center" },
});
