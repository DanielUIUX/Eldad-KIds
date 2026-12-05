// „Ascultă” (Figma: buildStoryListen): povestea citită cu voce, propoziție cu propoziție.
// Propoziția care se aude e evidențiată, ca copilul să poată urmări textul.
// Dacă povestea are înregistrări (voci AI sau oameni, din CMS), se aude vocea aleasă sus, în dreapta;
// altfel citește vocea românească a telefonului (la fel ca site-ul). Vezi narration.ts.
import { Image } from "expo-image";
import { BookOpen, Pause, Play, SkipBack, SkipForward } from "lucide-react-native";
import { useEffect, useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { toSentences, useDeviceVoice, useRecordedVoice } from "@/components/story/narration";
import { BOOK } from "@/components/story/shared";
import { formatTime } from "@/data/music";
import type { Story, StoryAudio } from "@/data/stories";
import { colors, typography } from "@/theme";

type Props = {
  story: Story;
  /** Înregistrarea aleasă (povestitorul); fără ea citește vocea telefonului. */
  audio: StoryAudio | undefined;
  /** Paragraful de la care pornește (pagina din carte − 1). */
  startParagraph: number;
  /** Pornește singură (copilul a schimbat vocea în timp ce asculta). */
  autoPlay: boolean;
  onPlayingChange: (playing: boolean) => void;
  onParagraphChange: (paragraph: number) => void;
  onSwitchToRead: () => void;
  /** Chemat când pornește vocea (ca să oprim muzica). */
  onStart: () => void;
};

/** Vocea poveștilor are mereu viteza normală (butonul de viteză a făcut loc alegerii vocii). */
const RATE = 1;

/** Ce scrie sub titlu: cine citește povestea. */
function voiceLabel(audio: StoryAudio | undefined) {
  if (!audio) return "Citită de vocea telefonului";
  if (audio.voice === "human") return `Citită de ${audio.narrator ?? audio.name}`;
  return `Povestește ${audio.name}`;
}

export function Listen({
  story,
  audio,
  startParagraph,
  autoPlay,
  onPlayingChange,
  onParagraphChange,
  onSwitchToRead,
  onStart,
}: Props) {
  const sentences = useMemo(() => toSentences(story.paragraphs), [story]);
  const startIndex = Math.max(0, sentences.findIndex((s) => s.paragraph === startParagraph));

  // Ambele „voci” există, dar doar una e folosită (regulile React cer aceleași hook-uri mereu).
  const device = useDeviceVoice(sentences, startIndex, RATE, !audio, onStart);
  const recorded = useRecordedVoice(audio, sentences, startIndex, RATE, onStart, autoPlay);
  const { index, playing, elapsed, total, toggle, step } = audio ? recorded : device;

  useEffect(() => {
    onPlayingChange(playing);
  }, [playing, onPlayingChange]);

  const current = sentences[Math.min(index, sentences.length - 1)];

  useEffect(() => {
    onParagraphChange(current.paragraph);
  }, [current.paragraph, onParagraphChange]);

  // Textul paginii curente, cu propoziția citită evidențiată.
  const pageSentences = sentences.map((s, i) => ({ ...s, i })).filter((s) => s.paragraph === current.paragraph);
  const progress = total > 0 ? Math.min(1, elapsed / total) : 0;

  return (
    <View style={styles.wrap}>
      <View style={styles.art}>
        <Image transition={250} source={story.image} style={StyleSheet.absoluteFill} contentFit="cover" />
      </View>

      <View style={styles.titles}>
        <Text style={styles.title}>{story.title}</Text>
        <Text style={[typography.label, { color: colors.muted, textAlign: "center" }]}>
          {/* Fără „7–8 min”: acela e timpul de citit; durata ascultării se vede la player. */}
          {[voiceLabel(audio), story.bibleReference].filter(Boolean).join(" · ")}
        </Text>
      </View>

      <View style={styles.now}>
        <Text style={styles.nowLabel}>
          PAGINA {current.paragraph + 1} DIN {story.paragraphs.length} · URMĂREȘTE TEXTUL
        </Text>
        <Text style={styles.nowText}>
          {pageSentences.map((s) => (
            <Text key={s.i} style={s.i === index ? styles.highlight : s.i < index ? styles.read : styles.unread}>
              {s.text}{" "}
            </Text>
          ))}
        </Text>
      </View>

      <View style={styles.progress}>
        <View style={styles.track}>
          <View style={styles.base} />
          <View style={[styles.fill, { width: `${progress * 100}%` }]} />
          <View style={[styles.knob, { left: `${progress * 100}%` }]} />
        </View>
        <View style={styles.times}>
          <Text style={styles.time}>{formatTime(elapsed)}</Text>
          <Text style={styles.time}>-{formatTime(Math.max(0, total - elapsed))}</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <Pressable onPress={() => step(-1)} accessibilityRole="button" accessibilityLabel="Propoziția anterioară" style={styles.skip}>
          <SkipBack size={22} color={colors.ink} fill={colors.ink} />
        </Pressable>
        <Pressable
          onPress={toggle}
          accessibilityRole="button"
          accessibilityLabel={playing ? "Pauză" : "Ascultă povestea"}
          style={({ pressed }) => [styles.play, pressed && { backgroundColor: colors.pinkText }]}
        >
          {playing ? (
            <Pause size={30} color={colors.white} fill={colors.white} />
          ) : (
            <Play size={30} color={colors.white} fill={colors.white} style={{ marginLeft: 4 }} />
          )}
        </Pressable>
        <Pressable onPress={() => step(1)} accessibilityRole="button" accessibilityLabel="Propoziția următoare" style={styles.skip}>
          <SkipForward size={22} color={colors.ink} fill={colors.ink} />
        </Pressable>
      </View>

      <View style={styles.flex} />

      <Pressable onPress={onSwitchToRead} accessibilityRole="button" style={styles.tip}>
        <BookOpen size={16} color={colors.yellowDark} />
        <Text style={[typography.body, { fontSize: 12, lineHeight: 16, color: colors.ink, flex: 1 }]}>
          Treci pe „Citește” ca să continui de la aceeași pagină.
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  wrap: { flex: 1, paddingHorizontal: 20, gap: 16, alignItems: "stretch" },
  art: { width: "78%", aspectRatio: 300 / 280, alignSelf: "center", borderRadius: 30, overflow: "hidden", backgroundColor: colors.violetSoft },
  titles: { gap: 4, alignItems: "center" },
  title: { ...typography.display, fontSize: 28, lineHeight: 31, color: colors.ink, textAlign: "center" },
  now: { gap: 6, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 14, backgroundColor: colors.paper },
  nowLabel: { ...typography.buttonSmall, fontSize: 10, lineHeight: 13, color: colors.muted, letterSpacing: 0.4 },
  nowText: { fontSize: 16, lineHeight: 23 },
  highlight: { fontFamily: typography.button.fontFamily, color: colors.ink, backgroundColor: colors.pinkSoft },
  read: { fontFamily: typography.reading.fontFamily, color: colors.ink },
  unread: { fontFamily: typography.reading.fontFamily, color: colors.muted },
  progress: { gap: 6 },
  track: { height: 14, justifyContent: "center" },
  base: { position: "absolute", left: 0, right: 0, height: 6, borderRadius: 3, backgroundColor: BOOK.dotIdle },
  fill: { position: "absolute", left: 0, height: 6, borderRadius: 3, backgroundColor: colors.pink },
  knob: {
    position: "absolute",
    width: 14,
    height: 14,
    marginLeft: -7,
    borderRadius: 7,
    backgroundColor: colors.pink,
    borderWidth: 3,
    borderColor: colors.paper,
  },
  times: { flexDirection: "row", justifyContent: "space-between" },
  time: { ...typography.caption, fontFamily: typography.label.fontFamily, color: colors.muted },
  controls: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 28 },
  skip: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.paper, alignItems: "center", justifyContent: "center" },
  play: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.pink, alignItems: "center", justifyContent: "center" },
  tip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: colors.yellowSoft,
    marginBottom: 8,
  },
});
