// Modul carte: povestea e o carte adevărată.
//
// Închisă, se vede coperta tare (în culoarea poveștii, cu ilustrația încadrată, titlul, cotorul
// cu șanțul lui), cu umbră pe masă. Glisezi spre stânga și coperta se deschide RIGID, ca un
// carton, arătând pe interior forzațul colorat. Înăuntru, foile sunt de hârtie: se îndoaie
// moale când le dai (Skia, vezi page-curl.tsx). În jurul foilor se vede coperta din spate,
// iar pe margini, grosimea foilor rămase.
//
// Paginile vecine (anterioara, curenta, următoarea) stau mereu montate una peste alta, iar ce se
// vede se decide doar pe firul de animație: așa nu se schimbă nimic sub deget în timpul gestului
// (altfel Android anulează gestul).
import { makeImageFromView, type SkImage } from "@shopify/react-native-skia";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Hand, Star } from "lucide-react-native";
import { useCallback, useEffect, useRef, useState } from "react";
import { LayoutChangeEvent, ScrollView, StyleSheet, Text, View } from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, {
  type SharedValue,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

import { hexToRgb, PageCurl } from "@/components/story/page-curl";
import { BOOK } from "@/components/story/shared";
import type { Story } from "@/data/stories";
import { colors, tones, typography } from "@/theme";

type Props = {
  story: Story;
  /** Pagina de la care pornește (0 = coperta, cartea închisă). */
  initialPage: number;
  fontSize: number;
  onPageChange: (page: number) => void;
  /** Ultima filă a fost întoarsă: cartea s-a închis (urmează ecranul cu întrebări). */
  onClosed: () => void;
};

const TURN_MS = 460;
/** Coperta (carton greu) se deschide mai încet, ca mișcarea să se vadă clar. */
const COVER_MS = 820;
/** Hârtia foilor: albă-caldă, ca într-o carte tipărită. */
const PAPER = "#FFFBF2";
/** Cât de mult iese coperta din jurul foilor (foile sunt puțin mai mici decât coperta). */
const INSET = { top: 5, left: 4, right: 16, bottom: 14 };

// Direcția filei pe firul de animație: 1 înainte, -1 înapoi, 0 nimic,
// UNDECIDED = degetul a pornit, dar încă nu știm încotro; BLOCKED = nu se poate (prima/ultima pagină).
const UNDECIDED = 2;
const BLOCKED = 3;

export function Book({ story, initialPage, fontSize, onPageChange, onClosed }: Props) {
  const total = story.paragraphs.length + 2;
  const tone = tones[story.tone];
  const [index, setIndex] = useState(initialPage);

  const base = useSharedValue(initialPage);
  const dir = useSharedValue(0);
  const progress = useSharedValue(0);
  const tilt = useSharedValue(0.14);
  const widthSV = useSharedValue(1);
  const heightSV = useSharedValue(1);
  /** Mărimea foilor din interior (coperta e puțin mai mare, vezi INSET). */
  const [size, setSize] = useState({ w: 0, h: 0 });
  /** Mărimea întregii cărți (coperta e cât toată cartea). */
  const [board, setBoard] = useState({ w: 0, h: 0 });
  const boardWidthSV = useSharedValue(1);
  // Fotografia copertei, pentru deschiderea ei ca o filă de carton.
  const [coverSnap, setCoverSnap] = useState<{ key: string; img: SkImage } | null>(null);
  const coverRef = useRef<unknown>(null);
  const coverKey = `${board.w}x${board.h}`;

  // „Fotografiile” foilor, pentru fila îndoită (pe pagină, mărimea textului și lățime).
  const [snaps, setSnaps] = useState<Record<string, SkImage>>({});
  const snapRefs = useRef<Record<number, unknown>>({});
  const snapKey = useCallback((i: number) => `${i}-${fontSize}-${size.w}`, [fontSize, size.w]);

  // index === total înseamnă că și pagina „Sfârșit” a fost întoarsă: cartea s-a terminat.
  useEffect(() => {
    if (index >= total) onClosed();
    else onPageChange(index);
  }, [index, total, onPageChange, onClosed]);

  const onLayout = (e: LayoutChangeEvent) => {
    const { width: W, height: H } = e.nativeEvent.layout;
    const w = Math.round(W - INSET.left - INSET.right);
    const h = Math.round(H - INSET.top - INSET.bottom);
    widthSV.set(w);
    heightSV.set(h);
    boardWidthSV.set(W);
    setSize({ w, h });
    setBoard({ w: Math.round(W), h: Math.round(H) });
  };

  // Fotografia copertei (o singură dată pe mărime de carte).
  useEffect(() => {
    if (!board.w || coverSnap?.key === coverKey) return;
    let alive = true;
    const timer = setTimeout(async () => {
      try {
        const img = await makeImageFromView({ current: coverRef.current } as never);
        if (img && alive) setCoverSnap({ key: coverKey, img });
      } catch {
        // Fără fotografie, coperta se deschide prin varianta de rezervă.
      }
    }, 80);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [board.w, coverKey, coverSnap]);
  const coverImage = coverSnap?.key === coverKey ? coverSnap.img : undefined;

  // Fotografiem foile vecine (desenate în afara ecranului), ca fila îndoită să fie gata.
  // Coperta are fotografia ei separată (e mai mare decât foile).
  useEffect(() => {
    if (!size.w) return;
    let alive = true;
    const timer = setTimeout(async () => {
      for (const i of [index, index + 1, index - 1]) {
        if (i < 1) continue;
        const key = snapKey(i);
        const view = snapRefs.current[i];
        if (!view || snaps[key]) continue;
        try {
          // Skia primește referința la view (tipul ei diferă între versiunile React Native).
          const img = await makeImageFromView({ current: view } as never);
          if (img && alive) setSnaps((m) => ({ ...m, [key]: img }));
        } catch {
          // Fără fotografie, foaia se întoarce rigid (varianta de rezervă).
        }
      }
    }, 120);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [index, size.w, snaps, snapKey]);

  const commit = useCallback((next: number) => setIndex(next), []);

  const pan = usePanGesture({
    // Pornește doar la mișcare orizontală; cea verticală rămâne pentru derularea textului.
    activeOffsetX: [-10, 10],
    failOffsetY: [-16, 16],
    onActivate: (e) => {
      "worklet";
      if (dir.value !== 0) return; // o filă e încă în mișcare
      // Direcția o aflăm la prima mișcare (aici distanța trasă e încă 0).
      progress.set(0);
      tilt.set(Math.max(-0.22, Math.min(0.22, (e.y / heightSV.value - 0.5) * 0.44)));
      dir.set(UNDECIDED);
    },
    onUpdate: (e) => {
      "worklet";
      if (dir.value === UNDECIDED) {
        if (Math.abs(e.translationX) < 2) return;
        const forward = e.translationX < 0;
        if (forward) dir.set(base.value < total ? 1 : BLOCKED);
        else dir.set(base.value > 0 ? -1 : BLOCKED);
      }
      const d = dir.value;
      if (d !== 1 && d !== -1) return;
      const moved = d === 1 ? -e.translationX : e.translationX;
      const coverMoving = (base.value === 0 && d === 1) || (base.value === 1 && d === -1);
      const span = coverMoving ? boardWidthSV.value : widthSV.value;
      progress.set(Math.min(1, Math.max(0, (moved / span) * 1.1)));
    },
    onDeactivate: (e) => {
      "worklet";
      const d = dir.value;
      if (d !== 1 && d !== -1) {
        dir.set(0);
        return;
      }
      // Coperta se deschide (sau se închide) ușor: ajunge un swipe scurt.
      const cover = (base.value === 0 && d === 1) || (base.value === 1 && d === -1);
      const fling = d === 1 ? e.velocityX < -400 : e.velocityX > 400;
      const turned = progress.value > 0.25 || fling;
      progress.set(
        withTiming(
          turned ? 1 : 0,
          {
            // Coperta se mișcă atunci când pleacă de pe pagina 0 sau revine pe ea.
            duration: (cover ? COVER_MS : TURN_MS) * (turned ? 1 - progress.value : progress.value) + 160,
            easing: Easing.out(Easing.cubic),
          },
          (done) => {
            if (!done) return;
            // Totul se schimbă deodată pe firul de animație: pagina nouă e deja montată.
            if (turned) base.set(base.value + d);
            dir.set(0);
            progress.set(0);
            if (turned) scheduleOnRN(commit, base.value);
          },
        ),
      );
    },
    onFinalize: () => {
      "worklet";
      // Gest anulat înainte să pornească o filă: lăsăm cartea liniștită.
      if (dir.value === UNDECIDED || dir.value === BLOCKED) dir.set(0);
    },
  });

  // Foaia îndoită: o pânză pentru „înainte” (foaia curentă pleacă) și una pentru „înapoi”
  // (foaia anterioară revine). Nu pentru copertă: ea se rotește rigid.
  // Fiecare pânză se redesenează doar când se mișcă fila ei (cealaltă rămâne neschimbată),
  // ca glisarea să fie cât mai fluidă.
  const forwardTurn = useDerivedValue(() => (dir.value === 1 ? progress.value : 0));
  const backTurn = useDerivedValue(() => (dir.value === -1 ? 1 - progress.value : 1));
  const forwardVisible = useAnimatedStyle(() => ({ opacity: dir.value === 1 ? 1 : 0 }));
  const backVisible = useAnimatedStyle(() => ({ opacity: dir.value === -1 ? 1 : 0 }));
  // Când fila care se mișcă e coperta: e cât toată cartea, e carton (rigidă) și are forzațul pe spate.
  const forwardIsCover = index === 0;
  const backIsCover = index === 1;
  const forwardImage = forwardIsCover ? coverImage : snaps[snapKey(index)];
  const backImage = backIsCover ? coverImage : index >= 2 ? snaps[snapKey(index - 1)] : undefined;
  const lining = hexToRgb(tone.soft);
  const curlProps = (isCover: boolean) =>
    isCover
      ? { box: StyleSheet.absoluteFill, width: board.w, height: board.h, stiffness: 1, backColor: lining }
      : { box: [styles.pageAbs, pageBox], width: size.w, height: size.h, stiffness: 0, backColor: undefined };

  const renderPage = (i: number) =>
    i === 0 ? (
      <CoverPage story={story} />
    ) : i === total - 1 ? (
      <EndPage />
    ) : (
      <TextPage story={story} index={i} fontSize={fontSize} />
    );

  // Paginile montate: anterioara, curenta, următoarea. Cele cu număr mai mare stau dedesubt.
  const mounted = [index + 1, index, index - 1].filter((i) => i >= 0 && i < total);
  // Grosimea foilor rămase, văzută pe margine: mai groasă la început, mai subțire spre final.
  const leavesLeft = Math.max(2, Math.round(((total - 1 - Math.max(1, index)) / Math.max(1, total - 2)) * 6));
  const pageBox = { top: INSET.top, left: INSET.left, width: size.w, height: size.h };

  return (
    <View style={styles.flex}>
      <View style={styles.table}>
        <GestureDetector gesture={pan}>
          {/* Corpul cărții: coperta din spate (se vede în jurul foilor când e deschisă) */}
          <View style={[styles.body, { backgroundColor: tone.dark }]} onLayout={onLayout}>
            {/* Cotorul: o fâșie mai închisă în stânga */}
            <View style={styles.hinge} pointerEvents="none" />

            {/* Grosimea foilor, pe marginea din dreapta și de jos: foi suprapuse, fiecare cu o linie
                fină de umbră, iar teancul aruncă o umbră pe copertă. */}
            {size.w > 0 && (
              <>
                <LinearGradient
                  colors={["rgba(30,15,0,0.32)", "rgba(30,15,0,0)"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  pointerEvents="none"
                  style={{
                    position: "absolute",
                    top: INSET.top + 4,
                    left: INSET.left + size.w + leavesLeft * 2.2,
                    width: 7,
                    height: size.h + leavesLeft * 1.8 - 2,
                  }}
                />
                <LinearGradient
                  colors={["rgba(30,15,0,0.30)", "rgba(30,15,0,0)"]}
                  pointerEvents="none"
                  style={{
                    position: "absolute",
                    left: INSET.left + 6,
                    top: INSET.top + size.h + leavesLeft * 1.8,
                    width: size.w + leavesLeft * 2.2 - 4,
                    height: 6,
                  }}
                />
                {Array.from({ length: leavesLeft }, (_, k) => {
                  const n = leavesLeft - k; // foile de dedesubt ies mai mult
                  return (
                    <View
                      key={k}
                      pointerEvents="none"
                      style={[
                        styles.leafEdge,
                        {
                          top: INSET.top + n * 0.6,
                          left: INSET.left + 2,
                          width: size.w + n * 2.2,
                          height: size.h + n * 1.8,
                          backgroundColor: k % 2 ? "#F3ECDC" : "#E6DCC6",
                        },
                      ]}
                    />
                  );
                })}
              </>
            )}

            {mounted.map((p) => (
              <BookPage
                key={p}
                interactive={p === index}
                page={p}
                base={base}
                dir={dir}
                progress={progress}
                curled={p === 0 ? !!coverImage : !!snaps[snapKey(p)]}
                coverCurled={!!coverImage}
                // Coperta acoperă tot corpul cărții; foile stau puțin mai înăuntru.
                box={p === 0 ? StyleSheet.absoluteFill : [styles.pageAbs, pageBox]}
                backColor={p === 0 ? tone.soft : "#F4EEE2"}
                rounded={p === 0 ? 6 : 3}
              >
                {p === 0 ? renderPage(p) : <PaperFrame>{renderPage(p)}</PaperFrame>}
              </BookPage>
            ))}

            {size.w > 0 && forwardImage && (
              <Animated.View style={[curlProps(forwardIsCover).box, forwardVisible]} pointerEvents="none">
                <PageCurl
                  image={forwardImage}
                  width={curlProps(forwardIsCover).width}
                  height={curlProps(forwardIsCover).height}
                  stiffness={curlProps(forwardIsCover).stiffness}
                  backColor={curlProps(forwardIsCover).backColor}
                  turn={forwardTurn}
                  tilt={tilt}
                />
              </Animated.View>
            )}
            {size.w > 0 && backImage && (
              <Animated.View style={[curlProps(backIsCover).box, backVisible]} pointerEvents="none">
                <PageCurl
                  image={backImage}
                  width={curlProps(backIsCover).width}
                  height={curlProps(backIsCover).height}
                  stiffness={curlProps(backIsCover).stiffness}
                  backColor={curlProps(backIsCover).backColor}
                  turn={backTurn}
                  tilt={tilt}
                />
              </Animated.View>
            )}
          </View>
        </GestureDetector>
      </View>

      {/* Unde ești în carte (se răsfoiește doar cu degetul) */}
      <View style={styles.nav}>
        {index === 0 ? (
          <View style={styles.hint}>
            <Hand size={16} color={colors.yellowDark} />
            <Text style={[typography.label, { color: colors.ink }]}>Glisează spre stânga ca să deschizi cartea</Text>
          </View>
        ) : (
          <Text style={[typography.buttonSmall, { fontSize: 13, lineHeight: 17, color: colors.ink }]}>
            {index === total - 1 ? "Sfârșit" : `Pagina ${index} din ${total - 2}`}
          </Text>
        )}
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

      {/* Coperta, desenată în afara ecranului doar ca să fie fotografiată. */}
      {board.w > 0 && !coverImage && (
        <View
          style={styles.offscreen}
          pointerEvents="none"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          <View
            ref={(el) => {
              coverRef.current = el;
            }}
            collapsable={false}
            style={{ width: board.w, height: board.h, borderRadius: 6, overflow: "hidden" }}
          >
            {renderPage(0)}
          </View>
        </View>
      )}

      {/* Foile vecine, desenate în afara ecranului doar ca să fie fotografiate. */}
      {size.w > 0 && (
        <View
          style={[styles.offscreen, { width: size.w, height: size.h }]}
          pointerEvents="none"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          {[index - 1, index, index + 1]
            .filter((i) => i >= 1 && i < total && !snaps[snapKey(i)])
            .map((i) => (
              <View
                key={i}
                ref={(el) => {
                  snapRefs.current[i] = el;
                }}
                collapsable={false}
                style={[styles.paper, { width: size.w, height: size.h, borderRadius: 3 }]}
              >
                <PaperFrame>{renderPage(i)}</PaperFrame>
              </View>
            ))}
        </View>
      )}
    </View>
  );
}

/**
 * O pagină (sau coperta). Rolul ei (anterioară / curentă / următoare) se calculează pe firul de
 * animație din `base`, deci se schimbă instantaneu. Dacă nu e desenată de foaia îndoită
 * (`curled`), se rotește rigid în jurul cotorului, ca un carton: așa se deschide coperta.
 */
function BookPage({
  page,
  base,
  dir,
  progress,
  curled,
  box,
  backColor,
  rounded,
  interactive,
  coverCurled,
  children,
}: {
  page: number;
  base: SharedValue<number>;
  dir: SharedValue<number>;
  progress: SharedValue<number>;
  curled: boolean;
  box: object;
  backColor: string;
  rounded: number;
  /** Doar pagina de la vedere primește atingeri (celelalte stau ascunse dedesubt sau deasupra). */
  interactive: boolean;
  /** Coperta se deschide ca filă îndoită (Skia), care își desenează singură umbra. */
  coverCurled: boolean;
  children: React.ReactNode;
}) {
  /** Cât e de întoarsă pagina aceasta: 0 = pe loc, 1 = întoarsă complet spre stânga. */
  const turnOf = () => {
    "worklet";
    const cur = base.value;
    const d = dir.value;
    if (page === cur && d === 1) return progress.value;
    if (page === cur - 1 && d === -1) return 1 - progress.value;
    return page < cur ? 1 : 0;
  };

  const style = useAnimatedStyle(() => {
    const cur = base.value;
    const d = dir.value;
    const t = turnOf();
    const moving = (page === cur && d === 1) || (page === cur - 1 && d === -1);
    let opacity = 0;
    if (page === cur) opacity = 1;
    else if (page === cur + 1)
      opacity = d === 1 ? 1 : 0; // dedesubt, când dai pagina
    else if (page === cur - 1) opacity = d === -1 ? 1 : 0; // revine peste pagina curentă
    if (moving && curled) opacity = 0; // o desenează foaia îndoită

    if (page === 0 && !curled) {
      // Coperta: se deschide spre tine, în jurul cotorului. Privită din față, asta înseamnă că
      // se „strânge” spre cotor (lățimea = cos(unghi)) și se ridică puțin. E o mișcare 2D,
      // fluidă pe orice telefon (rotația 3D puternică se randează prost pe unele Android-uri).
      const a = (Math.PI / 2) * (moving ? t : 0);
      return {
        opacity: moving && t > 0.98 ? 0 : opacity,
        transform: [{ scaleX: Math.max(0.02, Math.cos(a)) }, { scaleY: 1 + 0.035 * Math.sin(2 * a) }],
      };
    }
    const angle = moving && !curled ? -180 * t : 0;
    return { opacity, transform: [{ perspective: 1100 }, { rotateY: `${angle}deg` }] };
  });

  // Fața se întunecă pe măsură ce se ridică; după 90° se vede spatele (forzațul sau hârtia).
  // Coperta se întunecă treptat cât se întoarce (lumina cade tot mai oblic pe ea).
  const frontShade = useAnimatedStyle(() => ({
    opacity: page === 0 ? turnOf() * 0.55 : interpolate(turnOf(), [0, 0.5], [0, 0.35], "clamp"),
  }));
  const backFace = useAnimatedStyle(() => ({ opacity: page !== 0 && turnOf() > 0.5 ? 1 : 0 }));
  // Umbra pe pagina de dedesubt cât se rotește o filă rigidă peste ea.
  const underShade = useAnimatedStyle(() => {
    const cur = base.value;
    const d = dir.value;
    const under = (d === 1 && page === cur + 1) || (d === -1 && page === cur);
    // Sub copertă: prima foaie stă în umbra cartonului cât coperta e aproape închisă.
    const coverMoving = (d === 1 && cur === 0) || (d === -1 && cur === 1);
    if (coverMoving) {
      if (coverCurled) return { opacity: 0 }; // fila de carton își desenează umbra
      return { opacity: under ? 0.4 * (d === 1 ? 1 - progress.value : progress.value) : 0 };
    }
    return { opacity: under ? Math.sin(Math.PI * progress.value) * 0.25 : 0 };
  });

  return (
    <Animated.View
      style={[box, styles.paper, { borderRadius: rounded, transformOrigin: "left center" }, style]}
      pointerEvents={interactive ? "auto" : "none"}
      collapsable={false}
    >
      {children}
      <Animated.View style={[styles.fill, { backgroundColor: colors.ink }, underShade]} pointerEvents="none" />
      <Animated.View style={[styles.fill, { backgroundColor: colors.ink }, frontShade]} pointerEvents="none" />
      <Animated.View style={[styles.fill, { backgroundColor: backColor }, backFace]} pointerEvents="none" />
    </Animated.View>
  );
}

/** Hârtia: umbra cotorului în stânga și o ușoară lumină spre marginea din dreapta. */
function PaperFrame({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.flex}>
      {children}
      <LinearGradient
        colors={["rgba(70,45,20,0.22)", "rgba(70,45,20,0.06)", "rgba(70,45,20,0)"]}
        locations={[0, 0.4, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.spine}
        pointerEvents="none"
      />
      <LinearGradient
        colors={["rgba(70,45,20,0)", "rgba(70,45,20,0.11)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.foreEdge}
        pointerEvents="none"
      />
    </View>
  );
}

/** Coperta tare a cărții, ca în referință: culoare plină, cotor, ilustrație încadrată, titlu. */
function CoverPage({ story }: { story: Story }) {
  const t = tones[story.tone];
  return (
    <View style={styles.flex}>
      <LinearGradient colors={[t.main, t.dark]} start={{ x: 0.2, y: 0 }} end={{ x: 0.8, y: 1 }} style={styles.fill} />

      <View style={styles.coverContent}>
        <Text style={styles.coverKicker}>ELDAD KIDS · POVEȘTI DIN BIBLIE</Text>
        <View style={styles.coverPlate}>
          <Image source={story.image} style={StyleSheet.absoluteFill} contentFit="cover" />
        </View>
        <View style={styles.flex} />
        <Text style={styles.coverTitle}>{story.title}</Text>
        <Text style={styles.coverRef}>{story.bibleReference}</Text>
        <View style={styles.coverTags}>
          {[story.category, story.duration, story.age].map((x) => (
            <View key={x} style={styles.coverTag}>
              <Text style={styles.coverTagText}>{x}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Cotorul și șanțul copertei (balamaua), ca la o carte cartonată */}
      <View style={styles.coverSpine} pointerEvents="none" />
      <View style={styles.creaseLight} pointerEvents="none" />
      <View style={styles.creaseDark} pointerEvents="none" />
      {/* Lumina care cade pe copertă: mai deschis sus-stânga, mai închis jos-dreapta */}
      <LinearGradient
        colors={["rgba(255,255,255,0.18)", "rgba(255,255,255,0)", "rgba(0,0,0,0.16)"]}
        locations={[0, 0.45, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.fill}
        pointerEvents="none"
      />
    </View>
  );
}

function TextPage({ story, index, fontSize }: { story: Story; index: number; fontSize: number }) {
  const text = story.paragraphs[index - 1];
  const art = (
    <View style={styles.pageArt}>
      <Image source={story.image} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition={story.imageFocus ?? "top"} />
    </View>
  );
  const body = {
    fontFamily: typography.reading.fontFamily,
    fontSize,
    lineHeight: Math.round(fontSize * 1.6),
    color: colors.ink,
    textAlign: "justify" as const,
  };

  return (
    <ScrollView contentContainerStyle={styles.pageInner} showsVerticalScrollIndicator={false}>
      {/* Titlul poveștii sus, ca pe paginile unei cărți tipărite */}
      <View style={styles.runningHead}>
        <View style={styles.rule} />
        <Text style={styles.runningText} numberOfLines={1}>
          {story.title.toUpperCase()}
        </Text>
        <View style={styles.rule} />
      </View>
      {/* Ilustrația doar pe prima pagină; restul paginilor sunt doar text, ca într-o carte. */}
      {index === 1 && art}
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
      <Text style={styles.pageNumber}>· {index} ·</Text>
    </ScrollView>
  );
}

/** Ultima pagină din carte: doar „Sfârșit”. Întrebările și butoanele vin după ce se închide cartea. */
function EndPage() {
  return (
    <View style={[styles.pageInner, styles.center, { justifyContent: "center" }]}>
      <View style={styles.flex} />
      <View style={styles.endTitle}>
        <Star size={26} color={colors.yellow} fill={colors.yellow} />
        <Text style={[typography.display, { fontSize: 44, lineHeight: 48, color: colors.ink }]}>Sfârșit</Text>
        <Star size={26} color={colors.yellow} fill={colors.yellow} />
      </View>
      <View style={styles.flex} />
      <View style={styles.hint}>
        <Hand size={16} color={colors.yellowDark} />
        <Text style={[typography.label, { color: colors.ink }]}>Glisează spre stânga ca să închizi cartea</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { alignItems: "center" },
  fill: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 },
  // Masa pe care stă cartea; cartea aruncă o umbră pe ea.
  table: { flex: 1, paddingHorizontal: 22, paddingTop: 6, paddingBottom: 10 },
  body: {
    flex: 1,
    borderRadius: 6,
    shadowColor: "#2B1D0E",
    shadowOffset: { width: 6, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 14,
  },
  hinge: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: 8,
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  // O foaie de dedesubt: linia de umbră din dreapta și de jos o desparte de foaia de deasupra.
  leafEdge: {
    position: "absolute",
    borderRadius: 3,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: "rgba(90,65,30,0.28)",
  },
  pageAbs: { position: "absolute" },
  paper: { backgroundColor: PAPER, overflow: "hidden" },
  spine: { position: "absolute", left: 0, top: 0, bottom: 0, width: 34 },
  foreEdge: { position: "absolute", right: 0, top: 0, bottom: 0, width: 24 },
  offscreen: { position: "absolute", left: -10000, top: 0 },

  // Coperta
  coverContent: { flex: 1, paddingLeft: 40, paddingRight: 24, paddingTop: 26, paddingBottom: 28, gap: 14 },
  coverKicker: {
    ...typography.buttonSmall,
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 1.6,
    color: "rgba(255,255,255,0.85)",
  },
  // Pătrat, ca ilustrația: pe copertă se vede toată imaginea.
  coverPlate: {
    aspectRatio: 1,
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.9)",
    backgroundColor: colors.paper,
  },
  coverTitle: { ...typography.display, fontSize: 36, lineHeight: 38, color: colors.white },
  coverRef: { ...typography.buttonSmall, fontSize: 14, color: "rgba(255,255,255,0.9)" },
  coverTags: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
  coverTag: { borderRadius: 10, paddingHorizontal: 9, paddingVertical: 4, backgroundColor: "rgba(255,255,255,0.2)" },
  coverTagText: { ...typography.buttonSmall, fontSize: 12, lineHeight: 16, color: colors.white },
  coverSpine: { position: "absolute", left: 0, top: 0, bottom: 0, width: 18, backgroundColor: "rgba(0,0,0,0.22)" },
  creaseLight: {
    position: "absolute",
    left: 21,
    top: 0,
    bottom: 0,
    width: 1.5,
    backgroundColor: "rgba(255,255,255,0.28)",
  },
  creaseDark: { position: "absolute", left: 23, top: 0, bottom: 0, width: 2, backgroundColor: "rgba(0,0,0,0.12)" },

  // Foile
  pageInner: { flexGrow: 1, paddingLeft: 30, paddingRight: 22, paddingVertical: 22, gap: 16 },
  runningHead: { flexDirection: "row", alignItems: "center", gap: 10 },
  rule: { flex: 1, height: 1, backgroundColor: BOOK.edge1 },
  runningText: {
    ...typography.caption,
    fontFamily: typography.label.fontFamily,
    fontSize: 10,
    letterSpacing: 1.4,
    color: colors.muted,
    maxWidth: "70%",
  },
  // Pe prima pagină ilustrația e 4:3 și se taie doar jos, ca să rămână capetele personajelor.
  pageArt: { aspectRatio: 4 / 3, borderRadius: 8, overflow: "hidden", backgroundColor: colors.violetSoft },
  dropRow: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
  dropCap: {
    width: 60,
    height: 64,
    borderRadius: 10,
    backgroundColor: colors.pinkSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  dropLetter: { ...typography.display, fontSize: 44, lineHeight: 52, color: colors.pinkText },
  pageNumber: { ...typography.h2, fontSize: 14, color: colors.muted, textAlign: "center", letterSpacing: 2 },
  endTitle: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 },
  moral: { gap: 6, borderRadius: 16, padding: 16, backgroundColor: colors.yellowSoft },
  question: { flexDirection: "row", alignItems: "center", gap: 10 },
  qNr: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.violetDark,
    alignItems: "center",
    justifyContent: "center",
  },

  // Jos
  nav: { alignItems: "center", gap: 6, paddingBottom: 4 },
  hint: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: colors.yellowSoft,
  },
  dots: { flexDirection: "row", gap: 5, alignItems: "center" },
  dot: { width: 6, height: 6, borderRadius: 3 },
  dotOn: { width: 18 },
});
