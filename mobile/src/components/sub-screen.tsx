// Scheletul ecranelor din Cont: bara de sus cu Înapoi și titlu, apoi conținut derulabil.
// Opțional, o bară fixă jos (ex. „Salvează modificările”).
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { TopBar } from "@/components/ui";
import { colors, spacing } from "@/theme";

type Props = {
  title: string;
  right?: React.ReactNode;
  footer?: React.ReactNode;
  /** true = conținutul nu se derulează (ex. o stare goală centrată). */
  fixed?: boolean;
  children: React.ReactNode;
};

export function SubScreen({ title, right, footer, fixed, children }: Props) {
  return (
    <SafeAreaView style={styles.screen} edges={footer ? ["top"] : ["top", "bottom"]}>
      <TopBar title={title} right={right} />
      {fixed ? (
        <View style={[styles.content, styles.flex]}>{children}</View>
      ) : (
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      )}
      {footer ? (
        <SafeAreaView edges={["bottom"]} style={styles.footer}>
          {footer}
        </SafeAreaView>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  flex: { flex: 1 },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing["2xl"],
    gap: 18,
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: colors.paper,
    borderTopWidth: 1,
    borderTopColor: colors.soft,
  },
});
