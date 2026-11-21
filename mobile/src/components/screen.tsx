// Scheletul comun al unui ecran: fundal cald, margini de 20 px și derulare.
// `PlaceholderNote` marchează ecranele care primesc designul complet la pasul 5.
import { Construction } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { TopBar } from "@/components/ui";
import { colors, radius, spacing, typography } from "@/theme";

type Props = {
  title: string;
  subtitle?: string;
  /** true = ecran deschis peste taburi, cu bara de sus și buton Înapoi. */
  withBack?: boolean;
  children?: React.ReactNode;
};

export function Screen({ title, subtitle, withBack, children }: Props) {
  return (
    <SafeAreaView style={styles.screen} edges={withBack ? ["top", "bottom"] : ["top"]}>
      {withBack && <TopBar />}
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.head}>
          <Text style={[typography.display, { color: colors.ink }]}>{title}</Text>
          {subtitle ? <Text style={[typography.body, { color: colors.muted }]}>{subtitle}</Text> : null}
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function PlaceholderNote({ text = "Designul complet al acestui ecran vine la pasul 5." }: { text?: string }) {
  return (
    <View style={styles.note}>
      <Construction size={20} color={colors.yellowDark} />
      <Text style={[typography.body, { color: colors.ink, flex: 1 }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing["2xl"], gap: spacing.md },
  head: { gap: spacing.xs, marginBottom: spacing.sm },
  note: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.yellowSoft,
    borderRadius: radius.md,
    padding: spacing.lg,
  },
});
