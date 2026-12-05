// Modul copil · Setare (Figma: buildKidSetup): ce vede copilul, timp de ecran pe zi,
// cum se iese și „Pornește modul copil”.
import { router } from "expo-router";
import { ArrowUpRight, BookOpen, Check, History, Music, Play, ShoppingBag, Smile } from "lucide-react-native";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

import { SettingRow, SettingsGroup } from "@/components/settings";
import { SubScreen } from "@/components/sub-screen";
import { Button } from "@/components/ui";
import { KidSettings, useKidMode } from "@/context/kid-mode";
import { colors, typography } from "@/theme";

const TIMES: { label: string; minutes: number | null }[] = [
  { label: "15 min", minutes: 15 },
  { label: "30 min", minutes: 30 },
  { label: "45 min", minutes: 45 },
  { label: "1 oră", minutes: 60 },
  { label: "Fără limită", minutes: null },
];

export default function KidSetup() {
  const kid = useKidMode();
  const [s, setS] = useState<KidSettings>(kid.settings);
  const set = <K extends keyof KidSettings>(k: K, v: KidSettings[K]) => setS((x) => ({ ...x, [k]: v }));

  function startKidMode() {
    if (!s.music && !s.video && !s.stories) {
      Alert.alert("Modul copil", "Alege cel puțin o secțiune pe care o vede copilul.");
      return;
    }
    kid.start(s);
    // Aceeași aplicație, doar cu acces restrâns: copilul pornește de pe Acasă.
    router.dismissAll();
    router.navigate("/acasa");
  }

  return (
    <SubScreen title="Modul copil" footer={<Button label="Pornește modul copil" onPress={startKidMode} />}>
      <View style={styles.hero}>
        <View style={styles.heroIcon}>
          <Smile size={30} color={colors.yellowDark} />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={[typography.h1, { fontSize: 19, lineHeight: 22, color: colors.ink }]}>
            Aceeași aplicație, cu acces restrâns
          </Text>
          <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.ink }]}>
            Copilul vede doar ce alegi mai jos. Fără Cont, Shop, evenimente, linkuri externe sau setări.
          </Text>
        </View>
      </View>

      <SettingsGroup title="Ce a făcut copilul">
        <SettingRow
          Icon={History}
          label="Istoric activitate"
          sub="Video, muzică și povești din Modul copil, cu ora și cât timp"
          bg={colors.violetSoft}
          fg={colors.violetDark}
          onPress={() => router.push({ pathname: "/cont/activitate", params: { f: "kid" } })}
          last
        />
      </SettingsGroup>

      <SettingsGroup title="Ce vede copilul">
        <SettingRow
          Icon={Music}
          label="Muzică"
          bg={colors.cyanSoft}
          fg={colors.cyanDark}
          right={{ toggle: s.music, onChange: (v) => set("music", v) }}
        />
        <SettingRow
          Icon={Play}
          label="Video"
          bg={colors.violetSoft}
          fg={colors.violetDark}
          right={{ toggle: s.video, onChange: (v) => set("video", v) }}
        />
        <SettingRow
          Icon={BookOpen}
          label="Povești"
          bg={colors.yellowSoft}
          fg={colors.yellowDark}
          right={{ toggle: s.stories, onChange: (v) => set("stories", v) }}
        />
        <SettingRow
          Icon={ShoppingBag}
          label="Shop Kids"
          sub="Mereu ascuns în modul copil"
          fg={colors.muted}
          right="none"
        />
        <SettingRow
          Icon={ArrowUpRight}
          label="Linkuri spre YouTube"
          sub="Copilul nu poate ieși din aplicație"
          fg={colors.muted}
          right="none"
          last
        />
      </SettingsGroup>

      <View style={{ gap: 10 }}>
        <Text style={[typography.h2, { color: colors.ink }]}>Timp de ecran pe zi</Text>
        <View style={styles.times}>
          {TIMES.map((t) => {
            const on = s.minutes === t.minutes;
            return (
              <Pressable
                key={t.label}
                onPress={() => set("minutes", t.minutes)}
                accessibilityRole="radio"
                accessibilityState={{ selected: on }}
                style={[styles.time, on ? styles.timeOn : null]}
              >
                <Text style={[typography.buttonSmall, { fontSize: 14, color: on ? colors.pinkText : colors.ink }]}>
                  {t.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={[typography.body, { fontSize: 13, color: colors.muted }]}>
          La final apare un ecran de pauză, blând, nu o oprire bruscă.
        </Text>
      </View>

      <View style={{ gap: 10 }}>
        <Text style={[typography.h2, { color: colors.ink }]}>Cum ieși din modul copil</Text>
        <ExitOption
          on={s.exit === "math"}
          onPress={() => set("exit", "math")}
          title="Întrebare pentru adult"
          sub="Un calcul simplu, ușor pentru părinte, greu pentru cei mici."
        />
        <ExitOption
          on={s.exit === "hold"}
          onPress={() => set("exit", "hold")}
          title="Ține apăsat 3 secunde"
          sub="Pe lacătul de lângă timpul rămas, jos pe ecran."
        />
      </View>
    </SubScreen>
  );
}

function ExitOption({ on, onPress, title, sub }: { on: boolean; onPress: () => void; title: string; sub: string }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected: on }}
      style={[styles.option, { borderColor: on ? colors.pink : colors.border, borderWidth: on ? 2 : 1.5 }]}
    >
      <View style={[styles.radio, { borderColor: on ? colors.pink : colors.border }]}>
        {on && <View style={styles.radioDot} />}
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[typography.buttonSmall, { fontSize: 15, color: colors.ink }]}>{title}</Text>
        <Text style={[typography.caption, { color: colors.muted }]}>{sub}</Text>
      </View>
      {on && <Check size={18} color={colors.pink} strokeWidth={3} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderRadius: 24,
    backgroundColor: colors.yellowSoft,
  },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  times: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  time: {
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.paper,
  },
  timeOn: { borderWidth: 2, borderColor: colors.pink, backgroundColor: colors.pinkSoft },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 18,
    backgroundColor: colors.paper,
  },
  radio: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  radioDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.pink },
});
