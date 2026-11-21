// Bucăți comune pentru ecranele de cont (Login, Register, Resetare parolă, Cont creat).
// Valorile sunt cele din pluginul Figma: authHead, socialBtns, authBlobs, confetti.
import { Apple, ShieldCheck } from "lucide-react-native";
import { Alert, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

import { Button, Logo, TopBar } from "@/components/ui";
import { colors, typography } from "@/theme";

function comingSoon(provider: string) {
  Alert.alert(`Continuă cu ${provider}`, "Conectarea cu contul de " + provider + " vine odată cu conturile reale.");
}

/** Sigla Google, în culorile ei. */
function GoogleIcon({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <Path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <Path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <Path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </Svg>
  );
}

/** Titlul mare al ecranului și explicația de sub el. */
export function AuthHead({ title, sub }: { title: string; sub: string }) {
  return (
    <View style={styles.head}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.sub}>{sub}</Text>
    </View>
  );
}

/** Bara de sus a ecranelor de cont: Înapoi (cerc alb) și logoul de 96 px. */
export function AuthTopBar({ onBack }: { onBack?: () => void }) {
  return <TopBar center={<Logo width={96} />} onBack={onBack} />;
}

export function SocialButtons() {
  return (
    <View style={styles.socialBlock}>
      <View style={styles.social}>
        <Button
          label="Continuă cu Google"
          variant="secondary"
          icon={<GoogleIcon />}
          onPress={() => comingSoon("Google")}
        />
        <Button
          label="Continuă cu Apple"
          variant="dark"
          icon={<Apple size={20} color={colors.white} fill={colors.white} />}
          onPress={() => comingSoon("Apple")}
        />
      </View>
      <View style={styles.or}>
        <View style={styles.line} />
        <Text style={styles.orText}>sau cu email</Text>
        <View style={styles.line} />
      </View>
    </View>
  );
}

export function SafetyNote({ text }: { text: string }) {
  return (
    <View style={styles.note}>
      <ShieldCheck size={18} color={colors.cyanDark} />
      <Text style={styles.noteText}>{text}</Text>
    </View>
  );
}

/** Cercurile mari, colorate, din fundal (Resetare parolă, Link trimis). */
export function AuthBlobs() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <View style={[styles.blob, { width: 300, height: 300, top: -120, left: -140, backgroundColor: colors.pinkSoft }]} />
      <View style={[styles.blob, { width: 220, height: 220, top: 40, right: -80, backgroundColor: colors.cyanSoft }]} />
      <View style={[styles.blob, { width: 160, height: 160, top: "66%", right: -60, backgroundColor: colors.yellowSoft }]} />
    </View>
  );
}

const CONFETTI: { x: `${number}%`; y: number; color: string; d: number }[] = [
  { x: "4%", y: 96, color: colors.pink, d: 10 },
  { x: "92%", y: 120, color: colors.cyan, d: 12 },
  { x: "2%", y: 470, color: colors.yellow, d: 8 },
  { x: "95%", y: 500, color: colors.violet, d: 10 },
  { x: "51%", y: 60, color: colors.yellow, d: 7 },
  { x: "94%", y: 300, color: colors.pink, d: 6 },
];

/** Bulinele de sărbătoare din fundal (Cont creat, Link trimis). */
export function Confetti() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {CONFETTI.map((c, i) => (
        <View
          key={i}
          style={[styles.blob, { left: c.x, top: c.y, width: c.d, height: c.d, backgroundColor: c.color }]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  head: { gap: 6 },
  title: { ...typography.display, fontSize: 32, lineHeight: 34, color: colors.ink },
  sub: { ...typography.body, fontSize: 15, lineHeight: 22, color: colors.muted },
  socialBlock: { gap: 20 },
  social: { gap: 10 },
  or: { flexDirection: "row", alignItems: "center", gap: 12 },
  orText: { ...typography.label, fontSize: 13, color: colors.muted },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  note: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: colors.cyanSoft,
  },
  noteText: { ...typography.body, fontSize: 13, lineHeight: 18, color: colors.ink, flex: 1 },
  blob: { position: "absolute", borderRadius: 999 },
});
