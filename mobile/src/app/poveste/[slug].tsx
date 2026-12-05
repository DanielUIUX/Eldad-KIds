// Poveste · Detaliu (Figma 5 · POVESTE · DETALIU (MOD CARTE)): povestea e o carte.
// Sus: X (închide), comutatorul Citește / Ascultă și, după mod, mărimea textului sau povestitorul (vocea).
// Între moduri se păstrează pagina: asculți de unde ai citit și invers.
import { router, useLocalSearchParams } from "expo-router";
import { ALargeSmall, X } from "lucide-react-native";
import { useCallback, useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AfterReading } from "@/components/story/after-reading";
import { Book } from "@/components/story/book";
import { Listen } from "@/components/story/listen";
import { BOOK, Mode, ModeSwitch, RoundButton } from "@/components/story/shared";
import { VoiceButton, VoiceSheet } from "@/components/story/voice-sheet";
import { Button } from "@/components/ui";
import { useMusicPlayer } from "@/context/music-player";
import { useReading } from "@/context/reading";
import { useActivityTimer } from "@/data/activity";
import { getStory, pickVoice } from "@/data/stories";
import { colors, typography } from "@/theme";
import { usePersisted } from "@/utils/storage";

const FONT_SIZES = [19, 21, 24];

export default function StoryScreen() {
  const { slug, mode: startMode } = useLocalSearchParams<{ slug: string; mode?: string }>();
  const story = getStory(slug);
  const { progress, savePage, markRead } = useReading();
  const music = useMusicPlayer();

  const total = story ? story.paragraphs.length + 2 : 0;
  // Redeschide cartea la pagina unde a rămas (dacă n-a terminat-o).
  const saved = progress[slug];
  const [page, setPage] = useState(saved && !saved.done ? saved.page : 0);
  const [mode, setMode] = useState<Mode>(startMode === "listen" ? "listen" : "read");
  // Mărimea literelor și povestitorul ales rămân cum le-a lăsat copilul (la toate poveștile).
  const [fontIdx, setFontIdx] = usePersisted("story.fontIdx", 1);
  const [voiceId, setVoiceId] = usePersisted<string>("story.voice", "celine");
  const [voiceSheet, setVoiceSheet] = useState(false);
  // Dacă asculta când a schimbat vocea, vocea nouă pornește singură de la aceeași pagină.
  const playingRef = useRef(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const onPlayingChange = useCallback((p: boolean) => {
    playingRef.current = p;
  }, []);
  // Cartea s-a închis (s-a întors și pagina „Sfârșit”): arătăm întrebările și butoanele.
  const [finished, setFinished] = useState(false);
  // Crește la „Citește din nou”, ca să pornească o carte nouă, de la copertă.
  const [round, setRound] = useState(0);

  // Istoricul activității: cât a stat copilul în poveste, citind sau ascultând.
  useActivityTimer("story", story?.slug, story?.title ?? "", !!story && !finished, mode === "listen" ? "Ascultată" : "Citită");

  const close = () => (router.canGoBack() ? router.back() : router.replace("/povesti"));

  const onPageChange = useCallback(
    (p: number) => {
      setPage(p);
      savePage(slug, p, total);
    },
    [slug, total, savePage],
  );
  // În „Ascultă”, paragraful 0 = pagina 1 din carte.
  const onParagraphChange = useCallback((paragraph: number) => onPageChange(paragraph + 1), [onPageChange]);

  const voice = story ? pickVoice(story, voiceId) : undefined;
  // La intrarea în „Ascultă” din „Citește”, vocea așteaptă să apeși pe Play.
  const changeMode = (m: Mode) => {
    setAutoPlay(false);
    setMode(m);
  };

  if (!story) {
    return (
      <SafeAreaView style={[styles.screen, styles.missing]}>
        <Text style={[typography.h2, { color: colors.ink }]}>Nu am găsit povestea.</Text>
        <Button label="Înapoi la Povești" onPress={close} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.top}>
        <RoundButton label="Închide povestea" onPress={close}>
          <X size={22} color={colors.ink} />
        </RoundButton>
        <ModeSwitch mode={mode} onChange={changeMode} />
        {mode === "read" ? (
          <RoundButton
            label={`Mărimea textului: ${FONT_SIZES[fontIdx]}`}
            onPress={() => setFontIdx((i) => (i + 1) % FONT_SIZES.length)}
          >
            <ALargeSmall size={22} color={colors.ink} />
          </RoundButton>
        ) : voice && (story.voices?.length ?? 0) > 1 ? (
          <VoiceButton voice={voice} onPress={() => setVoiceSheet(true)} />
        ) : (
          <View style={styles.spacer} />
        )}
      </View>

      {mode === "read" && finished ? (
        <AfterReading
          story={story}
          onDone={() => {
            markRead(story.slug);
            close();
          }}
          onReadAgain={() => {
            onPageChange(0);
            setFinished(false);
            setRound((r) => r + 1);
          }}
        />
      ) : mode === "read" ? (
        <Book
          // Cheia face cartea să se redeschidă la pagina corectă după „Ascultă” sau „Citește din nou”.
          key={`book-${story.slug}-${round}`}
          story={story}
          initialPage={Math.min(page, total - 1)}
          fontSize={FONT_SIZES[fontIdx]}
          onPageChange={onPageChange}
          onClosed={() => setFinished(true)}
        />
      ) : (
        <Listen
          // Cheia pornește playerul din nou cu vocea aleasă, de la pagina la care a ajuns.
          key={`listen-${voice?.id ?? "device"}`}
          story={story}
          audio={voice}
          startParagraph={Math.max(0, Math.min(story.paragraphs.length - 1, page - 1))}
          autoPlay={autoPlay}
          onPlayingChange={onPlayingChange}
          onParagraphChange={onParagraphChange}
          onSwitchToRead={() => changeMode("read")}
          // Vocea și muzica nu se aud deodată: oprim muzica când pornește povestea.
          onStart={() => {
            if (music.playing) music.togglePlay();
          }}
        />
      )}

      {story.voices && (
        <VoiceSheet
          visible={voiceSheet}
          voices={story.voices}
          selectedId={voice?.id}
          onSelect={(id) => {
            if (id === voice?.id) return;
            setAutoPlay(playingRef.current);
            setVoiceId(id);
          }}
          onClose={() => setVoiceSheet(false)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: BOOK.bg, gap: 14 },
  missing: { alignItems: "center", justifyContent: "center", gap: 16, padding: 24 },
  spacer: { width: 44, height: 44 },
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
  },
});
