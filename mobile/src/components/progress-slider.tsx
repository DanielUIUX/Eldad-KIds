// Bara de progres a playerului mare: se poate trage cu degetul (seek), iar în timpul
// tragerii arată timpul la care vei ajunge (specificația, secțiunea 6).
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { formatTime } from "@/data/music";
import { colors, typography } from "@/theme";

type Props = {
  currentTime: number;
  duration: number;
  onSeek: (seconds: number) => void;
};

export function ProgressSlider({ currentTime, duration, onSeek }: Props) {
  const [width, setWidth] = useState(0);
  /** În timpul tragerii: poziția degetului (0–1). null = nu tragem. */
  const [drag, setDrag] = useState<number | null>(null);
  const ratioAt = (x: number) => (width > 0 ? Math.min(1, Math.max(0, x / width)) : 0);

  const ratio = drag ?? (duration > 0 ? Math.min(1, currentTime / duration) : 0);
  const shown = drag !== null ? drag * duration : currentTime;

  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel="Poziția în cântec"
      accessibilityValue={{ text: `${formatTime(shown)} din ${formatTime(duration)}` }}
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
      onAccessibilityAction={(e) => onSeek(currentTime + (e.nativeEvent.actionName === "increment" ? 10 : -10))}
    >
      {/* Bara preia atingerea direct (sistemul „responder” din React Native):
          apeși, tragi, iar la ridicarea degetului sărim în cântec. */}
      <View
        style={styles.bar}
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderTerminationRequest={() => false}
        onResponderGrant={(e) => setDrag(ratioAt(e.nativeEvent.locationX))}
        onResponderMove={(e) => setDrag(ratioAt(e.nativeEvent.locationX))}
        onResponderRelease={(e) => {
          onSeek(ratioAt(e.nativeEvent.locationX) * duration);
          setDrag(null);
        }}
        onResponderTerminate={() => setDrag(null)}
      >
        <View style={styles.track} pointerEvents="none" />
        <View style={[styles.fill, { width: `${ratio * 100}%` }]} pointerEvents="none" />
        <View style={[styles.knob, { left: `${ratio * 100}%` }, drag !== null && styles.knobActive]} pointerEvents="none" />
      </View>
      <View style={styles.times}>
        <Text style={styles.time}>{formatTime(shown)}</Text>
        <Text style={styles.time}>-{formatTime(Math.max(0, duration - shown))}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Zona de atingere e mai înaltă decât bara (32 px), ca să fie ușor de prins.
  bar: { height: 32, justifyContent: "center" },
  track: { height: 6, borderRadius: 3, backgroundColor: colors.border },
  fill: { position: "absolute", left: 0, height: 6, borderRadius: 3, backgroundColor: colors.pink },
  knob: {
    position: "absolute",
    width: 16,
    height: 16,
    marginLeft: -8,
    borderRadius: 8,
    backgroundColor: colors.pink,
    borderWidth: 3,
    borderColor: colors.paper,
  },
  knobActive: { width: 22, height: 22, marginLeft: -11, borderRadius: 11 },
  times: { flexDirection: "row", justifyContent: "space-between" },
  time: { ...typography.label, color: colors.muted },
});
