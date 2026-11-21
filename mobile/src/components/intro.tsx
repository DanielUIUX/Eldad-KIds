// Intrarea în aplicație, după ecranul de pornire al telefonului (logo pe fond crem).
//
// Varianta principală e un videoclip scurt (assets/video/intro.mp4): logoul prinde viață,
// chitara strălucește, notele zboară, cu un jingle. Se poate sări cu o atingere, iar sunetul
// se oprește din Setări → „Sunet la pornire”.
//
// Rezerva (LogoIntro) e aceeași idee făcută din cod, fără sunet. O folosim când videoclipul
// nu poate rula sau când telefonul cere „mișcare redusă”.
import { Image } from "expo-image";
import { Music, Music2, Sparkle, Star } from "lucide-react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, useWindowDimensions } from "react-native";
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

import { settings } from "@/data/preferences";
import { colors } from "@/theme";

/** Aceeași lățime ca imaginea ecranului de pornire din app.json („imageWidth”). */
const LOGO_WIDTH = 240;
const FADE_AT = 1450;
const FADE_MS = 380;

/** Fundalul videoclipului (crem), ca marginile și așteptarea să nu se vadă. */
const VIDEO_BG = "#FBF3DE";
/** Videoclipul e 9:16, iar logoul ocupă 60% din lățimea lui. */
const VIDEO_RATIO = 9 / 16;
const VIDEO_LOGO = 0.6;

export function Intro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);
  if (reduce || failed) return <LogoIntro onDone={onDone} />;
  return <VideoIntro onDone={onDone} onFail={() => setFailed(true)} />;
}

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
    <Animated.View style={[StyleSheet.absoluteFill, styles.screen, { backgroundColor: VIDEO_BG }, screen]}>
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

function LogoIntro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const blobs = useSharedValue(0);
  const logo = useSharedValue(1);
  const tilt = useSharedValue(0);
  const notes = useSharedValue(0);
  const out = useSharedValue(0);

  useEffect(() => {
    const finish = () => {
      "worklet";
      scheduleOnRN(onDone);
    };
    if (reduce) {
      out.set(withDelay(300, withTiming(1, { duration: 250 }, (ok) => ok && finish())));
      return;
    }
    blobs.set(withSpring(1, { damping: 12, stiffness: 120 }));
    logo.set(
      withDelay(
        120,
        withSequence(
          withTiming(1.12, { duration: 260, easing: Easing.out(Easing.quad) }),
          withSpring(1, { damping: 7, stiffness: 160 }),
        ),
      ),
    );
    tilt.set(
      withDelay(
        120,
        withSequence(withTiming(-4, { duration: 200 }), withSpring(0, { damping: 6, stiffness: 140 })),
      ),
    );
    notes.set(withDelay(250, withTiming(1, { duration: 1300, easing: Easing.out(Easing.cubic) })));
    out.set(
      withDelay(
        FADE_AT,
        withTiming(1, { duration: FADE_MS, easing: Easing.in(Easing.quad), reduceMotion: ReduceMotion.Never }, (ok) =>
          ok ? finish() : undefined,
        ),
      ),
    );
  }, [reduce, blobs, logo, tilt, notes, out, onDone]);

  // O atingere sare peste animație.
  const skip = () => out.set(withTiming(1, { duration: 180 }, (ok) => ok && scheduleOnRN(onDone)));

  const screen = useAnimatedStyle(() => ({ opacity: 1 - out.get() }));
  const logoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logo.get() + out.get() * 0.25 }, { rotate: `${tilt.get()}deg` }],
  }));

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.screen, screen]}>
      <Pressable style={StyleSheet.absoluteFill} onPress={skip} accessibilityLabel="Eldad Kids. Atinge ca să intri">
        <Blob progress={blobs} size={340} color={colors.cyanSoft} style={{ top: -120, right: -110 }} />
        <Blob progress={blobs} size={280} color={colors.yellowSoft} style={{ bottom: -90, left: -100 }} delay={0.15} />
        <Blob progress={blobs} size={190} color={colors.pinkSoft} style={{ bottom: -50, right: -40 }} delay={0.3} />

        <Floating progress={notes} x={-120} start={0} Icon={Music} color={colors.cyan} size={30} />
        <Floating progress={notes} x={-40} start={0.12} Icon={Star} color={colors.yellow} size={22} fill />
        <Floating progress={notes} x={50} start={0.06} Icon={Music2} color={colors.pink} size={32} />
        <Floating progress={notes} x={125} start={0.18} Icon={Sparkle} color={colors.violet} size={22} fill />
        <Floating progress={notes} x={5} start={0.28} Icon={Star} color={colors.pink} size={16} fill />

        <Animated.View style={[styles.center, logoStyle]} pointerEvents="none">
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

/** O bulă colorată care crește din colț. `delay` = cât întârzie (0–1 din animație). */
function Blob({
  progress,
  size,
  color,
  style,
  delay = 0,
}: {
  progress: SharedValue<number>;
  size: number;
  color: string;
  style: object;
  delay?: number;
}) {
  const animated = useAnimatedStyle(() => {
    const p = Math.max(0, (progress.get() - delay) / (1 - delay));
    return { transform: [{ scale: p }] };
  });
  return (
    <Animated.View
      pointerEvents="none"
      style={[{ position: "absolute", width: size, height: size, borderRadius: size / 2, backgroundColor: color }, style, animated]}
    />
  );
}

/** O notă sau o steluță care urcă de sub logo, apare și dispare. */
function Floating({
  progress,
  x,
  start,
  Icon,
  color,
  size,
  fill,
}: {
  progress: SharedValue<number>;
  x: number;
  start: number;
  Icon: typeof Music;
  color: string;
  size: number;
  fill?: boolean;
}) {
  const { height } = useWindowDimensions();
  const animated = useAnimatedStyle(() => {
    const p = Math.min(1, Math.max(0, (progress.get() - start) / (1 - start)));
    // Apare repede, urcă, apoi se stinge spre final.
    const opacity = p < 0.2 ? p / 0.2 : p > 0.7 ? Math.max(0, (1 - p) / 0.3) : 1;
    return {
      opacity,
      transform: [{ translateX: x }, { translateY: 70 - p * 150 }, { rotate: `${(x > 0 ? 1 : -1) * p * 18}deg` }],
    };
  });
  return (
    <Animated.View pointerEvents="none" style={[styles.floating, { top: height / 2 - size / 2 }, animated]}>
      <Icon size={size} color={color} fill={fill ? color : "transparent"} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.warm, overflow: "hidden", zIndex: 100 },
  center: { ...StyleSheet.absoluteFill, alignItems: "center", justifyContent: "center" },
  floating: { position: "absolute", left: 0, right: 0, alignItems: "center" },
});
