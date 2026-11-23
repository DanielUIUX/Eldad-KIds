// Intrarea pe ecrane: prima dată când deschizi un ecran, vezi o clipă scheletul paginii
// (forme gri care pulsează), apoi conținutul apare lin. La următoarele vizite conținutul
// e deja „încărcat” și apare direct, ca să nu aștepte copilul de fiecare dată.
import { useEffect, useState } from "react";
import { View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

import { Skeleton } from "@/components/ui";
import { colors } from "@/theme";

/** Cât stă scheletul pe ecran la prima vizită. */
const SKELETON_MS = 350;

/** Ecranele deja deschise în această sesiune a aplicației. */
const seen = new Set<string>();

export function Reveal({
  id,
  skeleton,
  gap,
  children,
}: {
  /** Numele ecranului, ca să știm dacă a mai fost deschis. */
  id: string;
  skeleton: React.ReactNode;
  /** Spațiul dintre secțiuni (același ca în ecran). */
  gap: number;
  children: React.ReactNode;
}) {
  const [ready, setReady] = useState(() => seen.has(id));

  useEffect(() => {
    if (ready) return;
    const t = setTimeout(() => {
      seen.add(id);
      setReady(true);
    }, SKELETON_MS);
    return () => clearTimeout(t);
  }, [id, ready]);

  if (!ready) {
    return (
      <Animated.View exiting={FadeOut.duration(100)} style={{ gap }} accessibilityLabel="Se încarcă">
        {skeleton}
      </Animated.View>
    );
  }
  return (
    <Animated.View entering={FadeIn.duration(200)} style={{ gap }}>
      {children}
    </Animated.View>
  );
}

// ---------- Piese de schelet ----------

function Chips() {
  return (
    <View style={{ flexDirection: "row", gap: 8, overflow: "hidden", paddingVertical: 5 }}>
      {[64, 92, 84, 110, 70].map((w, i) => (
        <Skeleton key={i} width={w} height={36} radius={18} />
      ))}
    </View>
  );
}

function SectionTitle({ link }: { link?: boolean }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
      <Skeleton width={150} height={22} radius={9} />
      {link && <Skeleton width={56} height={14} radius={7} />}
    </View>
  );
}

function Row() {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 10, borderRadius: 20, backgroundColor: colors.paper }}>
      <Skeleton width={52} height={52} radius={14} />
      <View style={{ flex: 1, gap: 8 }}>
        <Skeleton width="70%" height={15} radius={7} />
        <Skeleton width="45%" height={12} radius={6} />
      </View>
      <Skeleton width={36} height={36} radius={18} />
    </View>
  );
}

function Thumb({ ratio = 16 / 9, radius = 18 }: { ratio?: number; radius?: number }) {
  return (
    <View style={{ aspectRatio: ratio }}>
      <Skeleton height="100%" radius={radius} />
    </View>
  );
}

// ---------- Scheletele ecranelor ----------

/** Acasă (Figma: „Home · se încarcă”): grila Explorează și secțiunile de dedesubt. */
export function HomeSkeleton() {
  return (
    <>
      <View style={{ gap: 12 }}>
        <SectionTitle />
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} width="48%" height={124} radius={22} style={{ flexGrow: 1 }} />
          ))}
        </View>
      </View>
      <View style={{ gap: 12 }}>
        <SectionTitle link />
        <View style={{ flexDirection: "row", gap: 12, overflow: "hidden" }}>
          {[0, 1, 2].map((i) => (
            <View key={i} style={{ width: 148, gap: 8 }}>
              <Skeleton height={148} radius={20} />
              <Skeleton width="80%" height={14} radius={7} />
              <Skeleton width="50%" height={12} radius={6} />
            </View>
          ))}
        </View>
      </View>
      <View style={{ gap: 12 }}>
        <SectionTitle link />
        <View style={{ flexDirection: "row", gap: 12, overflow: "hidden" }}>
          {[0, 1].map((i) => (
            <View key={i} style={{ width: 240, gap: 8 }}>
              <Thumb />
              <Skeleton width="75%" height={14} radius={7} />
            </View>
          ))}
        </View>
      </View>
    </>
  );
}

/** Muzică: filtrele, cele două butoane și lista de cântece. */
export function MusicSkeleton() {
  return (
    <>
      <Chips />
      <View style={{ flexDirection: "row", gap: 10 }}>
        <Skeleton height={46} radius={23} style={{ flex: 1 }} />
        <Skeleton height={46} radius={23} style={{ flex: 1 }} />
      </View>
      <SectionTitle />
      <View style={{ gap: 10 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Row key={i} />
        ))}
      </View>
    </>
  );
}

/** Video: filtrele, videoclipul nou, mare, și o secțiune în două coloane. */
export function VideoSkeleton() {
  return (
    <>
      <Chips />
      <View style={{ borderRadius: 28, overflow: "hidden", backgroundColor: colors.paper }}>
        <Thumb radius={0} />
        <View style={{ padding: 18, gap: 10 }}>
          <Skeleton width={110} height={22} radius={11} />
          <Skeleton width="80%" height={26} radius={9} />
          <Skeleton width="95%" height={14} radius={7} />
        </View>
      </View>
      <SectionTitle />
      <View style={{ flexDirection: "row", gap: 12, overflow: "hidden" }}>
        {[0, 1].map((i) => (
          <View key={i} style={{ width: 250, gap: 8 }}>
            <Thumb radius={16} />
            <Skeleton width="85%" height={14} radius={7} />
            <Skeleton width="50%" height={12} radius={6} />
          </View>
        ))}
      </View>
    </>
  );
}

/** Povești: filtrele, povestea zilei și grila de povești. */
export function StoriesSkeleton() {
  return (
    <>
      <Chips />
      <Skeleton width={140} height={22} radius={9} />
      <View style={{ gap: 12, padding: 16, borderRadius: 28, backgroundColor: colors.paper }}>
        <Skeleton height={160} radius={22} />
        <Skeleton width="55%" height={12} radius={6} />
        <Skeleton width="75%" height={28} radius={10} />
        <Skeleton width="95%" height={14} radius={7} />
        <View style={{ flexDirection: "row", gap: 10 }}>
          <Skeleton height={46} radius={23} style={{ flex: 1 }} />
          <Skeleton height={46} radius={23} style={{ flex: 1 }} />
        </View>
      </View>
      <SectionTitle />
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        {[0, 1].map((i) => (
          <View key={i} style={{ width: "48.3%", gap: 8 }}>
            <Thumb ratio={3 / 4} radius={20} />
            <Skeleton width="80%" height={14} radius={7} />
          </View>
        ))}
      </View>
    </>
  );
}
