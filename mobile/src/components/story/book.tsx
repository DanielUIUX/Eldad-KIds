// Modul carte (Figma: bookShell / buildBookPage): povestea pagină cu pagină.
// Coperta → câte o pagină pentru fiecare paragraf → „Sfârșit” cu morala și întrebările.
//
// Întoarcerea paginii e ca la o carte adevărată: când tragi cu degetul spre stânga,
// fila se ridică și se rotește în jurul cotorului (marginea din stânga), urmărind degetul.
// Se vede spatele filei (hârtie goală), iar pe pagina de dedesubt cade umbra filei.
// Dacă dai drumul înainte de o treime, fila revine; dacă tragi destul (sau repede), se întoarce.
// Spre dreapta, fila anterioară revine peste pagina curentă.
import { makeImageFromView, type SkImage } from "@shopify/react-native-skia";
import { Image } from "expo-image";
import { BookOpen, Check, ChevronLeft, ChevronRight, Hand, Star } from "lucide-react-native";
import { useCallback, useEffect, useRef, useState } from "react";
import { LayoutChangeEvent, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

import { PageCurl } from "@/components/story/page-curl";
import { BOOK } from "@/components/story/shared";
import { Button } from "@/components/ui";
import type { Story } from "@/data/stories";
import { colors, typography } from "@/theme";

type Props = {
  story: Story;
  /** Pagina de la care pornește (0 = coperta). */
  initialPage: number;
  fontSize: number;
  onPageChange: (page: number) => void;
  onFinish: () => void;
};

/** 1 = dăm pagina înainte, -1 = ne întoarcem, 0 = nicio filă în mișcare. */
type Dir = 0 | 1 | -1;

const TURN_MS = 420;

export function Book({ story, initialPage, fontSize, onPageChange, onFinish }: Props) {
  const total = story.paragraphs.length + 2;
  const [index, setIndex] = useState(initialPage);
  const [dir, setDir] = useState<Dir>(0);

  // Cât s-a întors fila: 0 = stă pe pagină, 1 = s-a întors complet (pe partea stângă).
  const progress = useSharedValue(0);
  // Copii ale stării, citite din gest (care rulează pe firul de animație).
  const gestureDir = useSharedValue<Dir>(0);
  const indexSV = useSharedValue(initialPage);
  const widthSV = useSharedValue(1);
  const heightSV = useSharedValue(1);
  // Înclinarea filei îndoite: de unde a prins-o degetul (jos = colțul de jos se ridică primul).
  const tilt = useSharedValue(0.14);
  const [size, setSize] = useState({ w: 0, h: 0 });

  // „Fotografiile” paginilor (pentru fila îndoită), pe pagină și mărimea textului.
  const [snaps, setSnaps] = useState<Record<string, SkImage>>({});
  const snapRefs = useRef<Record<number, unknown>>({});
  const snapKey = (i: number) => `${i}-${fontSize}-${size.w}`;

  useEffect(() => {
    indexSV.value = index;
    onPageChange(index);
  }, [index, indexSV, onPageChange]);

  // Mărimea paginii: cât trebuie tras ca fila să se întoarcă și cât de mare e fotografia.
  const onLayout = (e: LayoutChangeEvent) => {
    const { width: w, height: h } = e.nativeEvent.layout;
    widthSV.value = w;
    heightSV.value = h;
    setSize({ w: Math.round(w), h: Math.round(h) });
  };

  // Paginile vecine (anterioară, curentă, următoare) sunt desenate în afara ecranului și
  // fotografiate, ca la întoarcere fila îndoită să fie gata. Se refac când se schimbă textul.
  useEffect(() => {
    if (!size.w) return;
    let alive = true;
    const timer = setTimeout(async () => {
      for (const i of [index, index + 1, index - 1]) {
        const key = `${i}-${fontSize}-${size.w}`;
        const view = snapRefs.current[i];
        if (!view || snaps[key]) continue;
        try {
          // Skia primește referința la view (tipul ei diferă între versiunile React Native).
          const img = await makeImageFromView({ current: view } as never);
          if (img && alive) setSnaps((m) => ({ ...m, [key]: img }));
        } catch {
          // Fără fotografie, fila se întoarce rigid (varianta de rezervă).
        }
      }
    }, 150);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [index, fontSize, size.w, snaps]);

  /** Fila a terminat mișcarea: dacă s-a întors, schimbăm pagina; apoi o „lăsăm jos”. */
  const finish = useCallback((turned: boolean, d: Dir) => {
    if (turned) setIndex((i) => i + d);
    setDir(0);
  }, []);

  const begin = useCallback((d: Dir) => setDir(d), []);

  // Butoanele ‹ › fac aceeași mișcare, doar că animată singură.
  function turn(d: 1 | -1) {
    if (dir !== 0) return;
    if (d === 1 && index >= total - 1) return;
    if (d === -1 && index <= 0) return;
    progress.value = 0;
    tilt.value = 0.14;
    setDir(d);
    progress.value = withTiming(1, { duration: TURN_MS, easing: Easing.inOut(Easing.cubic) }, (done) => {
      if (done) scheduleOnRN(finish, true, d);
    });
  }

  const pan = usePanGesture({
    // Pornește doar la mișcare orizontală; cea verticală rămâne pentru derularea textului.
    activeOffsetX: [-12, 12],
    failOffsetY: [-14, 14],
    onActivate: (e) => {
      "worklet";
      const d: Dir = e.translationX < 0 ? (indexSV.value < total - 1 ? 1 : 0) : indexSV.value > 0 ? -1 : 0;
      gestureDir.value = d;
      progress.value = 0;
      tilt.value = Math.max(-0.22, Math.min(0.22, (e.y / heightSV.value - 0.5) * 0.44));
      if (d !== 0) scheduleOnRN(begin, d);
    },
    onUpdate: (e) => {
      "worklet";
      const d = gestureDir.value;
      if (d === 0) return;
      const moved = d === 1 ? -e.translationX : e.translationX;
      progress.value = Math.min(1, Math.max(0, (moved / widthSV.value) * 1.15));
    },
    onDeactivate: (e) => {
      "worklet";
      const d = gestureDir.value;
      if (d === 0) return;
      const fling = d === 1 ? e.velocityX < -600 : e.velocityX > 600;
      const turned = progress.value > 0.35 || fling;
      progress.value = withTiming(
        turned ? 1 : 0,
        { duration: TURN_MS * (turned ? 1 - progress.value : progress.value) + 120 },
        (done) => {
          if (done) scheduleOnRN(finish, turned, d);
        },
      );
      gestureDir.value = 0;
    },
  });

  // Fila care se mișcă: înainte = pagina curentă pleacă; înapoi = pagina anterioară revine.
  const leafIndex = dir === 1 ? index : dir === -1 ? index - 1 : -1;
  // Pagina de dedesubt: înainte = următoarea; altfel = cea curentă.
  const underIndex = dir === 1 ? index + 1 : index;

  // Unghiul filei: 0° = pe pagină, -180° = întoarsă complet spre stânga.
  const leafStyle = useAnimatedStyle(() => {
    const t = dir === 1 ? progress.value : 1 - progress.value;
    return {
      transform: [{ perspective: 1600 }, { rotateY: `${-180 * t}deg` }],
    };
  });
  // Fața filei se întunecă ușor cât se ridică (lumina cade altfel pe hârtie).
  const leafFrontShade = useAnimatedStyle(() => {
    const t = dir === 1 ? progress.value : 1 - progress.value;
    return { opacity: interpolate(t, [0, 0.5], [0, 0.28], "clamp") };
  });
  // După jumătate (90°) se vede spatele filei: hârtie goală, nu textul în oglindă.
  const leafBack = useAnimatedStyle(() => {
    const t = dir === 1 ? progress.value : 1 - progress.value;
    return { opacity: t > 0.5 ? 1 : 0 };
  });
  // Umbra pe pagina de dedesubt: cea mai puternică când fila e ridicată pe jumătate.
  const underShade = useAnimatedStyle(() => {
    const t = dir === 1 ? progress.value : 1 - progress.value;
    return { opacity: Math.sin(Math.PI * t) * 0.22 };
  });

  // Fila îndoită (Skia): cât s-a întors, indiferent de direcție (0 = pe pagină, 1 = întoarsă).
  const curlTurn = useDerivedValue(() => (dir === 1 ? progress.value : 1 - progress.value));
  const leafImage = leafIndex >= 0 ? snaps[snapKey(leafIndex)] : undefined;

  const renderPage = (i: number) =>
    i === 0 ? (
      <CoverPage story={story} />
    ) : i === total - 1 ? (
      <EndPage story={story} onAgain={() => setIndex(0)} onFinish={onFinish} />
    ) : (
      <TextPage story={story} index={i} fontSize={fontSize} />
    );

  return (
    <View style={styles.flex}>
      <GestureDetector gesture={pan}>
        <View style={styles.bookArea} onLayout={onLayout}>
          {/* Marginile paginilor de dedesubt (grosimea cărții) */}
          <View style={[styles.edge, { backgroundColor: BOOK.edge1, top: 8, left: 12, right: -4, bottom: -4 }]} />
          <View style={[styles.edge, { backgroundColor: BOOK.edge2, top: 4, left: 8, right: 0, bottom: 0 }]} />

          {/* Pagina de dedesubt */}
          <View style={styles.page}>
            <View style={styles.spine} pointerEvents="none" />
            {renderPage(underIndex)}
            <View style={styles.curl} pointerEvents="none" />
            {!leafImage && <Animated.View style={[styles.shade, underShade]} pointerEvents="none" />}
          </View>

          {/* Fila care se întoarce: îndoită ca hârtia (dacă fotografia ei e gata)… */}
          {leafImage && size.w > 0 && (
            <PageCurl image={leafImage} width={size.w} height={size.h} turn={curlTurn} tilt={tilt} />
          )}

          {/* …sau, de rezervă, rigidă, prinsă de cotor (marginea din stânga). */}
          {leafIndex >= 0 && !leafImage && (
            <Animated.View
              style={[styles.page, styles.leaf, { transformOrigin: "left center" }, leafStyle]}
              pointerEvents="none"
            >
              <View style={styles.spine} />
              {renderPage(leafIndex)}
              <Animated.View style={[styles.shade, leafFrontShade]} />
              <Animated.View style={[styles.leafBack, leafBack]} />
            </Animated.View>
          )}
        </View>
      </GestureDetector>

      {/* Paginile vecine, desenate în afara ecranului doar ca să fie fotografiate. */}
      {size.w > 0 && (
        <View
          style={[styles.offscreen, { width: size.w, height: size.h }]}
          pointerEvents="none"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          {[index - 1, index, index + 1]
            .filter((i) => i >= 0 && i < total && !snaps[snapKey(i)])
            .map((i) => (
              <View
                key={i}
                ref={(el) => {
                  snapRefs.current[i] = el;
                }}
                collapsable={false}
                style={[styles.snapPage, { width: size.w, height: size.h }]}
              >
                <View style={styles.spine} />
                {renderPage(i)}
              </View>
            ))}
        </View>
      )}

      {/* Navigarea de jos */}
      <View style={styles.nav}>
        <NavButton label="Pagina anterioară" disabled={index === 0} onPress={() => turn(-1)}>
          <ChevronLeft size={22} color={index === 0 ? colors.border : colors.ink} />
        </NavButton>
        <View style={styles.navMid}>
          <Text style={[typography.buttonSmall, { fontSize: 13, lineHeight: 17, color: colors.ink }]}>
            {index === 0 ? "Copertă" : index === total - 1 ? "Sfârșit" : `Pagina ${index} din ${total - 2}`}
          </Text>
          <View style={styles.dots}>
            {Array.from({ length: total }, (_, k) => (
              <View
                key={k}
                style={[
                  styles.dot,
                  k === index && styles.dotOn,
                  { backgroundColor: k === index ? colors.pink : k < index ? colors.pinkSoft : BOOK.dotIdle },
                ]}
              />
            ))}
          </View>
        </View>
        <NavButton label="Pagina următoare" disabled={index === total - 1} primary onPress={() => turn(1)}>
          <ChevronRight size={22} color={index === total - 1 ? colors.muted : colors.white} />
        </NavButton>
      </View>
    </View>
  );
}

function NavButton({
  label,
  disabled,
  primary,
  onPress,
  children,
}: {
  label: string;
  disabled: boolean;
  primary?: boolean;
  onPress: () => void;
  children: React.ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.navBtn,
        { backgroundColor: primary ? (disabled ? colors.soft : colors.pink) : colors.paper },
        pressed && { transform: [{ scale: 0.94 }] },
      ]}
    >
      {children}
    </Pressable>
  );
}

function CoverPage({ story }: { story: Story }) {
  return (
    <View style={[styles.pageInner, styles.center]}>
      <View style={[styles.coverArt, { backgroundColor: colors.violetSoft }]}>
        <Image source={story.image} style={StyleSheet.absoluteFill} contentFit="cover" />
      </View>
      <View style={styles.tags}>
        {[story.category, story.duration, story.age].map((t) => (
          <View key={t} style={styles.tag}>
            <Text style={styles.tagText}>{t}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.coverTitle}>{story.title}</Text>
      <Text style={[typography.buttonSmall, { fontSize: 14, color: colors.pinkText }]}>{story.bibleReference}</Text>
      <View style={styles.flex} />
      <View style={styles.hint}>
        <Hand size={18} color={colors.yellowDark} />
        <Text style={[typography.label, { color: colors.ink }]}>Glisează spre stânga ca să dai pagina</Text>
      </View>
    </View>
  );
}

function TextPage({ story, index, fontSize }: { story: Story; index: number; fontSize: number }) {
  const text = story.paragraphs[index - 1];
  const art = (
    <View style={styles.pageArt}>
      <Image source={story.image} style={StyleSheet.absoluteFill} contentFit="cover" />
    </View>
  );
  const body = {
    fontFamily: typography.reading.fontFamily,
    fontSize,
    lineHeight: Math.round(fontSize * 1.6),
    color: colors.ink,
  };

  return (
    <ScrollView contentContainerStyle={styles.pageInner} showsVerticalScrollIndicator={false}>
      {index % 2 === 1 && art}
      {index === 1 ? (
        // Prima pagină începe cu o literă mare, ca în cărțile de povești.
        <View style={styles.dropRow}>
          <View style={styles.dropCap}>
            <Text style={styles.dropLetter}>{text[0]}</Text>
          </View>
          <Text style={[body, styles.flex, { fontFamily: typography.body.fontFamily }]}>{text.slice(1)}</Text>
        </View>
      ) : (
        <Text style={body}>{text}</Text>
      )}
      <View style={styles.flex} />
      {index % 2 === 0 && art}
      <Text style={styles.pageNumber}>— {index} —</Text>
    </ScrollView>
  );
}

function EndPage({ story, onAgain, onFinish }: { story: Story; onAgain: () => void; onFinish: () => void }) {
  return (
    <ScrollView
      contentContainerStyle={[styles.pageInner, { alignItems: "stretch" }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.endTitle]}>
        <Star size={22} color={colors.yellow} fill={colors.yellow} />
        <Text style={[typography.display, { fontSize: 36, lineHeight: 40, color: colors.ink }]}>Sfârșit</Text>
        <Star size={22} color={colors.yellow} fill={colors.yellow} />
      </View>
      <View style={styles.moral}>
        <Text style={[typography.buttonSmall, { color: colors.ink }]}>Ce învățăm</Text>
        <Text style={[typography.body, { fontSize: 16, lineHeight: 24, color: colors.ink }]}>{story.moral}</Text>
      </View>
      <View style={{ gap: 10 }}>
        <Text style={[typography.buttonSmall, { color: colors.ink }]}>Hai să vorbim</Text>
        {story.discussionQuestions.map((q, k) => (
          <View key={q} style={styles.question}>
            <View style={styles.qNr}>
              <Text style={[typography.buttonSmall, { fontSize: 12, lineHeight: 15, color: colors.white }]}>
                {k + 1}
              </Text>
            </View>
            <Text style={[typography.label, { fontSize: 15, lineHeight: 21, color: colors.ink, flex: 1 }]}>{q}</Text>
          </View>
        ))}
      </View>
      <View style={styles.flex} />
      <View style={{ gap: 10 }}>
        <Button
          label="Citește din nou"
          variant="secondary"
          icon={<BookOpen size={18} color={colors.ink} />}
          onPress={onAgain}
        />
        <Button
          label="Am citit povestea"
          icon={<Check size={18} color={colors.white} strokeWidth={3} />}
          onPress={onFinish}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { alignItems: "center" },
  edge: { position: "absolute", borderRadius: 22 },
  bookArea: { flex: 1, marginHorizontal: 14, marginBottom: 8 },
  offscreen: { position: "absolute", left: -10000, top: 0 },
  snapPage: {
    position: "absolute",
    top: 0,
    left: 0,
    borderRadius: 22,
    backgroundColor: colors.paper,
    overflow: "hidden",
  },
  page: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 22,
    backgroundColor: colors.paper,
    overflow: "hidden",
  },
  leaf: { backfaceVisibility: "visible" },
  shade: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: colors.ink },
  // Spatele filei: hârtie ușor mai închisă, cu cotorul în dreapta (fila e răsturnată).
  leafBack: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "#F4EEE2" },
  spine: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 18,
    backgroundColor: "rgba(23,23,29,0.05)",
    zIndex: 1,
  },
  curl: {
    position: "absolute",
    right: -24,
    bottom: -24,
    width: 48,
    height: 48,
    transform: [{ rotate: "45deg" }],
    backgroundColor: BOOK.edge2,
  },
  pageInner: { flexGrow: 1, paddingHorizontal: 24, paddingVertical: 26, gap: 18 },
  coverArt: { width: "100%", aspectRatio: 290 / 300, maxHeight: 300, borderRadius: 22, overflow: "hidden" },
  tags: { flexDirection: "row", gap: 6, flexWrap: "wrap", justifyContent: "center" },
  tag: { borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: colors.soft },
  tagText: { ...typography.buttonSmall, fontSize: 12, lineHeight: 16, color: colors.ink },
  coverTitle: { ...typography.display, fontSize: 34, lineHeight: 36, color: colors.ink, textAlign: "center" },
  hint: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: colors.yellowSoft,
  },
  pageArt: { height: 170, borderRadius: 18, overflow: "hidden", backgroundColor: colors.violetSoft },
  dropRow: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
  dropCap: {
    width: 60,
    height: 64,
    borderRadius: 14,
    backgroundColor: colors.pinkSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  dropLetter: { ...typography.display, fontSize: 44, lineHeight: 52, color: colors.pinkText },
  pageNumber: { ...typography.h2, fontSize: 15, color: colors.muted, textAlign: "center" },
  endTitle: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 },
  moral: { gap: 6, borderRadius: 22, padding: 16, backgroundColor: colors.yellowSoft },
  question: { flexDirection: "row", alignItems: "center", gap: 10 },
  qNr: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.violetDark,
    alignItems: "center",
    justifyContent: "center",
  },
  nav: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 20, paddingTop: 6 },
  navMid: { flex: 1, alignItems: "center", gap: 6 },
  dots: { flexDirection: "row", gap: 5, alignItems: "center" },
  dot: { width: 6, height: 6, borderRadius: 3 },
  dotOn: { width: 18 },
  navBtn: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
});
