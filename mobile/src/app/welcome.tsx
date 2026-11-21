// Onboarding (Figma: „01 Welcome”, „Onboarding 2 · Povești”, „Onboarding 3 · Comunitate”;
// valorile sunt cele din pluginul Figma, funcția onboard2).
// Trei pași prin care treci cu săgețile de jos sau glisând. Butoanele de cont apar doar pe
// ultimul pas; „Explorează fără cont” rămâne sus pe toți pașii.
import { router } from "expo-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Headphones,
  Heart,
  type LucideIcon,
  Music,
  Play,
  Star,
  Users,
} from "lucide-react-native";
import { type ComponentRef, useRef, useState } from "react";
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button, Logo } from "@/components/ui";
import { useSession } from "@/context/session";
import { colors, type Tone, tones, typography } from "@/theme";

type Bubble = { tone: Tone; Icon: LucideIcon; size: number; rotate: string };

const STEPS: { title: string; sub: string; logo: number; bubbles: Bubble[]; facts?: boolean }[] = [
  {
    title: "Cântece, povești și video despre Isus",
    sub: "Un loc sigur pentru copii, administrat de părinți.",
    logo: 230,
    facts: true,
    bubbles: [
      { tone: "cyan", Icon: Music, size: 84, rotate: "-8deg" },
      { tone: "yellow", Icon: BookOpen, size: 108, rotate: "0deg" },
      { tone: "violet", Icon: Play, size: 84, rotate: "8deg" },
    ],
  },
  {
    title: "Povești de citit și de ascultat",
    sub: "Povești biblice pe înțelesul copiilor, cu întrebări pentru discuția în familie.",
    logo: 170,
    bubbles: [
      { tone: "yellow", Icon: BookOpen, size: 84, rotate: "-8deg" },
      { tone: "violet", Icon: Heart, size: 108, rotate: "0deg" },
      { tone: "cyan", Icon: Headphones, size: 84, rotate: "8deg" },
    ],
  },
  {
    title: "O comunitate pentru părinți",
    sub: "Resurse pentru acasă, evenimente și tabere, într-o comunitate WhatsApp doar pentru părinți.",
    logo: 170,
    bubbles: [
      { tone: "pink", Icon: Users, size: 84, rotate: "-8deg" },
      { tone: "violet", Icon: CalendarDays, size: 108, rotate: "0deg" },
      { tone: "yellow", Icon: Star, size: 84, rotate: "8deg" },
    ],
  },
];

const FACTS: { label: string; tone: Tone }[] = [
  { label: "11 cântece", tone: "cyan" },
  { label: "6 povești", tone: "yellow" },
  { label: "4 video", tone: "violet" },
];

const LAST = STEPS.length - 1;

export default function Welcome() {
  const { explore } = useSession();
  const { width } = useWindowDimensions();
  const pager = useRef<ComponentRef<typeof ScrollView>>(null);
  const [step, setStep] = useState(0);

  const goTo = (i: number) => {
    const next = Math.max(0, Math.min(LAST, i));
    pager.current?.scrollTo({ x: next * width, animated: true });
    setStep(next);
  };
  // Glisarea cu degetul: pasul e pagina la care s-a oprit.
  const onSwiped = (e: NativeSyntheticEvent<NativeScrollEvent>) =>
    setStep(Math.round(e.nativeEvent.contentOffset.x / width));

  return (
    <View style={styles.screen}>
      {/* Cercurile colorate din fundal (Figma: authBlobs) */}
      <View style={[styles.blob, { backgroundColor: colors.pinkSoft, width: 300, height: 300, top: -120, left: -140 }]} />
      <View style={[styles.blob, { backgroundColor: colors.cyanSoft, width: 220, height: 220, top: 40, right: -80 }]} />
      <View style={[styles.blob, { backgroundColor: colors.yellowSoft, width: 160, height: 160, top: "66%", right: -60 }]} />

      <SafeAreaView style={styles.flex}>
        {/* Sus: Înapoi (de la pasul 2) și „Explorează fără cont” */}
        <View style={styles.top}>
          {step > 0 ? (
            <Pressable
              onPress={() => goTo(step - 1)}
              accessibilityRole="button"
              accessibilityLabel="Pasul anterior"
              style={({ pressed }) => [styles.round, pressed && { backgroundColor: colors.soft }]}
            >
              <ArrowLeft size={22} color={colors.ink} />
            </Pressable>
          ) : (
            <View />
          )}
          <Pressable
            onPress={() => {
              explore();
              router.replace("/acasa");
            }}
            accessibilityRole="button"
            style={({ pressed }) => [styles.skip, pressed && { backgroundColor: colors.soft }]}
          >
            <Text style={styles.skipText}>Explorează fără cont</Text>
          </Pressable>
        </View>

        {/* Pașii: se trece cu săgețile sau glisând */}
        <ScrollView
          ref={pager}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onSwiped}
          style={styles.flex}
          bounces={false}
        >
          {STEPS.map((s) => (
            <View key={s.title} style={[styles.page, { width }]} accessible accessibilityLabel={`${s.title}. ${s.sub}`}>
              <Logo width={s.logo} />
              <View style={styles.bubbles} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                {s.bubbles.map(({ tone, Icon, size, rotate }, k) => (
                  <View
                    key={k}
                    style={[
                      styles.bubble,
                      {
                        width: size + 8,
                        height: size + 8,
                        borderRadius: size / 3 + 4,
                        backgroundColor: tones[tone].soft,
                        transform: [{ rotate }],
                      },
                    ]}
                  >
                    <Icon
                      size={size * 0.45}
                      color={tones[tone].dark}
                      fill={Icon === Play ? tones[tone].dark : "transparent"}
                    />
                  </View>
                ))}
              </View>
              <View style={styles.copy}>
                <Text style={styles.title}>{s.title}</Text>
                <Text style={styles.sub}>{s.sub}</Text>
                {s.facts && (
                  <View style={styles.facts}>
                    {FACTS.map((f) => (
                      <View key={f.label} style={[styles.fact, { backgroundColor: tones[f.tone].soft }]}>
                        <Text style={[styles.factText, { color: tones[f.tone].dark }]}>{f.label}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Punctele: la ce pas ești */}
        <View style={styles.dots} accessibilityLabel={`Pasul ${step + 1} din ${STEPS.length}`}>
          {STEPS.map((s, i) => (
            <View key={s.title} style={[styles.dot, i === step && styles.dotActive]} />
          ))}
        </View>

        {/* Jos: săgeți pe primii pași, butoanele de cont pe ultimul */}
        <View style={styles.bottom}>
          {step < LAST ? (
            <View style={styles.arrows}>
              {step > 0 ? (
                <Pressable
                  onPress={() => goTo(step - 1)}
                  accessibilityRole="button"
                  accessibilityLabel="Pasul anterior"
                  style={({ pressed }) => [styles.arrow, styles.arrowBack, pressed && { backgroundColor: colors.soft }]}
                >
                  <ArrowLeft size={24} color={colors.ink} />
                </Pressable>
              ) : (
                <View style={styles.arrowSpace} />
              )}
              <Pressable
                onPress={() => goTo(step + 1)}
                accessibilityRole="button"
                accessibilityLabel="Pasul următor"
                style={({ pressed }) => [
                  styles.arrow,
                  styles.arrowNext,
                  pressed && { backgroundColor: colors.pinkText, transform: [{ scale: 0.96 }] },
                ]}
              >
                <ArrowRight size={26} color={colors.white} />
              </Pressable>
            </View>
          ) : (
            <View style={styles.actions}>
              <Button label="Creează cont de părinte" onPress={() => router.push("/register")} />
              <Button label="Am deja cont" variant="secondary" onPress={() => router.push("/login")} />
              <Text style={styles.legal}>Continuând, ești de acord cu Termenii și Politica de confidențialitate.</Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm, overflow: "hidden" },
  flex: { flex: 1 },
  blob: { position: "absolute", borderRadius: 999 },
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 44,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  skip: {
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.paper,
  },
  skipText: { ...typography.buttonSmall, fontSize: 14, lineHeight: 19, color: colors.pinkText },
  page: { alignItems: "center", justifyContent: "center", gap: 18, paddingHorizontal: 20 },
  bubbles: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 14 },
  bubble: { alignItems: "center", justifyContent: "center", borderWidth: 4, borderColor: colors.paper },
  copy: { alignSelf: "stretch", gap: 10 },
  title: { ...typography.display, fontSize: 32, lineHeight: 34, color: colors.ink, textAlign: "center" },
  sub: { ...typography.body, fontSize: 16, lineHeight: 23, color: colors.muted, textAlign: "center" },
  facts: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8 },
  fact: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5 },
  factText: { ...typography.buttonSmall, fontSize: 12, lineHeight: 16 },
  dots: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 14 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border },
  dotActive: { width: 24, backgroundColor: colors.pink },
  // Aceeași înălțime pe toți pașii, ca pagina să nu sară când apar butoanele.
  bottom: { minHeight: 172, justifyContent: "flex-end", paddingHorizontal: 20, paddingBottom: 14 },
  arrows: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  arrow: { width: 60, height: 60, borderRadius: 30, alignItems: "center", justifyContent: "center" },
  arrowSpace: { width: 60, height: 60 },
  arrowBack: { backgroundColor: colors.paper, borderWidth: 1.5, borderColor: colors.border },
  arrowNext: { backgroundColor: colors.pink },
  actions: { gap: 12 },
  legal: { ...typography.caption, fontSize: 12, lineHeight: 16, color: colors.muted, textAlign: "center" },
});
