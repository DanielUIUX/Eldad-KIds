// Cont · Istoric activitate: ce s-a urmărit, ascultat și citit, când și cât timp.
// Filtrul „Modul copil” arată doar ce a făcut copilul în timpul lui alocat; „Toată familia”, tot.
// Datele stau doar pe acest telefon (ultimele 30 de zile) și se pot șterge oricând.
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { BookOpen, Clock, History, Music, Play, Smile, Trash2 } from "lucide-react-native";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

import { SubScreen } from "@/components/sub-screen";
import { Chip } from "@/components/ui";
import { useKidMode } from "@/context/kid-mode";
import { activity, ActivityEntry, ActivityKind, clearActivity, durationLabel } from "@/data/activity";
import { tracks } from "@/data/music";
import { keepHistory } from "@/data/preferences";
import { getStory } from "@/data/stories";
import { getVideo } from "@/data/videos";
import { colors, typography } from "@/theme";

type Filter = "kid" | "all";

const KINDS: Record<ActivityKind, { label: string; Icon: typeof Play; bg: string; fg: string }> = {
  video: { label: "Video", Icon: Play, bg: colors.violetSoft, fg: colors.violetDark },
  song: { label: "Muzică", Icon: Music, bg: colors.cyanSoft, fg: colors.cyanDark },
  story: { label: "Poveste", Icon: BookOpen, bg: colors.yellowSoft, fg: colors.yellowDark },
};

const MONTHS = ["ianuarie", "februarie", "martie", "aprilie", "mai", "iunie", "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie"];
const DAYS = ["Duminică", "Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă"];

function dayKey(ms: number) {
  const d = new Date(ms);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

/** „Azi”, „Ieri” sau „Luni, 23 noiembrie”. */
function dayLabel(ms: number, nowMs: number) {
  const now = new Date(nowMs);
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1).getTime();
  if (dayKey(ms) === dayKey(now.getTime())) return "Azi";
  if (dayKey(ms) === dayKey(yesterday)) return "Ieri";
  const d = new Date(ms);
  return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

function clock(ms: number) {
  const d = new Date(ms);
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
}

/** Coperta potrivită pentru fiecare rând (dacă o mai găsim). */
function coverOf(e: ActivityEntry) {
  if (e.kind === "video") return getVideo(e.ref)?.thumbnail;
  if (e.kind === "song") return tracks.find((t) => String(t.id) === e.ref)?.cover;
  return getStory(e.ref)?.image;
}

function open(e: ActivityEntry) {
  if (e.kind === "video" && getVideo(e.ref)) router.push({ pathname: "/video/[id]", params: { id: e.ref } });
  else if (e.kind === "story" && getStory(e.ref)) router.push({ pathname: "/poveste/[slug]", params: { slug: e.ref } });
  else if (e.kind === "song") router.push("/muzica");
}

export default function ActivityScreen() {
  const params = useLocalSearchParams<{ f?: string }>();
  const all = activity.useValue();
  const historyOn = keepHistory.useValue();
  const kid = useKidMode();
  const hasKid = all.some((e) => e.kid);
  // Ora deschiderii ecranului: „Azi” și „Ieri” se calculează față de ea.
  const [now] = useState(() => Date.now());
  const [filter, setFilter] = useState<Filter>(params.f === "all" || (!params.f && !hasKid) ? "all" : "kid");

  // Rândurile de sub 5 secunde (o atingere din greșeală) nu contează.
  const list = all.filter((e) => e.seconds >= 5 && (filter === "all" || e.kid));
  const today = list.filter((e) => dayKey(e.start) === dayKey(now));
  const total = (k: ActivityKind) => today.filter((e) => e.kind === k).reduce((s, e) => s + e.seconds, 0);
  const count = (k: ActivityKind) => new Set(today.filter((e) => e.kind === k).map((e) => e.ref)).size;
  const todaySeconds = today.reduce((s, e) => s + e.seconds, 0);

  // Grupele pe zile, în ordinea din listă (cele mai noi primele).
  const days: { label: string; items: ActivityEntry[] }[] = [];
  for (const e of list) {
    const label = dayLabel(e.start, now);
    const g = days[days.length - 1];
    if (g && g.label === label) g.items.push(e);
    else days.push({ label, items: [e] });
  }

  function askClear() {
    Alert.alert("Ștergi istoricul?", "Se șterge tot istoricul de pe acest telefon. Nu poate fi recuperat.", [
      { text: "Anulează", style: "cancel" },
      { text: "Șterge", style: "destructive", onPress: clearActivity },
    ]);
  }

  return (
    <SubScreen title="Istoric activitate">
      <View style={styles.filters}>
        <Chip label="Modul copil" active={filter === "kid"} onPress={() => setFilter("kid")} />
        <Chip label="Toată familia" active={filter === "all"} onPress={() => setFilter("all")} />
      </View>

      {!historyOn && (
        <View style={styles.notice}>
          <History size={18} color={colors.pinkText} />
          <Text style={[typography.body, styles.flex, { fontSize: 13, color: colors.ink }]}>
            Istoricul e oprit din Siguranță & confidențialitate, așa că activitatea nouă nu se mai notează.
          </Text>
        </View>
      )}

      {/* Rezumatul zilei */}
      <View style={styles.summary}>
        <View style={styles.summaryHead}>
          <Text style={[typography.cardTitle, { color: colors.ink }]}>Azi</Text>
          <Text style={[typography.label, { color: colors.muted }]}>{todaySeconds ? durationLabel(todaySeconds) : "nimic încă"}</Text>
        </View>
        <View style={styles.tiles}>
          {(Object.keys(KINDS) as ActivityKind[]).map((k) => {
            const { label, Icon, bg, fg } = KINDS[k];
            return (
              <View key={k} style={[styles.tile, { backgroundColor: bg }]}>
                <Icon size={18} color={fg} />
                <Text style={[typography.buttonSmall, { color: colors.ink }]}>{count(k)}</Text>
                <Text style={[typography.caption, { color: colors.ink }]}>{label}</Text>
                <Text style={[typography.caption, { color: colors.muted }]}>{total(k) ? durationLabel(total(k)) : "—"}</Text>
              </View>
            );
          })}
        </View>
        {filter === "kid" && (
          <View style={styles.kidClock}>
            <Smile size={16} color={colors.yellowDark} />
            <Text style={[typography.caption, styles.flex, { color: colors.ink }]}>
              {kid.settings.minutes === null
                ? `Timp în Modul copil azi: ${durationLabel(kid.used)} (fără limită)`
                : `Timp în Modul copil azi: ${durationLabel(kid.used)} din ${kid.settings.minutes} min`}
            </Text>
          </View>
        )}
      </View>

      {days.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Clock size={30} color={colors.muted} />
          </View>
          <Text style={[typography.cardTitle, { color: colors.ink, textAlign: "center" }]}>Încă nu e nimic aici</Text>
          <Text style={[typography.body, { color: colors.muted, textAlign: "center" }]}>
            {filter === "kid"
              ? "Când copilul folosește Modul copil, aici apar videoclipurile, cântecele și poveștile, cu ora și cât timp."
              : "Aici apar videoclipurile urmărite, cântecele ascultate și poveștile citite, cu ora și cât timp."}
          </Text>
        </View>
      ) : (
        days.map((d) => (
          <View key={d.label} style={styles.day}>
            <Text style={styles.dayLabel}>{d.label.toUpperCase()}</Text>
            <View style={styles.card}>
              {d.items.map((e, i) => {
                const { label, Icon, bg, fg } = KINDS[e.kind];
                const cover = coverOf(e);
                return (
                  <Pressable
                    key={e.id}
                    onPress={() => open(e)}
                    accessibilityRole="button"
                    accessibilityLabel={`${e.title}, ${label}, la ${clock(e.start)}, ${durationLabel(e.seconds)}`}
                    style={({ pressed }) => [styles.row, i < d.items.length - 1 && styles.divider, pressed && { backgroundColor: colors.soft }]}
                  >
                    <View style={[styles.cover, { backgroundColor: bg }]}>
                      {cover ? <Image source={cover} style={StyleSheet.absoluteFill} contentFit="cover" /> : <Icon size={20} color={fg} />}
                    </View>
                    <View style={styles.flex}>
                      <Text style={[typography.label, { color: colors.ink }]} numberOfLines={1}>
                        {e.title}
                      </Text>
                      <Text style={[typography.caption, { color: colors.muted }]} numberOfLines={1}>
                        {`${e.detail ? `${label} ${e.detail.toLowerCase()}` : label} · ${clock(e.start)}`}
                      </Text>
                    </View>
                    <View style={styles.right}>
                      <Text style={[typography.label, { color: colors.ink }]}>{durationLabel(e.seconds)}</Text>
                      {filter === "all" && e.kid && (
                        <View style={styles.kidBadge}>
                          <Text style={styles.kidBadgeText}>Copil</Text>
                        </View>
                      )}
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))
      )}

      <Text style={[typography.caption, { color: colors.muted, textAlign: "center" }]}>
        Istoricul stă doar pe acest telefon, ultimele 30 de zile.
      </Text>
      {all.length > 0 && (
        <Pressable onPress={askClear} accessibilityRole="button" style={({ pressed }) => [styles.clear, pressed && { opacity: 0.6 }]}>
          <Trash2 size={16} color={colors.pinkText} />
          <Text style={[typography.buttonSmall, { color: colors.pinkText }]}>Șterge istoricul</Text>
        </Pressable>
      )}
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  filters: { flexDirection: "row", gap: 8 },
  notice: { flexDirection: "row", gap: 10, alignItems: "center", backgroundColor: colors.pinkSoft, borderRadius: 16, padding: 12 },
  summary: { backgroundColor: colors.paper, borderRadius: 22, padding: 14, gap: 12 },
  summaryHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  tiles: { flexDirection: "row", gap: 8 },
  tile: { flex: 1, borderRadius: 16, padding: 10, gap: 2 },
  kidClock: { flexDirection: "row", gap: 8, alignItems: "center", backgroundColor: colors.yellowSoft, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 8 },
  empty: { alignItems: "center", gap: 10, paddingVertical: 28, paddingHorizontal: 12 },
  emptyIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.soft, alignItems: "center", justifyContent: "center" },
  day: { gap: 8 },
  dayLabel: { ...typography.caption, fontFamily: typography.buttonSmall.fontFamily, color: colors.muted, letterSpacing: 0.5 },
  card: { backgroundColor: colors.paper, borderRadius: 22, paddingHorizontal: 6, paddingVertical: 4 },
  row: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 8, paddingVertical: 10, borderRadius: 16 },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.soft },
  cover: { width: 48, height: 48, borderRadius: 12, overflow: "hidden", alignItems: "center", justifyContent: "center" },
  right: { alignItems: "flex-end", gap: 4 },
  kidBadge: { backgroundColor: colors.yellowSoft, borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  kidBadgeText: { ...typography.caption, fontSize: 11, color: colors.yellowDark },
  clear: { flexDirection: "row", gap: 8, alignItems: "center", justifyContent: "center", paddingVertical: 12, minHeight: 44 },
});
