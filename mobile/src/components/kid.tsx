// Modul copil: aceeași aplicație, cu acces restrâns. Aici sunt piesele lui:
// - KidStrip: timpul rămas și lacătul pentru părinte, fixe deasupra barei de taburi;
// - KidGuard: nu lasă copilul pe ecranele interzise și pune pauza peste tot când expiră timpul;
// - KidGate: „Doar pentru părinți”, un calcul simplu (Figma: buildKidGate).
import { router, usePathname } from "expo-router";
import { Clock, Lock } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { KidPause } from "@/components/kid-pause";
import { Button } from "@/components/ui";
import { kidAllows, timeLeftLabel, useKidMode } from "@/context/kid-mode";
import { useMusicPlayer } from "@/context/music-player";
import { colors, spacing, typography } from "@/theme";

/** Ieșirea din modul copil (după ce adultul a trecut verificarea): înapoi în Cont. */
export function exitKidMode(stop: () => void) {
  stop();
  if (router.canDismiss()) router.dismissAll();
  router.navigate("/cont");
}

/** Banda copilului: timpul rămas (cu bară) și lacătul pentru părinte. */
export function KidStrip() {
  const kid = useKidMode();
  const [hint, setHint] = useState(false);
  const limit = kid.settings.minutes ? kid.settings.minutes * 60 : null;
  const left = kid.remaining === null || !limit ? 1 : Math.min(1, kid.remaining / limit);
  const hold = kid.settings.exit === "hold";

  return (
    <View style={styles.strip}>
      <View style={styles.time} accessibilityLabel={timeLeftLabel(kid.remaining)}>
        <View style={styles.timeIcon}>
          <Clock size={15} color={colors.yellowDark} />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={[typography.buttonSmall, { fontSize: 13, lineHeight: 16, color: colors.ink }]} numberOfLines={1}>
            {hint ? "Părinte: ține apăsat lacătul 3 secunde" : timeLeftLabel(kid.remaining)}
          </Text>
          {kid.remaining !== null && !hint && (
            <View style={styles.bar}>
              <View style={[styles.barFill, { width: `${left * 100}%` }]} />
            </View>
          )}
        </View>
      </View>
      <Pressable
        onPress={() => (hold ? setHint((h) => !h) : router.push("/parinte-copil"))}
        onLongPress={() => hold && exitKidMode(kid.stop)}
        delayLongPress={3000}
        accessibilityRole="button"
        accessibilityLabel={hold ? "Părinte: ține apăsat 3 secunde ca să ieși" : "Părinte"}
        style={styles.lock}
      >
        <Lock size={18} color={colors.muted} />
      </Pressable>
    </View>
  );
}

/**
 * Stă peste toată aplicația. În modul copil:
 * - dacă se ajunge (din căutare, notificări, un link) pe un ecran interzis, se întoarce la Acasă;
 * - când expiră timpul, oprește muzica și arată ecranul de pauză; părintele poate adăuga 10 minute.
 */
export function KidGuard() {
  const kid = useKidMode();
  const music = useMusicPlayer();
  const path = usePathname();
  const allowed = kidAllows(path, kid.active, kid.settings);

  useEffect(() => {
    if (!allowed) router.replace("/acasa");
  }, [allowed]);

  const paused = kid.active && kid.timeUp;
  useEffect(() => {
    if (paused && music.playing) music.togglePlay();
  }, [paused, music]);

  if (!paused) return null;
  return <PauseOverlay onExtend={() => kid.extend(10)} />;
}

function PauseOverlay({ onExtend }: { onExtend: () => void }) {
  const [gate, setGate] = useState(false);
  return (
    <View style={StyleSheet.absoluteFill}>
      {gate ? (
        <SafeAreaView style={styles.gateScreen}>
          <KidGate purpose="mai adaugi 10 minute" onSuccess={onExtend} onCancel={() => setGate(false)} />
        </SafeAreaView>
      ) : (
        <KidPause onParent={() => setGate(true)} />
      )}
    </View>
  );
}

/** Un calcul simplu (ex. 7 + 5) și patru răspunsuri, dintre care unul corect, amestecate. */
function makeQuestion() {
  const a = 6 + Math.floor(Math.random() * 7); // 6–12
  const b = 4 + Math.floor(Math.random() * 6); // 4–9
  const right = a + b;
  const wrong = new Set<number>();
  while (wrong.size < 3) {
    const w = right + [-3, -2, -1, 1, 2, 3][Math.floor(Math.random() * 6)];
    if (w !== right && w > 0) wrong.add(w);
  }
  const answers = [right, ...wrong].sort(() => Math.random() - 0.5);
  return { a, b, right, answers };
}

/** Câte greșeli are voie cine încearcă; după a doua, se întoarce la modul copil. */
const MAX_MISTAKES = 2;

/**
 * „Doar pentru părinți”: un calcul simplu; răspunsul corect deblochează acțiunea.
 * După 2 greșeli apare un mesaj și ne întoarcem la modul copil; la următoarea
 * deschidere vine alt calcul.
 */
export function KidGate({
  onSuccess,
  onCancel,
  purpose,
}: {
  onSuccess: () => void;
  onCancel: () => void;
  purpose: string;
}) {
  // Întrebarea se alege o singură dată, la deschiderea ecranului.
  const [q] = useState(makeQuestion);
  const [wrongPick, setWrongPick] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const locked = mistakes >= MAX_MISTAKES;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Dacă ecranul se închide înainte de întoarcerea automată, n-o mai facem.
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function pick(n: number) {
    if (locked) return;
    if (n === q.right) return onSuccess();
    const count = mistakes + 1;
    setWrongPick(n);
    setMistakes(count);
    if (count >= MAX_MISTAKES) timer.current = setTimeout(onCancel, 1800);
  }

  return (
    <View style={styles.gate}>
      <View style={{ flex: 1 }} />
      <View style={styles.gateIcon}>
        <Lock size={34} color={colors.pinkText} />
      </View>
      <Text style={styles.gateTitle}>Doar pentru părinți</Text>
      <Text style={[typography.body, { color: colors.muted, textAlign: "center" }]}>
        Ca să {purpose}, alege răspunsul corect:
      </Text>
      <View style={styles.question}>
        <Text style={[typography.display, { fontSize: 40, lineHeight: 46, color: colors.ink }]}>
          {q.a} + {q.b} = ?
        </Text>
      </View>
      <View style={styles.answers}>
        {q.answers.map((n) => (
          <Pressable
            key={n}
            onPress={() => pick(n)}
            disabled={locked}
            accessibilityRole="button"
            accessibilityLabel={String(n)}
            style={[
              styles.answer,
              wrongPick === n && { borderColor: colors.pinkText, backgroundColor: colors.pinkSoft },
              locked && wrongPick !== n && { opacity: 0.5 },
            ]}
          >
            <Text style={[typography.display, { fontSize: 28, lineHeight: 34, color: colors.ink }]}>{n}</Text>
          </Pressable>
        ))}
      </View>
      <Text
        style={[
          typography.caption,
          { color: wrongPick !== null ? colors.pinkText : colors.muted, textAlign: "center" },
        ]}
      >
        {locked
          ? "Ai greșit de două ori. Ne întoarcem la modul copil…"
          : wrongPick !== null
            ? "Nu e corect. Mai ai o încercare."
            : "Ai două încercări. Întrebarea se schimbă de fiecare dată."}
      </Text>
      <View style={{ flex: 1 }} />
      <View style={{ alignSelf: "stretch" }}>
        <Button label="Înapoi la modul copil" variant="secondary" onPress={onCancel} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
  },
  time: {
    flex: 1,
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.paper,
  },
  timeIcon: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.yellowSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  bar: { height: 5, borderRadius: 3, backgroundColor: colors.soft, overflow: "hidden" },
  barFill: { height: 5, borderRadius: 3, backgroundColor: colors.yellow },
  lock: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  gateScreen: { flex: 1, backgroundColor: colors.warm },
  gate: { flex: 1, alignItems: "center", gap: 16, paddingHorizontal: 20, paddingBottom: 12 },
  gateIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.pinkSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  gateTitle: { ...typography.display, fontSize: 30, lineHeight: 34, color: colors.ink, textAlign: "center" },
  question: { paddingHorizontal: 28, paddingVertical: 14, borderRadius: 24, backgroundColor: colors.paper },
  answers: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
    alignSelf: "stretch",
  },
  answer: {
    width: "48.3%",
    minHeight: 72,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
});
