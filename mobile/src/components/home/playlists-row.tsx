// „Pentru fiecare moment”: playlisturile Dimineața, În mașină, La culcare (Figma: playlistCard).
import { CarFront, Moon, Sun } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Carousel } from "@/components/home/carousel";
import { SectionHeader } from "@/components/home/section-header";
import { useMusicPlayer } from "@/context/music-player";
import { NIGHT, playlists } from "@/data/playlists";
import { colors, spacing, tones, typography } from "@/theme";

const ICONS = { sun: Sun, car: CarFront, moon: Moon };

export function PlaylistsRow() {
  const music = useMusicPlayer();

  return (
    <View style={styles.wrap}>
      <SectionHeader title="Pentru fiecare moment" />
      <Carousel itemWidth={200}>
        {playlists.map((pl) => {
          const Icon = ICONS[pl.icon];
          const t = tones[pl.tone];
          const first = music.tracks.find((tr) => tr.id === pl.trackIds[0]);
          return (
            <Pressable
              key={pl.id}
              // Deocamdată pornește primul cântec; ecranul de playlist vine mai târziu.
              onPress={() => first && music.playTrack(first)}
              accessibilityRole="button"
              accessibilityLabel={`Playlist ${pl.name}, ${pl.trackIds.length} cântece, ${pl.total}`}
              style={({ pressed }) => [
                styles.card,
                { backgroundColor: pl.night ? NIGHT.bg : t.soft },
                pressed && { transform: [{ scale: 0.97 }] },
              ]}
            >
              <View style={[styles.icon, { backgroundColor: pl.night ? NIGHT.icon : colors.paper }]}>
                <Icon
                  size={22}
                  color={pl.night ? colors.yellow : t.dark}
                  fill={pl.night ? colors.yellow : "transparent"}
                />
              </View>
              <View style={styles.text}>
                <Text style={[styles.name, { color: pl.night ? colors.white : colors.ink }]}>{pl.name}</Text>
                <Text style={[styles.sub, { color: pl.night ? colors.border : colors.muted }]}>
                  {pl.trackIds.length} cântece · {pl.total}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </Carousel>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.md },
  card: { width: 200, minHeight: 120, borderRadius: 24, padding: 16, gap: 10 },
  icon: { width: 44, height: 44, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  text: { gap: 2, marginTop: "auto" },
  name: { ...typography.h1, fontSize: 20, lineHeight: 23 },
  sub: { ...typography.caption, fontFamily: typography.label.fontFamily },
});
