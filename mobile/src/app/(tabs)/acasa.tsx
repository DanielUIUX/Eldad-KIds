// Acasă (Figma „Home”, 55:7363; construit în pluginul figma-plugin de buildHome2).
// Ordinea secțiunilor e cea din specificația 5.5.
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Reveal, HomeSkeleton } from "@/components/reveal";
import { CommunitySheet } from "@/components/community-sheet";
import { CommunityBanner } from "@/components/home/community-banner";
import { ContinueListening } from "@/components/home/continue-listening";
import { ExploreGrid } from "@/components/home/explore-grid";
import { HomeHeader } from "@/components/home/home-header";
import { NewSongs } from "@/components/home/new-songs";
import { OfflineBanner } from "@/components/offline";
import { NextEvent } from "@/components/home/next-event";
import { ShopCarousel } from "@/components/home/shop-carousel";
import { StoryOfDay } from "@/components/home/story-of-day";
import { VideoCarousel } from "@/components/home/video-carousel";
import { useKidAccess } from "@/context/kid-mode";
import { useSession } from "@/context/session";
import { colors, spacing } from "@/theme";
import { useOnline } from "@/utils/connection";

export default function Home() {
  const { mode } = useSession();
  // Cine explorează fără cont nu vede bannerul comunității.
  // În modul copil se văd doar secțiunile permise de părinte; comunitatea, evenimentele
  // și shopul sunt pentru adulți.
  const { kid, can } = useKidAccess();
  // Fără internet: banda „Ești offline”, iar ce are nevoie de internet apare estompat.
  const online = useOnline();
  const dim = online ? undefined : styles.dim;
  const showBanner = !kid && mode === "parent";

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <HomeHeader />
        {!online && <OfflineBanner />}
        <Reveal id="acasa" skeleton={<HomeSkeleton />} gap={22}>
        {can("music") && <ContinueListening />}
        {showBanner && <CommunityBanner />}
        <ExploreGrid />
        {can("music") && <NewSongs />}
        {can("video") && (
          <View style={dim}>
            <VideoCarousel />
          </View>
        )}
        {can("stories") && <StoryOfDay />}
        {!kid && <NextEvent />}
        {!kid && (
          <View style={dim}>
            <ShopCarousel />
          </View>
        )}
        </Reveal>
      </ScrollView>
      {/* După conectare: invitația în comunitate (nu în modul copil). */}
      {!kid && mode === "parent" && <CommunitySheet />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  dim: { opacity: 0.45 },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing["2xl"],
    gap: 22,
  },
});
