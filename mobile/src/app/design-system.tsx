// Ecran de lucru: arată pe telefon culorile, fonturile, spațierile și razele
// din src/theme, ca să le comparăm cu Figma. Nu face parte din aplicația finală.
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, radius, sizes, spacing, typography } from "@/theme";

const swatches: { name: string; color: string; dark?: boolean }[] = [
  { name: "ink", color: colors.ink, dark: true },
  { name: "muted", color: colors.muted, dark: true },
  { name: "warm", color: colors.warm },
  { name: "paper", color: colors.paper },
  { name: "soft", color: colors.soft },
  { name: "border", color: colors.border },
  { name: "pink", color: colors.pink, dark: true },
  { name: "pinkText", color: colors.pinkText, dark: true },
  { name: "pinkSoft", color: colors.pinkSoft },
  { name: "cyan", color: colors.cyan },
  { name: "cyanSoft", color: colors.cyanSoft },
  { name: "cyanDark", color: colors.cyanDark, dark: true },
  { name: "yellow", color: colors.yellow },
  { name: "yellowSoft", color: colors.yellowSoft },
  { name: "yellowDark", color: colors.yellowDark, dark: true },
  { name: "violet", color: colors.violet, dark: true },
  { name: "violetSoft", color: colors.violetSoft },
  { name: "violetDark", color: colors.violetDark, dark: true },
  { name: "green", color: colors.green },
  { name: "success", color: colors.success, dark: true },
];

const textStyles: { name: keyof typeof typography; sample: string }[] = [
  { name: "display", sample: "Bine ai venit!" },
  { name: "h1", sample: "Ursulețul curajos" },
  { name: "h2", sample: "Explorează" },
  { name: "cardTitle", sample: "Cântece de dimineață" },
  { name: "reading", sample: "A fost odată un ursuleț care iubea să cânte în pădure." },
  { name: "body", sample: "Cântece vesele pentru cei mici, cu versuri ușor de învățat." },
  { name: "label", sample: "Adresa de email" },
  { name: "caption", sample: "2:52 · 3–6 ani" },
];

export default function DesignSystem() {
  // Spațiu jos pentru butoanele telefonului (înapoi, acasă), ca ultimul element să nu stea sub ele.
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 28 }]}>
        <Text style={[typography.display, { color: colors.pink }]}>Design System</Text>
        <Text style={[typography.body, { color: colors.muted }]}>Compară cu pagina „🎨 Design System” din Figma.</Text>

        {/* Culori */}
        <Text style={styles.section}>Culori</Text>
        <View style={styles.grid}>
          {swatches.map((s) => (
            <View key={s.name} style={[styles.swatch, { backgroundColor: s.color }]}>
              <Text style={[typography.label, { color: s.dark ? colors.white : colors.ink }]}>{s.name}</Text>
              <Text style={[typography.caption, { color: s.dark ? colors.white : colors.muted }]}>{s.color}</Text>
            </View>
          ))}
        </View>

        {/* Tipografie */}
        <Text style={styles.section}>Tipografie</Text>
        {textStyles.map((t) => (
          <View key={t.name} style={styles.textRow}>
            <Text style={[typography.caption, { color: colors.muted }]}>
              {t.name} · {typography[t.name].fontSize}px
            </Text>
            <Text style={[typography[t.name], { color: colors.ink }]}>{t.sample}</Text>
          </View>
        ))}

        {/* Butoane: doar aspectul, componentele adevărate vin la pasul 3 */}
        <Text style={styles.section}>Butoane (previzualizare)</Text>
        <View style={[styles.button, { backgroundColor: colors.pink }]}>
          <Text style={[typography.button, { color: colors.white }]}>Creează cont de părinte</Text>
        </View>
        <View style={[styles.button, styles.buttonSecondary]}>
          <Text style={[typography.buttonSmall, { color: colors.ink }]}>Am deja cont</Text>
        </View>

        {/* Raze */}
        <Text style={styles.section}>Raze</Text>
        <View style={styles.row}>
          {(Object.keys(radius) as (keyof typeof radius)[]).map((r) => (
            <View key={r} style={styles.radiusItem}>
              <View style={[styles.radiusBox, { borderRadius: radius[r] }]} />
              <Text style={[typography.caption, { color: colors.muted }]}>
                {r} {radius[r]}
              </Text>
            </View>
          ))}
        </View>

        {/* Spațiere */}
        <Text style={styles.section}>Spațiere</Text>
        {(Object.keys(spacing) as (keyof typeof spacing)[]).map((k) => (
          <View key={k} style={styles.spaceRow}>
            <Text style={[typography.caption, styles.spaceLabel]}>
              {k} · {spacing[k]}px
            </Text>
            <View style={[styles.spaceBar, { width: spacing[k] * 4 }]} />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.warm,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: 48,
    gap: spacing.sm,
  },
  section: {
    ...typography.h2,
    color: colors.ink,
    marginTop: spacing["2xl"],
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  swatch: {
    width: "47%",
    flexGrow: 1,
    height: 76,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    justifyContent: "flex-end",
  },
  textRow: {
    gap: spacing["2xs"],
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.soft,
  },
  button: {
    height: sizes.button,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonSecondary: {
    backgroundColor: colors.paper,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  radiusItem: {
    alignItems: "center",
    gap: spacing["2xs"],
  },
  radiusBox: {
    width: 56,
    height: 56,
    backgroundColor: colors.pinkSoft,
    borderWidth: 1.5,
    borderColor: colors.pink,
  },
  spaceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  spaceLabel: {
    width: 72,
    color: colors.muted,
  },
  spaceBar: {
    height: 12,
    borderRadius: 4,
    backgroundColor: colors.cyan,
  },
});
