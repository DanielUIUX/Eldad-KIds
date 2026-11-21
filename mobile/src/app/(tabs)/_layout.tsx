// Aplicația principală: cele 5 taburi, cu mini playerul și tab bar-ul fixe jos.
// Folderul are numele între paranteze, „(tabs)”, ca să nu apară în adresă:
// ecranul Acasă e „/acasa”, nu „/tabs/acasa”.
import { router } from "expo-router";
import { Tabs, type BottomTabBarProps } from "expo-router/tabs";
import { StyleSheet, View } from "react-native";

import { KidStrip } from "@/components/kid";
import { MiniPlayer, TabBar, type TabKey } from "@/components/ui";
import { useKidAccess } from "@/context/kid-mode";
import { useMusicPlayer } from "@/context/music-player";
import { formatTime } from "@/data/music";
import { colors, spacing } from "@/theme";

function AppTabBar({ state, navigateToTab }: BottomTabBarProps) {
  const music = useMusicPlayer();
  const active = state.routes[state.index].name as TabKey;
  const track = music.current;
  const { kid, hiddenTabs } = useKidAccess();

  return (
    <View style={styles.dock}>
      {/* În modul copil: timpul rămas și lacătul pentru părinte, mereu la vedere. */}
      {kid && <KidStrip />}
      {track && (
        <View style={styles.mini}>
          <MiniPlayer
            title={track.title}
            details={`${track.category} · ${formatTime(music.currentTime)} / ${formatTime(music.duration)}`}
            tone={track.tone}
            cover={track.cover}
            playing={music.playing}
            onPress={() => router.push("/player")}
            onTogglePlay={music.togglePlay}
            onClose={music.stop}
            sleepBadge={
              music.sleep
                ? music.sleep.kind === "track"
                  ? "final"
                  : `${music.sleepMinutesLeft ?? music.sleep.minutes} min`
                : undefined
            }
          />
        </View>
      )}
      <TabBar
        active={active}
        hidden={hiddenTabs}
        onSelect={(key) => {
          const route = state.routes.find((r) => r.name === key);
          if (route && key !== active) navigateToTab(route.key);
        }}
      />
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <AppTabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.warm } }}
    >
      <Tabs.Screen name="acasa" />
      <Tabs.Screen name="muzica" />
      <Tabs.Screen name="video" />
      <Tabs.Screen name="povesti" />
      <Tabs.Screen name="cont" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  dock: { backgroundColor: colors.warm },
  mini: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.sm },
});
