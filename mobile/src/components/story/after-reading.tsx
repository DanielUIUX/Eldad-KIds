// După ce s-a închis cartea: „Ce învățăm”, întrebările „Hai să vorbim” și butoanele.
// Apare separat de carte, cu o mică animație de intrare.
import { Image } from "expo-image";
import { BookOpen, Check, Heart, Star } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown, FadeIn } from "react-native-reanimated";

import { Button } from "@/components/ui";
import { useFavorite } from "@/context/favorites";
import type { Story } from "@/data/stories";
import { colors, tones, typography } from "@/theme";

type Props = {
  story: Story;
  onReadAgain: () => void;
  onDone: () => void;
};

export function AfterReading({ story, onReadAgain, onDone }: Props) {
  const tone = tones[story.tone];
  const [favorite, toggleFavorite] = useFavorite("story", story.slug);

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* Cartea închisă, mică, cu stele: „ai terminat!” */}
      <Animated.View entering={FadeIn.duration(400)} style={styles.head}>
        <View style={[styles.miniBook, { backgroundColor: tone.dark }]}>
          <Image transition={250} source={story.image} style={StyleSheet.absoluteFill} contentFit="cover" />
          <View style={styles.miniSpine} />
        </View>
        <View style={styles.starsRow}>
          <Star size={20} color={colors.yellow} fill={colors.yellow} />
          <Star size={26} color={colors.yellow} fill={colors.yellow} />
          <Star size={20} color={colors.yellow} fill={colors.yellow} />
        </View>
        <Text style={styles.title}>Bravo! Ai terminat povestea</Text>
        <Text style={[typography.body, { color: colors.muted, textAlign: "center" }]}>
          {story.title} · {story.bibleReference}
        </Text>
        <Pressable
          onPress={toggleFavorite}
          accessibilityRole="button"
          accessibilityState={{ selected: favorite }}
          style={({ pressed }) => [styles.fav, pressed && { transform: [{ scale: 0.96 }] }]}
        >
          <Heart size={16} color={colors.pink} fill={favorite ? colors.pink : "transparent"} />
          <Text style={[typography.buttonSmall, { fontSize: 14, color: colors.pinkText }]}>
            {favorite ? "La favorite" : "Adaugă la favorite"}
          </Text>
        </Pressable>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(150).duration(400)} style={styles.moral}>
        <Text style={[typography.buttonSmall, { color: colors.ink }]}>Ce învățăm</Text>
        <Text style={[typography.body, { fontSize: 16, lineHeight: 24, color: colors.ink }]}>{story.moral}</Text>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(280).duration(400)} style={styles.questions}>
        <View style={styles.qHead}>
          <Text style={[typography.h2, { color: colors.ink }]}>Hai să vorbim</Text>
          <Text style={[typography.label, { color: colors.muted }]}>pentru familie</Text>
        </View>
        {story.discussionQuestions.map((q, k) => (
          <View key={q} style={styles.question}>
            <View style={styles.qNr}>
              <Text style={[typography.buttonSmall, { fontSize: 13, lineHeight: 16, color: colors.white }]}>
                {k + 1}
              </Text>
            </View>
            <Text style={[typography.label, { fontSize: 15, lineHeight: 21, color: colors.ink, flex: 1 }]}>{q}</Text>
          </View>
        ))}
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(400).duration(400)} style={styles.actions}>
        <Button
          label="Am citit povestea"
          icon={<Check size={18} color={colors.white} strokeWidth={3} />}
          onPress={onDone}
        />
        <Button
          label="Citește din nou"
          variant="secondary"
          icon={<BookOpen size={18} color={colors.ink} />}
          onPress={onReadAgain}
        />
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 32, gap: 18 },
  head: { alignItems: "center", gap: 10 },
  miniBook: {
    width: 120,
    height: 90,
    borderRadius: 6,
    overflow: "hidden",
    shadowColor: "#2B1D0E",
    shadowOffset: { width: 4, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
  miniSpine: { position: "absolute", left: 0, top: 0, bottom: 0, width: 8, backgroundColor: "rgba(0,0,0,0.25)" },
  starsRow: { flexDirection: "row", alignItems: "flex-end", gap: 6 },
  title: { ...typography.display, fontSize: 28, lineHeight: 32, color: colors.ink, textAlign: "center" },
  fav: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: colors.pinkSoft,
  },
  moral: { gap: 6, borderRadius: 22, padding: 16, backgroundColor: colors.yellowSoft },
  questions: { gap: 10 },
  qHead: { flexDirection: "row", alignItems: "baseline", justifyContent: "space-between" },
  question: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 18,
    backgroundColor: colors.paper,
  },
  qNr: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.violetDark,
    alignItems: "center",
    justifyContent: "center",
  },
  actions: { gap: 10, marginTop: 4 },
});
