import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ExploreGrid } from "@/components/ExploreGrid";
import { Featured } from "@/components/Featured";
import { MusicSection } from "@/components/MusicSection";
import { StorySection } from "@/components/StorySection";
import { EventsSection } from "@/components/EventsSection";
import { ShopSection } from "@/components/ShopSection";
import { ParentsSection } from "@/components/ParentsSection";
import { Footer } from "@/components/Footer";
import { FloatingPlayer } from "@/components/FloatingPlayer";
import { HomeMotion } from "@/components/HomeMotion";
import { MobileCarouselController } from "@/components/MobileCarouselController";

export default function Home() {
  return (
    <>
      <HomeMotion />
      <MobileCarouselController />
      <Header />
      <main>
        <Hero />
        <ExploreGrid />
        <Featured />
        <MusicSection />
        <StorySection />
        <EventsSection />
        <ShopSection />
        <ParentsSection />
      </main>
      <Footer />
      <FloatingPlayer />
    </>
  );
}
