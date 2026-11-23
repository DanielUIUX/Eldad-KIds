// Modul copil · Pentru părinți (Figma: buildKidGate): verificarea adultului înainte de ieșire.
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { exitKidMode, KidGate } from "@/components/kid";
import { useKidMode } from "@/context/kid-mode";
import { colors } from "@/theme";

export default function KidParentGate() {
  const { stop } = useKidMode();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.warm }}>
      <KidGate purpose="ieși din modul copil" onSuccess={() => exitKidMode(stop)} onCancel={() => router.back()} />
    </SafeAreaView>
  );
}
