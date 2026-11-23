// Căutare (Figma: buildSearch2 + buildSearchEmpty): câmpul cu „Anulează”, filtre cu numărul
// de rezultate, rezultatele, căutările recente, „Populare acum” și starea „N-am găsit nimic”.
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { ArrowUpRight, BookOpen, CalendarDays, ChevronRight, Clock, Music, Play, Search, X } from "lucide-react-native";
import { useMemo, useState } from "react";
import { Keyboard, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { Chip } from "@/components/ui";
import { useKidAccess } from "@/context/kid-mode";
import { useMusicPlayer } from "@/context/music-player";
import { POPULAR, recentSearches, rememberSearch, ResultKind, search, SearchResult, SUGGESTIONS } from "@/data/search";
import { colors, spacing, tones, typography } from "@/theme";

const KINDS: { kind: ResultKind | "all"; label: string }[] = [
  { kind: "all", label: "Toate" },
  { kind: "story", label: "Povești" },
  { kind: "song", label: "Muzică" },
  { kind: "video", label: "Video" },
  { kind: "event", label: "Evenimente" },
];

const KIND_LABEL: Record<ResultKind, string> = { story: "Poveste", song: "Cântec", video: "Video", event: "Eveniment" };
const KIND_ICON = { story: BookOpen, song: Music, video: Play, event: CalendarDays };

export default function SearchScreen() {
  const params = useLocalSearchParams<{ kind?: ResultKind }>();
  const insets = useSafeAreaInsets();
  const music = useMusicPlayer();
  const recent = recentSearches.useValue();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<ResultKind | "all">(params.kind ?? "all");

  // În modul copil: doar ce a permis părintele (fără evenimente).
  const { kid, can } = useKidAccess();
  const allowedKind = (k: ResultKind) =>
    k === "event" ? !kid : can(k === "song" ? "music" : k === "story" ? "stories" : "video");
  const found = useMemo(() => search(query), [query]);
  const all = found.filter((r) => allowedKind(r.kind));
  const kinds = KINDS.filter((k) => k.kind === "all" || allowedKind(k.kind));
  const popular = POPULAR.filter((r) => allowedKind(r.kind));
  const results = kind === "all" ? all : all.filter((r) => r.kind === kind);
  const hasQuery = query.trim().length > 0;

  function open(r: SearchResult) {
    rememberSearch(query || r.title);
    Keyboard.dismiss();
    if (r.kind === "song") {
      const t = music.tracks.find((x) => String(x.id) === r.id);
      if (t) {
        music.playTrack(t);
        router.push("/player");
      }
    } else if (r.kind === "story") router.push({ pathname: "/poveste/[slug]", params: { slug: r.id } });
    else if (r.kind === "video") router.push({ pathname: "/video/[id]", params: { id: r.id } });
    else router.push({ pathname: "/eveniment/[slug]", params: { slug: r.id } });
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.searchRow}>
        <View style={styles.field}>
          <Search size={20} color={colors.ink} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={() => rememberSearch(query)}
            placeholder="Caută cântece, povești, video…"
            placeholderTextColor={colors.muted}
            autoFocus
            returnKeyType="search"
            autoCorrect={false}
            accessibilityLabel="Caută"
            style={[typography.body, styles.input]}
          />
          {hasQuery && (
            <Pressable
              onPress={() => setQuery("")}
              accessibilityRole="button"
              accessibilityLabel="Șterge textul"
              hitSlop={10}
              style={styles.clear}
            >
              <X size={14} color={colors.muted} strokeWidth={3} />
            </Pressable>
          )}
        </View>
        <Pressable onPress={() => router.back()} accessibilityRole="button" hitSlop={8}>
          <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.pinkText }]}>Anulează</Text>
        </Pressable>
      </View>

      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 28 }]}
      >
        {hasQuery && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.bleed}
            contentContainerStyle={styles.chips}
            keyboardShouldPersistTaps="handled"
          >
            {kinds.map((k) => {
              const n = k.kind === "all" ? all.length : all.filter((r) => r.kind === k.kind).length;
              return (
                <Chip
                  key={k.kind}
                  label={n ? `${k.label} · ${n}` : k.label}
                  active={kind === k.kind}
                  onPress={() => setKind(k.kind)}
                />
              );
            })}
          </ScrollView>
        )}

        {hasQuery && results.length > 0 && (
          <>
            <View style={styles.sectionRow}>
              <Text style={[typography.h2, { color: colors.ink }]}>Rezultate</Text>
              <Text style={[typography.label, { color: colors.muted }]}>{results.length}</Text>
            </View>
            <View style={{ gap: 8 }}>
              {results.map((r) => (
                <ResultRow key={`${r.kind}-${r.id}`} r={r} onPress={() => open(r)} />
              ))}
            </View>
          </>
        )}

        {hasQuery && results.length === 0 && (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Search size={46} color={colors.yellowDark} />
            </View>
            <Text style={styles.emptyTitle}>N-am găsit nimic pentru „{query.trim()}”</Text>
            <Text style={[typography.body, { color: colors.muted, textAlign: "center" }]}>
              Încearcă alt cuvânt sau caută după un personaj din Biblie, un cântec sau o temă, ca „curaj”.
            </Text>
            <View style={styles.suggestions}>
              {SUGGESTIONS.map((s) => (
                <Pressable key={s} onPress={() => setQuery(s)} accessibilityRole="button" style={styles.suggestion}>
                  <Text style={[typography.buttonSmall, { fontSize: 14, color: colors.pinkText }]}>{s}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        {!hasQuery && (
          <>
            {recent.length > 0 && (
              <>
                <View style={styles.sectionRow}>
                  <Text style={[typography.h2, { color: colors.ink }]}>Căutări recente</Text>
                  <Pressable onPress={() => recentSearches.set([])} accessibilityRole="button" hitSlop={10}>
                    <Text style={[typography.buttonSmall, { fontSize: 14, color: colors.pinkText }]}>Șterge</Text>
                  </Pressable>
                </View>
                <View style={styles.recent}>
                  {recent.map((t) => (
                    <Pressable key={t} onPress={() => setQuery(t)} accessibilityRole="button" style={styles.recentChip}>
                      <Clock size={14} color={colors.muted} />
                      <Text style={[typography.label, { color: colors.ink }]}>{t}</Text>
                    </Pressable>
                  ))}
                </View>
              </>
            )}

            <Text style={[typography.h2, { color: colors.ink }]}>Populare acum</Text>
            <View style={styles.popular}>
              {popular.map((r, i) => (
                <Pressable
                  key={r.id}
                  onPress={() => open(r)}
                  accessibilityRole="button"
                  accessibilityLabel={`${i + 1}. ${r.title}`}
                  style={({ pressed }) => [
                    styles.popRow,
                    i < popular.length - 1 && styles.divider,
                    pressed && { backgroundColor: colors.soft },
                  ]}
                >
                  <Text style={[typography.h1, { fontSize: 20, lineHeight: 24, color: colors.pink, width: 18 }]}>
                    {i + 1}
                  </Text>
                  <Text style={[typography.label, { fontSize: 15, color: colors.ink, flex: 1 }]}>{r.title}</Text>
                  <ArrowUpRight size={18} color={colors.muted} />
                </Pressable>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function ResultRow({ r, onPress }: { r: SearchResult; onPress: () => void }) {
  const t = tones[r.tone];
  const Icon = KIND_ICON[r.kind];
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${KIND_LABEL[r.kind]}: ${r.title}, ${r.meta}`}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.soft }]}
    >
      <View style={[styles.cover, r.kind === "video" && styles.coverWide, { backgroundColor: t.soft }]}>
        {r.image ? (
          <Image transition={250} source={r.image} style={StyleSheet.absoluteFill} contentFit="cover" />
        ) : (
          <Icon size={24} color={t.dark} />
        )}
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[typography.buttonSmall, { fontSize: 10, lineHeight: 13, letterSpacing: 0.5, color: t.dark }]}>
          {KIND_LABEL[r.kind].toUpperCase()}
        </Text>
        <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink }]} numberOfLines={1}>
          {r.title}
        </Text>
        <Text style={[typography.caption, { color: colors.muted }]} numberOfLines={1}>
          {r.meta}
        </Text>
      </View>
      <ChevronRight size={18} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: spacing.xl,
    paddingTop: 8,
    paddingBottom: 6,
  },
  field: {
    flex: 1,
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: colors.pink,
    backgroundColor: colors.paper,
  },
  input: { flex: 1, color: colors.ink, fontFamily: typography.label.fontFamily, fontSize: 16, paddingVertical: 8 },
  clear: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.soft,
    alignItems: "center",
    justifyContent: "center",
  },
  content: { paddingHorizontal: spacing.xl, paddingTop: 10, gap: 16 },
  bleed: { marginHorizontal: -spacing.xl },
  chips: { gap: spacing.sm, paddingHorizontal: spacing.xl, paddingVertical: 5 },
  sectionRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 10,
    borderRadius: 18,
    backgroundColor: colors.paper,
  },
  cover: {
    width: 56,
    height: 56,
    borderRadius: 14,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  coverWide: { width: 84, borderRadius: 12 },
  empty: { alignItems: "center", gap: 12, paddingTop: 40 },
  emptyIcon: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: colors.yellowSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  emptyTitle: { ...typography.display, fontSize: 24, lineHeight: 28, color: colors.ink, textAlign: "center" },
  suggestions: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8, marginTop: 4 },
  suggestion: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderRadius: 19,
    backgroundColor: colors.pinkSoft,
  },
  recent: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: -4 },
  recentChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 38,
    paddingHorizontal: 12,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.paper,
  },
  popular: { borderRadius: 20, paddingHorizontal: 6, paddingVertical: 4, backgroundColor: colors.paper, marginTop: -4 },
  popRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 10, paddingVertical: 12 },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.soft },
});
