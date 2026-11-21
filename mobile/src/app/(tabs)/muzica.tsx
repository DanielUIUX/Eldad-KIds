// Muzică (Figma 59:9386). Lista reală de cântece, cu filtrele pe categorii.
// Playerul mare de sus vine la pasul 5.
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { PlaceholderNote, Screen } from "@/components/screen";
import { Chip, SongRow } from "@/components/ui";
import { useMusicPlayer } from "@/context/music-player";
import { spacing } from "@/theme";

const CATEGORIES = ["Toate", "Eldad Kids", "Închinare", "Povești biblice", "Live", "Colind"];

export default function Music() {
  const music = useMusicPlayer();
  const [category, setCategory] = useState("Toate");
  const visible = music.tracks.filter((t) => category === "Toate" || t.category === category);

  return (
    <Screen title="Muzică" subtitle={`${music.tracks.length} cântece Eldad Kids`}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsScroll}
        contentContainerStyle={styles.chips}
      >
        {CATEGORIES.map((c) => (
          <Chip key={c} label={c} active={c === category} onPress={() => setCategory(c)} />
        ))}
      </ScrollView>

      <View style={styles.list}>
        {visible.map((t) => (
          <SongRow
            key={t.id}
            title={t.title}
            details={`${t.category} · ${t.duration}`}
            tone={t.tone}
            cover={t.cover}
            current={t.id === music.current?.id}
            playing={music.playing}
            onPress={() => music.playTrack(t)}
          />
        ))}
      </View>

      <PlaceholderNote text="Playerul mare (copertă, bara de progres, înainte/înapoi) vine la pasul 5." />
    </Screen>
  );
}

const styles = StyleSheet.create({
  // Chipurile ies până la marginea ecranului, ca să se vadă că se derulează.
  chipsScroll: { marginHorizontal: -spacing.xl },
  chips: { gap: spacing.sm, paddingHorizontal: spacing.xl, paddingVertical: 5 },
  list: { gap: spacing.xs },
});
