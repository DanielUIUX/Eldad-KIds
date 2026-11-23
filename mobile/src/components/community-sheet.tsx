// „Bine ai revenit!” (Figma: „05 Home · CTA după login”): foaia care urcă peste Acasă după
// conectare, pentru părinții care nu au intrat încă în comunitatea de pe WhatsApp.
// Se închide cu „Nu acum”, cu „înapoi” sau atingând fundalul întunecat.
import { router } from "expo-router";
import { Users } from "lucide-react-native";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/ui";
import { firstName, useSession } from "@/context/session";
import { colors, radius, typography } from "@/theme";

export function CommunitySheet() {
  const { parent, communityPrompt, dismissCommunityPrompt } = useSession();
  const insets = useSafeAreaInsets();
  const name = parent?.name ? firstName(parent.name) : "";

  return (
    <Modal
      visible={communityPrompt}
      transparent
      animationType="slide"
      onRequestClose={dismissCommunityPrompt}
      statusBarTranslucent
    >
      <View style={styles.root}>
        <Pressable style={styles.scrim} onPress={dismissCommunityPrompt} accessibilityLabel="Închide" />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 16) + 8 }]}>
          <View style={styles.handle} />
          <View style={styles.icon}>
            <Users size={28} color={colors.violetDark} />
          </View>
          <Text style={styles.title}>{name ? `Bine ai revenit, ${name}!` : "Bine ai revenit!"}</Text>
          <Text style={styles.body}>
            Intră în comunitatea părinților Eldad Kids de pe WhatsApp: resurse pentru acasă, anunțuri despre
            evenimente și sprijin.
          </Text>
          <View style={styles.actions}>
            <Button
              label="Intră în comunitate"
              onPress={() => {
                dismissCommunityPrompt();
                router.push("/parinti");
              }}
            />
            <Button label="Nu acum" variant="secondary" onPress={dismissCommunityPrompt} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: "flex-end" },
  scrim: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, backgroundColor: colors.overlay },
  sheet: {
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 20,
    paddingTop: 10,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    backgroundColor: colors.paper,
  },
  handle: { width: 40, height: 5, borderRadius: 3, backgroundColor: colors.border, marginBottom: 6 },
  icon: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: colors.violetSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { ...typography.h1, fontSize: 24, lineHeight: 28, color: colors.ink, textAlign: "center" },
  body: { ...typography.body, fontSize: 14, lineHeight: 20, color: colors.muted, textAlign: "center" },
  actions: { alignSelf: "stretch", gap: 12, marginTop: 6 },
});
