// Player (Figma 59:9634): playerul mare, pe tot ecranul. Se deschide din mini player,
// din cardul „Continuă să asculți” și din ecranul Muzică; se închide cu săgeata în jos.
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  ChevronDown,
  Download,
  Ellipsis,
  Heart,
  List,
  Music,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Share2,
  Shuffle,
  SkipBack,
  SkipForward,
  Square,
  Timer,
} from "lucide-react-native";
import { useEffect, useState } from "react";
import { Alert, Pressable, Share, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ProgressSlider } from "@/components/progress-slider";
import { QueueSheet } from "@/components/queue-sheet";
import { Sheet, SheetAction } from "@/components/sheet";
import { SleepSheet, sleepLabel } from "@/components/sleep-sheet";
import { useKidAccess } from "@/context/kid-mode";
import { useMusicPlayer } from "@/context/music-player";
import { useFavorite } from "@/context/favorites";
import { colors, tones, typography } from "@/theme";

const soon = (what: string) => () => Alert.alert(what, "Funcția aceasta vine într-un pas următor.");

export default function PlayerScreen() {
  const music = useMusicPlayer();
  const track = music.current;
  const [favorite, toggleFavorite] = useFavorite("song", music.current?.id);
  const [queueOpen, setQueueOpen] = useState(false);
  const [sleepOpen, setSleepOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const { kid } = useKidAccess();

  // Dacă playerul a fost oprit (X din mini player), ecranul nu mai are ce arăta.
  useEffect(() => {
    if (!track && router.canGoBack()) router.back();
  }, [track]);

  if (!track) return null;
  const t = tones[track.tone];
  const close = () => (router.canGoBack() ? router.back() : router.replace("/muzica"));
  const share = () =>
    Share.share({ message: `Ascultă „${track.title}” de la Eldad Kids: https://www.youtube.com/@EldadKids` });
  /** Din „Mai multe”: închide foaia, apoi face acțiunea (după ce foaia a coborât). */
  const fromMore = (action: () => void) => () => {
    setMoreOpen(false);
    setTimeout(action, 280);
  };

  return (
    <LinearGradient colors={[colors.pinkSoft, colors.warm]} locations={[0, 0.85]} style={styles.screen}>
      <SafeAreaView style={styles.safe}>
        {/* Bara de sus: închide, „Se redă din”, mai multe */}
        <View style={styles.top}>
          <RoundButton label="Închide playerul" onPress={close}>
            <ChevronDown size={22} color={colors.ink} />
          </RoundButton>
          <View style={styles.context}>
            <Text style={styles.contextLabel}>SE REDĂ DIN</Text>
            <Text style={styles.contextName} numberOfLines={1}>
              {music.source}
            </Text>
          </View>
          <RoundButton label="Mai multe opțiuni" onPress={() => setMoreOpen(true)}>
            <Ellipsis size={22} color={colors.ink} />
          </RoundButton>
        </View>

        {/* Coperta și titlul */}
        <View style={styles.now}>
          <View style={[styles.cover, { backgroundColor: t.soft }]}>
            {track.cover ? (
              <Image source={track.cover} style={StyleSheet.absoluteFill} contentFit="cover" transition={250} />
            ) : (
              <Music size={72} color={t.dark} />
            )}
          </View>
          <View style={styles.titleRow}>
            <View style={styles.titles}>
              <Text style={styles.title} numberOfLines={2}>
                {track.title}
              </Text>
              <Text style={styles.meta}>
                {track.category.includes("Eldad Kids") ? track.category : `Eldad Kids · ${track.category}`}
              </Text>
            </View>
            <Pressable
              onPress={() => toggleFavorite()}
              accessibilityRole="button"
              accessibilityLabel="Adaugă la favorite"
              accessibilityState={{ selected: favorite }}
              style={[styles.fav, favorite && { backgroundColor: colors.pinkSoft }]}
            >
              <Heart size={22} color={colors.pink} fill={favorite ? colors.pink : "transparent"} />
            </Pressable>
          </View>
        </View>

        <ProgressSlider currentTime={music.currentTime} duration={music.duration} onSeek={music.seek} />

        {/* Comenzi */}
        <View style={styles.controls}>
          <Control label={music.shuffle ? "Oprește amestecarea" : "Amestecă"} selected={music.shuffle} onPress={music.toggleShuffle}>
            <Shuffle size={24} color={music.shuffle ? colors.pink : colors.ink} />
          </Control>
          <Control label="Cântecul anterior" onPress={music.previous}>
            <SkipBack size={24} color={colors.ink} fill={colors.ink} />
          </Control>
          <Pressable
            onPress={music.togglePlay}
            accessibilityRole="button"
            accessibilityLabel={music.playing ? "Pauză" : "Redă"}
            style={({ pressed }) => [styles.play, pressed && { backgroundColor: colors.pinkText, transform: [{ scale: 0.97 }] }]}
          >
            {music.playing ? (
              <Pause size={30} color={colors.white} fill={colors.white} />
            ) : (
              <Play size={30} color={colors.white} fill={colors.white} style={{ marginLeft: 4 }} />
            )}
          </Pressable>
          <Control label="Cântecul următor" onPress={music.next}>
            <SkipForward size={24} color={colors.ink} fill={colors.ink} />
          </Control>
          <Control
            label={music.repeat === "off" ? "Repetă lista" : music.repeat === "all" ? "Repetă cântecul" : "Oprește repetarea"}
            selected={music.repeat !== "off"}
            onPress={music.cycleRepeat}
          >
            {music.repeat === "one" ? (
              <Repeat1 size={24} color={colors.pink} />
            ) : (
              <Repeat size={24} color={music.repeat === "all" ? colors.pink : colors.ink} />
            )}
          </Control>
        </View>

        <View style={styles.spacer} />

        {/* Unelte */}
        <View style={styles.tools}>
          {/* Cât timp temporizatorul merge, butonul e roz și arată minutele rămase. */}
          <Tool
            label={
              music.sleep
                ? music.sleep.kind === "track"
                  ? "La final"
                  : `${music.sleepMinutesLeft ?? music.sleep.minutes} min`
                : "Temporizator"
            }
            a11y={sleepLabel(music.sleep, music.sleepMinutesLeft) ?? "Temporizator"}
            active={!!music.sleep}
            onPress={() => setSleepOpen(true)}
          >
            <Timer size={22} color={music.sleep ? colors.pink : colors.ink} />
          </Tool>
          <Tool label="Descarcă" onPress={soon("Descarcă")}>
            <Download size={22} color={colors.ink} />
          </Tool>
          {/* „Trimite” deschide alte aplicații: nu apare în modul copil. */}
          {!kid && (
          <Tool
            label="Trimite"
            onPress={share}
          >
            <Share2 size={22} color={colors.ink} />
          </Tool>
          )}
          <Tool label="Lista" onPress={() => setQueueOpen(true)}>
            <List size={22} color={colors.ink} />
          </Tool>
        </View>

        {/* Urmează */}
        {music.upNext && (
          <Pressable
            onPress={music.next}
            accessibilityRole="button"
            accessibilityLabel={`Urmează: ${music.upNext.title}. Atinge ca să treci la el`}
            style={styles.upNext}
          >
            <View style={[styles.upCover, { backgroundColor: tones[music.upNext.tone].soft }]}>
              {music.upNext.cover ? (
                <Image transition={250} source={music.upNext.cover} style={StyleSheet.absoluteFill} contentFit="cover" />
              ) : null}
            </View>
            <View style={styles.upInfo}>
              <Text style={styles.upLabel}>{music.shuffle ? "URMEAZĂ · ALEATORIU" : "URMEAZĂ"}</Text>
              <Text style={styles.upTitle} numberOfLines={1}>
                {music.upNext.title}
              </Text>
            </View>
          </Pressable>
        )}
      </SafeAreaView>
      <QueueSheet visible={queueOpen} onClose={() => setQueueOpen(false)} />
      <SleepSheet visible={sleepOpen} onClose={() => setSleepOpen(false)} />

      {/* „Mai multe opțiuni” (⋯ din colțul de sus) */}
      <Sheet visible={moreOpen} onClose={() => setMoreOpen(false)} title={track.title} sub={track.category}>
        <SheetAction
          Icon={Heart}
          label={favorite ? "Scoate de la favorite" : "Adaugă la favorite"}
          active={favorite}
          onPress={() => toggleFavorite()}
        />
        <SheetAction Icon={List} label="Lista de redare" onPress={fromMore(() => setQueueOpen(true))} />
        <SheetAction
          Icon={Timer}
          label={sleepLabel(music.sleep, music.sleepMinutesLeft) ?? "Temporizator"}
          onPress={fromMore(() => setSleepOpen(true))}
        />
        <SheetAction
          Icon={Music}
          label="Toate cântecele"
          onPress={() => {
            setMoreOpen(false);
            close();
            router.navigate("/muzica");
          }}
        />
        {!kid && <SheetAction Icon={Share2} label="Trimite cântecul" onPress={fromMore(share)} />}
        <SheetAction
          Icon={Square}
          label="Oprește muzica"
          danger
          onPress={() => {
            setMoreOpen(false);
            music.stop();
          }}
        />
      </Sheet>
    </LinearGradient>
  );
}

function RoundButton({ label, onPress, children }: { label: string; onPress: () => void; children: React.ReactNode }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.round, pressed && { backgroundColor: colors.soft }]}
    >
      {children}
    </Pressable>
  );
}

function Control({
  label,
  onPress,
  selected,
  children,
}: {
  label: string;
  onPress: () => void;
  selected?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={selected === undefined ? undefined : { selected }}
      style={({ pressed }) => [styles.control, pressed && { backgroundColor: "rgba(23,23,29,0.06)" }]}
    >
      {children}
    </Pressable>
  );
}

function Tool({
  label,
  a11y,
  active,
  onPress,
  children,
}: {
  label: string;
  a11y?: string;
  active?: boolean;
  onPress: () => void;
  children: React.ReactNode;
}) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={a11y ?? label} style={styles.tool}>
      {children}
      <Text style={[styles.toolLabel, active && { color: colors.pinkText }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safe: { flex: 1, paddingHorizontal: 24, gap: 14 },
  top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 8 },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  context: { flex: 1, alignItems: "center", paddingHorizontal: 8 },
  contextLabel: { ...typography.buttonSmall, fontSize: 11, lineHeight: 15, color: colors.pinkText, letterSpacing: 0.5 },
  contextName: { ...typography.buttonSmall, fontSize: 15, lineHeight: 20, color: colors.ink },
  now: { gap: 16, marginTop: 4 },
  cover: {
    width: 250,
    height: 250,
    alignSelf: "center",
    borderRadius: 28,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  titles: { flex: 1, gap: 2 },
  title: { ...typography.h1, fontSize: 24, lineHeight: 27, color: colors.ink },
  meta: { ...typography.body, fontSize: 16, color: colors.muted },
  fav: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  controls: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  control: { width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" },
  play: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.pink,
    alignItems: "center",
    justifyContent: "center",
  },
  spacer: { flex: 1, minHeight: 8 },
  tools: { flexDirection: "row", justifyContent: "space-between" },
  tool: { alignItems: "center", gap: 4, minWidth: 44, minHeight: 44 },
  toolLabel: { ...typography.caption, fontFamily: typography.label.fontFamily, color: colors.ink },
  upNext: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 10,
    paddingLeft: 12,
    paddingRight: 14,
    borderRadius: 18,
    backgroundColor: colors.paper,
    marginBottom: 8,
  },
  upCover: { width: 44, height: 44, borderRadius: 12, overflow: "hidden" },
  upInfo: { flex: 1 },
  upLabel: { ...typography.buttonSmall, fontSize: 11, lineHeight: 15, color: colors.muted, letterSpacing: 0.5 },
  upTitle: { ...typography.buttonSmall, fontSize: 15, lineHeight: 20, color: colors.ink },
});
