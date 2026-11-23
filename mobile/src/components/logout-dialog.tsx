// Dialogul „Ieși din cont?” (Figma: Cont · Ieși din cont).
import { router } from "expo-router";
import { Lock } from "lucide-react-native";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui";
import { useSession } from "@/context/session";
import { colors, typography } from "@/theme";

export function LogoutDialog({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { signOut } = useSession();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.root}>
        <Pressable style={styles.scrim} onPress={onClose} accessibilityLabel="Anulează" />
        <View style={styles.dialog} accessibilityViewIsModal>
          <View style={styles.icon}>
            <Lock size={26} color={colors.pinkText} />
          </View>
          <Text style={styles.title}>Ieși din cont?</Text>
          <Text style={[typography.body, { fontSize: 14, color: colors.muted, textAlign: "center" }]}>
            Favoritele și înscrierile rămân salvate. Poți reveni oricând cu emailul și parola.
          </Text>
          <View style={styles.actions}>
            <Pressable
              onPress={() => {
                onClose();
                signOut();
                router.replace("/welcome");
              }}
              accessibilityRole="button"
              style={({ pressed }) => [styles.danger, pressed && { opacity: 0.85 }]}
            >
              <Text style={[typography.buttonSmall, { color: colors.pinkText }]}>Ieși din cont</Text>
            </Pressable>
            <Button label="Anulează" variant="secondary" onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: "center", justifyContent: "center", padding: 30 },
  scrim: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: colors.overlay },
  dialog: {
    width: "100%",
    maxWidth: 360,
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 22,
    paddingVertical: 24,
    borderRadius: 28,
    backgroundColor: colors.paper,
  },
  icon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.pinkSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { ...typography.display, fontSize: 24, lineHeight: 28, color: colors.ink, textAlign: "center" },
  actions: { alignSelf: "stretch", gap: 10 },
  danger: {
    minHeight: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.pinkSoft,
  },
});
