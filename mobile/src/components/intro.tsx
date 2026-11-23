// Intrarea în aplicație, după ecranul de pornire al telefonului (logo pe fond crem).
//
// Sunt două variante, alese cu INTRO_STYLE de mai jos:
// - "code": animația făcută din cod, perfect clară pe orice ecran, pe jingle-ul din
//   assets/audio/intro.m4a. Mișcările sunt potrivite pe cele patru „bătăi” ale jingle-ului;
// - "video": videoclipul assets/video/intro.mp4 (generat cu Higgsfield), cu sunetul lui.
//
// Amândouă se pot sări cu o atingere, iar sunetul se oprește din Setări → „Sunet la pornire”.
// Cu „mișcare redusă” pe telefon, sau dacă videoclipul nu poate rula, rămâne doar logoul
// câteva clipe.
import { Image } from "expo-image";
import { useVideoPlayer, VideoView } from "expo-video";
import { Music, Music2, Music3, Music4, Sparkle, Star } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, useWindowDimensions } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

import { settings } from "@/data/preferences";
import { colors } from "@/theme";

/** Care intrare se folosește: animația din cod sau videoclipul. */
const INTRO_STYLE: "code" | "video" = "code";

/** Cât de lat e logoul în animație, după ce „crește”. */
const LOGO_WIDTH = 240;
/**
 * Lățimea logoului pe ecranul de pornire al telefonului (app.json, „imageWidth”). Pe Android,
 * ecranul de pornire arată imaginea printr-un cerc de 192 dp; un logo mai lat de ~170 dp ar
 * fi tăiat la margini. Animația pornește de la această mărime, ca trecerea să nu se vadă.
 */
const SPLASH_LOGO_WIDTH = 164;
const START_SCALE = SPLASH_LOGO_WIDTH / LOGO_WIDTH;
/** Fundalul videoclipului și al ecranului de pornire (crem). */
const CREAM = "#FBF3DE";

// ---------- Animația din cod ----------

/** Cât ține animația (ms) și când cad cele patru bătăi ale jingle-ului. */
const TOTAL = 3300;
const BEAT = [150, 900, 1700, 2450];
const FADE_FROM = 2950;

/** 0 înainte de `at`, apoi urcă la 1 în `dur` ms, cu o mică depășire (ca un arc). */
function pop(ms: number, at: number, dur = 420) {
  "worklet";
  const x = Math.min(1, Math.max(0, (ms - at) / dur));
  const c = 1.9;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
}

/** Un impuls scurt: 0 → 1 → 0 în `dur` ms, începând la `at`. */
function pulse(ms: number, at: number, dur = 380) {
  "worklet";
  const x = (ms - at) / dur;
  if (x <= 0 || x >= 1) return 0;
  return Math.sin(Math.PI * x) * (1 - x * 0.5);
}

/** 0 → 1 liniar între `from` și `to` (ms). */
function span(ms: number, from: number, to: number) {
  "worklet";
  return Math.min(1, Math.max(0, (ms - from) / (to - from)));
}

function CodeIntro({ onDone }: { onDone: () => void }) {
  // Timpul animației, în milisecunde. Totul se calculează din el, ca să rămână pe muzică.
  const ms = useSharedValue(0);
  const out = useSharedValue(0);
  const started = useRef(false);

  // Jingle-ul: playerul video știe să cânte și fișiere audio și nu oprește muzica altor aplicații.
  const player = useVideoPlayer(require("@/assets/audio/intro.m4a"), (p) => {
    p.loop = false;
    p.audioMixingMode = "mixWithOthers";
    p.muted = settings.get().introSound === false;
    p.play();
  });

  useEffect(() => {
    // Animația pornește odată cu sunetul (sau după cel mult 500 ms, dacă sunetul întârzie).
    const start = () => {
      if (started.current) return;
      started.current = true;
      ms.set(
        withTiming(TOTAL, { duration: TOTAL, easing: Easing.linear }, (ok) => {
          if (ok) scheduleOnRN(onDone);
        }),
      );
    };
    const sub = player.addListener("playingChange", (e) => {
      if (e.isPlaying) start();
    });
    const fallback = setTimeout(start, 500);
    return () => {
      sub.remove();
      clearTimeout(fallback);
    };
  }, [player, ms, onDone]);

  // O atingere sare peste animație (și oprește sunetul).
  const skip = () => {
    player.pause();
    out.set(withTiming(1, { duration: 180 }, (ok) => ok && scheduleOnRN(onDone)));
  };

  const screen = useAnimatedStyle(() => ({
    opacity: (1 - span(ms.get(), FADE_FROM, TOTAL)) * (1 - out.get()),
  }));

  // Logoul: crește la prima bătaie, sare ușor la fiecare, se înclină puțin la început
  // și mai crește puțin la ieșire.
  const logo = useAnimatedStyle(() => {
    const t = ms.get();
    const bounce =
      pulse(t, BEAT[0]) * 0.04 + pulse(t, BEAT[1]) * 0.07 + pulse(t, BEAT[2]) * 0.07 + pulse(t, BEAT[3]) * 0.1;
    return {
      transform: [
        // Pornește mic, cât pe ecranul de pornire, și crește la prima bătaie.
        { scale: START_SCALE + (1 - START_SCALE) * pop(t, BEAT[0], 460) + bounce + span(t, FADE_FROM, TOTAL) * 0.2 },
        { rotate: `${-4 * pulse(t, BEAT[0], 500)}deg` },
      ],
    };
  });

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.screen, screen]}>
      <Pressable style={StyleSheet.absoluteFill} onPress={skip} accessibilityLabel="Eldad Kids. Atinge ca să intri">
        {/* Bulele din colțuri: câte una la primele trei bătăi. */}
        <Blob ms={ms} at={BEAT[0]} size={340} color={colors.cyanSoft} style={{ top: -120, right: -110 }} />
        <Blob ms={ms} at={BEAT[1]} size={280} color={colors.yellowSoft} style={{ bottom: -90, left: -100 }} />
        <Blob ms={ms} at={BEAT[2]} size={190} color={colors.pinkSoft} style={{ bottom: -50, right: -40 }} />

        {/* Bătaia 1: unda turcoaz din jurul chitarei. Bătaia 4: o undă roz, mai mică. */}
        <Ring ms={ms} at={BEAT[0]} color={colors.cyan} size={LOGO_WIDTH * 0.9} x={-30} />
        <Ring ms={ms} at={BEAT[3]} color={colors.pink} size={LOGO_WIDTH * 0.7} x={20} />

        {/* Bătaia 2: steaua aurie care sclipește deasupra logoului. */}
        <Burst ms={ms} at={BEAT[1]} />

        {/* Bătaia 3: notele și steluțele urcă. */}
        <Floating ms={ms} at={BEAT[2]} x={-125} delay={0} Icon={Music} color={colors.cyan} size={30} />
        <Floating ms={ms} at={BEAT[2]} x={-70} delay={160} Icon={Star} color={colors.yellow} size={20} fill />
        <Floating ms={ms} at={BEAT[2]} x={-15} delay={70} Icon={Music2} color={colors.pink} size={32} />
        <Floating ms={ms} at={BEAT[2]} x={45} delay={230} Icon={Music3} color={colors.violet} size={26} />
        <Floating ms={ms} at={BEAT[2]} x={95} delay={120} Icon={Sparkle} color={colors.yellow} size={22} fill />
        <Floating ms={ms} at={BEAT[2]} x={135} delay={300} Icon={Music4} color={colors.pink} size={26} />
        {/* Bătaia 4: încă un rând scurt de steluțe. */}
        <Floating ms={ms} at={BEAT[3]} x={-95} delay={0} Icon={Sparkle} color={colors.cyan} size={20} fill />
        <Floating ms={ms} at={BEAT[3]} x={70} delay={60} Icon={Star} color={colors.pink} size={18} fill />

        <Animated.View style={[styles.center, logo]} pointerEvents="none">
          <Image
            source={require("@/assets/images/logo.png")}
            style={{ width: LOGO_WIDTH, height: LOGO_WIDTH / 2.17 }}
            contentFit="contain"
          />
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

/** O bulă colorată care crește din colț la momentul `at`. */
function Blob({
  ms,
  at,
  size,
  color,
  style,
}: {
  ms: SharedValue<number>;
  at: number;
  size: number;
  color: string;
  style: object;
}) {
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: pop(ms.get(), at, 520) }] }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[{ position: "absolute", width: size, height: size, borderRadius: size / 2, backgroundColor: color }, style, animated]}
    />
  );
}

/** O undă (cerc gol) care pleacă din spatele logoului și se stinge. */
function Ring({ ms, at, color, size, x }: { ms: SharedValue<number>; at: number; color: string; size: number; x: number }) {
  const { width, height } = useWindowDimensions();
  const animated = useAnimatedStyle(() => {
    const p = span(ms.get(), at, at + 700);
    return { opacity: p <= 0 ? 0 : (1 - p) * 0.55, transform: [{ scale: 0.55 + p * 0.95 }] };
  });
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: "absolute",
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: 6,
          borderColor: color,
          left: width / 2 - size / 2 + x,
          top: height / 2 - size / 2,
        },
        animated,
      ]}
    />
  );
}

/** Steaua aurie: apare, se rotește și se stinge, sus-dreapta față de logo. */
function Burst({ ms, at }: { ms: SharedValue<number>; at: number }) {
  const { width, height } = useWindowDimensions();
  const animated = useAnimatedStyle(() => {
    const p = span(ms.get(), at, at + 650);
    const s = Math.sin(Math.PI * p);
    return { opacity: s, transform: [{ scale: 0.3 + s * 1.2 }, { rotate: `${p * 120}deg` }] };
  });
  return (
    <Animated.View
      pointerEvents="none"
      style={[{ position: "absolute", left: width / 2 + 28, top: height / 2 - LOGO_WIDTH / 2.17 / 2 - 34 }, animated]}
    >
      <Sparkle size={56} color={colors.yellow} fill={colors.yellow} />
    </Animated.View>
  );
}

/** O notă sau o steluță care urcă de sub logo, apare și dispare. */
function Floating({
  ms,
  at,
  x,
  delay,
  Icon,
  color,
  size,
  fill,
}: {
  ms: SharedValue<number>;
  at: number;
  x: number;
  delay: number;
  Icon: typeof Music;
  color: string;
  size: number;
  fill?: boolean;
}) {
  const { height } = useWindowDimensions();
  const animated = useAnimatedStyle(() => {
    const p = span(ms.get(), at + delay, at + delay + 1000);
    // Încetinește pe măsură ce urcă.
    const rise = 1 - (1 - p) * (1 - p);
    const opacity = p <= 0 ? 0 : p < 0.15 ? p / 0.15 : p > 0.65 ? Math.max(0, (1 - p) / 0.35) : 1;
    return {
      opacity,
      transform: [
        { translateX: x + Math.sin(p * 6 + x) * 8 },
        { translateY: 60 - rise * 170 },
        { rotate: `${(x > 0 ? 1 : -1) * p * 20}deg` },
        { scale: 0.6 + Math.min(1, p * 4) * 0.4 },
      ],
    };
  });
  return (
    <Animated.View pointerEvents="none" style={[styles.floating, { top: height / 2 - size / 2 }, animated]}>
      <Icon size={size} color={color} fill={fill ? color : "transparent"} strokeWidth={2.6} />
    </Animated.View>
  );
}

// ---------- Videoclipul ----------

/** Videoclipul e 9:16, iar logoul ocupă 60% din lățimea lui. */
const VIDEO_RATIO = 9 / 16;
const VIDEO_LOGO = 0.6;

function VideoIntro({ onDone, onFail }: { onDone: () => void; onFail: () => void }) {
  const { width, height } = useWindowDimensions();
  const out = useSharedValue(0);
  const player = useVideoPlayer(require("@/assets/video/intro.mp4"), (p) => {
    p.loop = false;
    // Nu oprim muzica altor aplicații pentru un jingle de câteva secunde.
    p.audioMixingMode = "mixWithOthers";
    p.muted = settings.get().introSound === false;
    p.play();
  });

  useEffect(() => {
    const leave = () => out.set(withTiming(1, { duration: 320 }, (ok) => ok && scheduleOnRN(onDone)));
    const end = player.addListener("playToEnd", leave);
    const status = player.addListener("statusChange", (e) => {
      if (e.status === "error") onFail();
    });
    return () => {
      end.remove();
      status.remove();
    };
  }, [player, out, onDone, onFail]);

  // O atingere sare peste videoclip (și îi oprește sunetul).
  const skip = () => {
    player.pause();
    out.set(withTiming(1, { duration: 180 }, (ok) => ok && scheduleOnRN(onDone)));
  };

  const screen = useAnimatedStyle(() => ({ opacity: 1 - out.get() }));
  // Videoclipul umple ecranul („cover”); logoul de dedesubt are exact mărimea celui din
  // primul cadru, ca să nu se vadă nimic cât se încarcă videoclipul.
  const shown = Math.max(width, height * VIDEO_RATIO);
  const logoWidth = shown * VIDEO_LOGO;

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.screen, screen]}>
      <Pressable style={StyleSheet.absoluteFill} onPress={skip} accessibilityLabel="Eldad Kids. Atinge ca să intri">
        <Animated.View style={styles.center} pointerEvents="none">
          <Image
            source={require("@/assets/images/logo.png")}
            style={{ width: logoWidth, height: logoWidth / 2.17 }}
            contentFit="contain"
          />
        </Animated.View>
        <VideoView
          player={player}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          nativeControls={false}
          // Pe Android, „textureView” lasă videoclipul să se estompeze odată cu ecranul.
          surfaceType="textureView"
          pointerEvents="none"
        />
      </Pressable>
    </Animated.View>
  );
}

// ---------- Fără mișcare ----------

/** Doar logoul, câteva clipe, apoi o estompare scurtă („mișcare redusă” sau video care nu rulează). */
function StillIntro({ onDone }: { onDone: () => void }) {
  const out = useSharedValue(0);
  useEffect(() => {
    out.set(withDelay(500, withTiming(1, { duration: 250 }, (ok) => ok && scheduleOnRN(onDone))));
  }, [out, onDone]);
  const screen = useAnimatedStyle(() => ({ opacity: 1 - out.get() }));
  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.screen, screen]}>
      <Animated.View style={styles.center}>
        <Image
          source={require("@/assets/images/logo.png")}
          style={{ width: SPLASH_LOGO_WIDTH, height: SPLASH_LOGO_WIDTH / 2.17 }}
          contentFit="contain"
        />
      </Animated.View>
    </Animated.View>
  );
}

export function Intro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);
  if (reduce || failed) return <StillIntro onDone={onDone} />;
  if (INTRO_STYLE === "video") return <VideoIntro onDone={onDone} onFail={() => setFailed(true)} />;
  return <CodeIntro onDone={onDone} />;
}

const styles = StyleSheet.create({
  screen: { backgroundColor: CREAM, overflow: "hidden", zIndex: 100 },
  center: { ...StyleSheet.absoluteFill, alignItems: "center", justifyContent: "center" },
  floating: { position: "absolute", left: 0, right: 0, alignItems: "center" },
});
