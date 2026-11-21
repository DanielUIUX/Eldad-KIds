// Favorite (Figma: Favorite · gol): cântecele, poveștile și videoclipurile marcate cu ♥.
import { Image } from "expo-image";
import { router } from "expo-router";
import { ChevronRight, Heart, Play } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Segmented } from "@/components/settings";
import { SubScreen } from "@/components/sub-screen";
import { Button, SongRow } from "@/components/ui";
import { useFavorites } from "@/context/favorites";
import { useMusicPlayer } from "@/context/music-player";
import { getEvent } from "@/data/events";
import { getStory } from "@/data/stories";
import { getVideo, shortDate } from "@/data/videos";
import { colors, tones, typography } from "@/theme";

type Filter = "all" | "song" | "story" | "video" | "event";

export default function FavoritesScreen() {
  const { keys, toggle } = useFavorites();
  const music = useMusicPlayer();
  const [filter, setFilter] = useState<Filter>("all");

  const items = keys
    .map((k) => {
      const [kind, id] = k.split(/:(.*)/s) as [Filter, string];
      return { kind, id, key: k };
    })
    .filter((i) => filter === "all" || i.kind === filter);

  return (
    <SubScreen title="Favorite">
      <Segmented
        value={filter}
        onChange={setFilter}
        options={[
          { value: "all", label: "Toate" },
          { value: "song", label: "Cântece" },
          { value: "story", label: "Povești" },
          { value: "video", label: "Video" },
        ]}
      />

      {items.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Heart size={48} color={colors.pink} />
          </View>
          <Text style={styles.emptyTitle}>Încă nu ai favorite</Text>
          <Text style={[typography.body, { color: colors.muted, textAlign: "center" }]}>
            Atinge ♥ la un cântec, o poveste sau un video ca să-l găsești rapid aici.
          </Text>
          <View style={styles.emptyAction}>
            <Button label="Explorează muzica" onPress={() => router.navigate("/muzica")} />
          </View>
        </View>
      ) : (
        <View style={styles.list}>
          {items.map(({ kind, id, key }) => {
            if (kind === "song") {
              const t = music.tracks.find((x) => String(x.id) === id);
              if (!t) return null;
              return (
                <SongRow
                  key={key}
                  title={t.title}
                  details={`${t.category} · ${t.duration}`}
                  tone={t.tone}
                  cover={t.cover}
                  current={music.current?.id === t.id}
                  playing={music.playing}
                  onPress={() => music.playTrack(t)}
                  onLongPress={() => toggle("song", t.id)}
                />
              );
            }
            if (kind === "story") {
              const s = getStory(id);
              if (!s) return null;
              return (
                <Row
                  key={key}
                  image={s.image}
                  bg={tones[s.tone].soft}
                  title={s.title}
                  meta={`Poveste · ${s.duration}`}
                  onPress={() => router.push({ pathname: "/poveste/[slug]", params: { slug: s.slug } })}
                />
              );
            }
            if (kind === "event") {
              const ev = getEvent(id);
              if (!ev) return null;
              return (
                <Row
                  key={key}
                  image={ev.image}
                  bg={colors.yellowSoft}
                  title={ev.title}
                  meta={`Eveniment · ${ev.dateLabel} · ${ev.city}`}
                  onPress={() => router.push({ pathname: "/eveniment/[slug]", params: { slug: ev.slug } })}
                />
              );
            }
            const v = getVideo(id);
            if (!v) return null;
            return (
              <Row
                key={key}
                image={v.thumbnail}
                bg={colors.violetSoft}
                title={v.title}
                meta={`${v.kind} · ${shortDate(v.published)}`}
                video
                onPress={() => router.push({ pathname: "/video/[id]", params: { id: v.youtubeId } })}
              />
            );
          })}
          <Text style={[typography.caption, { color: colors.muted, textAlign: "center" }]}>
            Ține apăsat pe un cântec ca să-l scoți de la favorite.
          </Text>
        </View>
      )}
    </SubScreen>
  );
}

function Row({
  image,
  bg,
  title,
  meta,
  video,
  onPress,
}: {
  image: number | string;
  bg: string;
  title: string;
  meta: string;
  video?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${meta}`}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.soft }]}
    >
      <View style={[styles.thumb, video && styles.thumbWide, { backgroundColor: bg }]}>
        <Image transition={250} source={image} style={StyleSheet.absoluteFill} contentFit="cover" />
        {video && (
          <View style={styles.play}>
            <Play size={12} color={colors.pink} fill={colors.pink} style={{ marginLeft: 1 }} />
          </View>
        )}
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink }]} numberOfLines={2}>
          {title}
        </Text>
        <Text style={[typography.caption, { color: colors.muted }]}>{meta}</Text>
      </View>
      <ChevronRight size={20} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, paddingVertical: 40 },
  emptyIcon: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: colors.pinkSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  emptyTitle: { ...typography.display, fontSize: 26, lineHeight: 30, color: colors.ink, textAlign: "center" },
  emptyAction: { alignSelf: "stretch", marginTop: 8 },
  list: { gap: 8 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 10,
    borderRadius: 18,
    backgroundColor: colors.paper,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 14,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  thumbWide: { width: 96, height: 56, borderRadius: 12 },
  play: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
});
