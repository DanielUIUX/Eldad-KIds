// Bucăți comune pentru Login și Register: butoanele Google/Apple, separatorul și nota de siguranță.
import { Apple, ShieldCheck } from "lucide-react-native";
import { Alert, StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui";
import { colors, radius, spacing, typography } from "@/theme";

function comingSoon(provider: string) {
  Alert.alert(`Continuă cu ${provider}`, "Conectarea cu contul de " + provider + " vine într-un pas următor.");
}

export function SocialButtons() {
  return (
    <View style={styles.social}>
      <Button
        label="Continuă cu Google"
        variant="secondary"
        icon={<Text style={styles.g}>G</Text>}
        onPress={() => comingSoon("Google")}
      />
      <Button
        label="Continuă cu Apple"
        variant="dark"
        icon={<Apple size={20} color={colors.white} fill={colors.white} />}
        onPress={() => comingSoon("Apple")}
      />
      <View style={styles.or}>
        <View style={styles.line} />
        <Text style={[typography.caption, { color: colors.muted }]}>sau cu email</Text>
        <View style={styles.line} />
      </View>
    </View>
  );
}

export function SafetyNote({ text }: { text: string }) {
  return (
    <View style={styles.note}>
      <ShieldCheck size={20} color={colors.cyanDark} />
      <Text style={[typography.body, { color: colors.ink, flex: 1 }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  social: { gap: spacing.md },
  g: { fontSize: 18, fontWeight: "900", color: colors.ink },
  or: { flexDirection: "row", alignItems: "center", gap: spacing.md, marginVertical: spacing.xs },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  note: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.cyanSoft,
    borderRadius: radius.md,
    padding: spacing.lg,
  },
});
