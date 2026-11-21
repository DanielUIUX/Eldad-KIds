// Aplicația principală: cele 5 taburi, cu mini playerul și tab bar-ul fixe jos.
// Folderul are numele între paranteze, „(tabs)”, ca să nu apară în adresă:
// ecranul Acasă e „/acasa”, nu „/tabs/acasa”.
import { router } from "expo-router";
import { Tabs, type BottomTabBarProps } from "expo-router/tabs";
import { StyleSheet, View } from "react-native";

import { MiniPlayer, TabBar, type TabKey } from "@/components/ui";
import { useMusicPlayer } from "@/context/music-player";
import { formatTime } from "@/data/music";
import { colors, spacing } from "@/theme";

function AppTabBar({ state, navigateToTab }: BottomTabBarProps) {
  const music = useMusicPlayer();
  const active = state.routes[state.index].name as TabKey;
  const track = music.current;

  return (
    <View style={styles.dock}>
      {track && (
        <View style={styles.mini}>
          <MiniPlayer
            title={track.title}
            details={`${track.category} · ${formatTime(music.currentTime)} / ${formatTime(music.duration)}`}
            tone={track.tone}
            cover={track.cover}
            playing={music.playing}
            onPress={() => router.navigate("/muzica")}
            onTogglePlay={music.togglePlay}
            onClose={music.stop}
          />
        </View>
      )}
      <TabBar
        active={active}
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
