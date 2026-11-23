// Poveste · Detaliu (Figma 5 · POVESTE · DETALIU (MOD CARTE)): povestea e o carte.
// Sus: X (închide), comutatorul Citește / Ascultă și, după mod, mărimea textului sau viteza vocii.
// Între moduri se păstrează pagina: asculți de unde ai citit și invers.
import { router, useLocalSearchParams } from "expo-router";
import { ALargeSmall, Gauge, X } from "lucide-react-native";
import { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AfterReading } from "@/components/story/after-reading";
import { Book } from "@/components/story/book";
import { Listen } from "@/components/story/listen";
import { BOOK, Mode, ModeSwitch, RoundButton } from "@/components/story/shared";
import { Button } from "@/components/ui";
import { useMusicPlayer } from "@/context/music-player";
import { useReading } from "@/context/reading";
import { useActivityTimer } from "@/data/activity";
import { getStory } from "@/data/stories";
import { colors, typography } from "@/theme";
import { usePersisted } from "@/utils/storage";

const FONT_SIZES = [19, 21, 24];
const RATES = [0.85, 1, 1.15];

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
  // Mărimea literelor și viteza vocii rămân cum le-a lăsat copilul.
  const [fontIdx, setFontIdx] = usePersisted("story.fontIdx", 1);
  const [rateIdx, setRateIdx] = usePersisted("story.rateIdx", 1);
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
        <ModeSwitch mode={mode} onChange={setMode} />
        {mode === "read" ? (
          <RoundButton
            label={`Mărimea textului: ${FONT_SIZES[fontIdx]}`}
            onPress={() => setFontIdx((i) => (i + 1) % FONT_SIZES.length)}
          >
            <ALargeSmall size={22} color={colors.ink} />
          </RoundButton>
        ) : (
          <RoundButton
            label={`Viteza vocii: ${RATES[rateIdx]}×`}
            onPress={() => setRateIdx((i) => (i + 1) % RATES.length)}
          >
            {rateIdx === 1 ? (
              <Gauge size={22} color={colors.ink} />
            ) : (
              <Text style={[typography.buttonSmall, { fontSize: 13, color: colors.ink }]}>{RATES[rateIdx]}×</Text>
            )}
          </RoundButton>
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
          story={story}
          startParagraph={Math.max(0, Math.min(story.paragraphs.length - 1, page - 1))}
          rate={RATES[rateIdx]}
          onParagraphChange={onParagraphChange}
          onSwitchToRead={() => setMode("read")}
          // Vocea și muzica nu se aud deodată: oprim muzica când pornește povestea.
          onStart={() => {
            if (music.playing) music.togglePlay();
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: BOOK.bg, gap: 14 },
  missing: { alignItems: "center", justifyContent: "center", gap: 16, padding: 24 },
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
  },
});
