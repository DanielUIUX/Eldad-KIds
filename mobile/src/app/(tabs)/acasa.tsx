// Acasă (Figma „Home”, 55:7363; construit în pluginul figma-plugin de buildHome2).
// Ordinea secțiunilor e cea din specificația 5.5.
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { CommunityBanner } from "@/components/home/community-banner";
import { ContinueListening } from "@/components/home/continue-listening";
import { ExploreGrid } from "@/components/home/explore-grid";
import { HomeHeader } from "@/components/home/home-header";
import { NewSongs } from "@/components/home/new-songs";
import { NextEvent } from "@/components/home/next-event";
import { PlaylistsRow } from "@/components/home/playlists-row";
import { ShopCarousel } from "@/components/home/shop-carousel";
import { StoryOfDay } from "@/components/home/story-of-day";
import { VideoCarousel } from "@/components/home/video-carousel";
import { useSession } from "@/context/session";
import { colors, spacing } from "@/theme";

export default function Home() {
  const { mode, communityBannerClosed, closeCommunityBanner } = useSession();
  // Cine explorează fără cont nu vede bannerul comunității.
  const showBanner = mode === "parent" && !communityBannerClosed;

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <HomeHeader />
        <ContinueListening />
        {showBanner && <CommunityBanner onClose={closeCommunityBanner} />}
        <ExploreGrid />
        <PlaylistsRow />
        <NewSongs />
        <VideoCarousel />
        <StoryOfDay />
        <NextEvent />
        <ShopCarousel />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing["2xl"],
    gap: 22,
  },
});
