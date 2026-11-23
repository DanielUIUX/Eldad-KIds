// Lista de redare: foaie care urcă de jos în playerul mare. Arată toate cântecele
// din coada curentă; atingi unul și trece la el. Se închide cu X, cu „înapoi”
// sau atingând fundalul întunecat (ca orice foaie de jos din specificație).
import { Image } from "expo-image";
import { Music, Pause, Play, X } from "lucide-react-native";
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useMusicPlayer } from "@/context/music-player";
import { colors, radius, spacing, tones, typography } from "@/theme";

export function QueueSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const music = useMusicPlayer();
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.root}>
        <Pressable style={styles.scrim} onPress={onClose} accessibilityLabel="Închide lista" />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
          <View style={styles.handle} />
          <View style={styles.head}>
            <View style={styles.flex}>
              <Text style={[typography.h2, { color: colors.ink }]}>Lista de redare</Text>
              <Text style={[typography.caption, { color: colors.muted }]}>
                {music.source} · {music.queue.length} cântece{music.shuffle ? " · amestecat" : ""}
              </Text>
            </View>
            <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Închide lista" style={styles.close}>
              <X size={20} color={colors.ink} />
            </Pressable>
          </View>

          <FlatList
            data={music.queue}
            keyExtractor={(t) => String(t.id)}
            contentContainerStyle={styles.list}
            initialScrollIndex={Math.max(0, music.queue.findIndex((t) => t.id === music.current?.id))}
            getItemLayout={(_, index) => ({ length: ROW + GAP, offset: (ROW + GAP) * index, index })}
            renderItem={({ item: t, index }) => {
              const isCurrent = t.id === music.current?.id;
              return (
                <Pressable
                  onPress={() => (isCurrent ? music.togglePlay() : music.playTrack(t, { queue: music.queue, source: music.source }))}
                  accessibilityRole="button"
                  accessibilityLabel={isCurrent ? `${t.title}, se redă` : `Redă ${t.title}`}
                  accessibilityState={{ selected: isCurrent }}
                  style={({ pressed }) => [
                    styles.row,
                    isCurrent && { backgroundColor: colors.pinkSoft },
                    pressed && !isCurrent && { backgroundColor: colors.soft },
                  ]}
                >
                  <Text style={styles.index}>{String(index + 1).padStart(2, "0")}</Text>
                  <View style={[styles.cover, { backgroundColor: tones[t.tone].soft }]}>
                    {t.cover ? (
                      <Image transition={250} source={t.cover} style={StyleSheet.absoluteFill} contentFit="cover" />
                    ) : (
                      <Music size={20} color={tones[t.tone].dark} />
                    )}
                  </View>
                  <View style={styles.flex}>
                    <Text style={styles.title} numberOfLines={1}>
                      {t.title}
                    </Text>
                    <Text style={[typography.caption, { color: isCurrent ? colors.pinkText : colors.muted }]} numberOfLines={1}>
                      {isCurrent ? (music.playing ? "Se redă" : "Pe pauză") : `${t.category} · ${t.duration}`}
                    </Text>
                  </View>
                  {isCurrent &&
                    (music.playing ? (
                      <Pause size={18} color={colors.pink} fill={colors.pink} />
                    ) : (
                      <Play size={18} color={colors.pink} fill={colors.pink} />
                    ))}
                </Pressable>
              );
            }}
          />
        </View>
      </View>
    </Modal>
  );
}

const ROW = 60;
const GAP = 4;

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: "flex-end" },
  scrim: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, backgroundColor: colors.overlay },
  sheet: {
    maxHeight: "75%",
    backgroundColor: colors.warm,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingTop: spacing.sm,
  },
  handle: { alignSelf: "center", width: 40, height: 5, borderRadius: 3, backgroundColor: colors.border, marginBottom: spacing.sm },
  head: { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingHorizontal: spacing.xl, paddingBottom: spacing.md },
  flex: { flex: 1 },
  close: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.paper, alignItems: "center", justifyContent: "center" },
  list: { paddingHorizontal: spacing.md, gap: GAP },
  row: {
    height: ROW,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
  },
  index: { ...typography.caption, fontFamily: typography.label.fontFamily, color: colors.muted, width: 20 },
  cover: { width: 44, height: 44, borderRadius: 12, overflow: "hidden", alignItems: "center", justifyContent: "center" },
  title: { ...typography.buttonSmall, fontSize: 15, lineHeight: 20, color: colors.ink },
});
