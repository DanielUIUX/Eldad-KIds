// Alegerea povestitorului în „Ascultă” (butonul din dreapta sus): fiecare poveste are mai multe
// înregistrări (Celine, Leo…). Alegerea rămâne aceeași și la celelalte povești.
import { AudioLines } from "lucide-react-native";

import { Sheet, SheetChoice, SheetNote } from "@/components/sheet";
import { RoundButton } from "@/components/story/shared";
import type { StoryAudio } from "@/data/stories";
import { colors } from "@/theme";

/** Cum sună fiecare povestitor (după cheia vocii). */
const ABOUT: Record<string, string> = {
  celine: "Voce feminină",
  leo: "Voce masculină",
};

const minutes = (v: StoryAudio) => (v.seconds ? `${Math.max(1, Math.round(v.seconds / 60))} min` : null);

export function VoiceSheet({
  visible,
  voices,
  selectedId,
  onSelect,
  onClose,
}: {
  visible: boolean;
  voices: StoryAudio[];
  selectedId: string | undefined;
  onSelect: (id: string) => void;
  onClose: () => void;
}) {
  return (
    <Sheet visible={visible} onClose={onClose} title="Cine povestește?" sub="Alege vocea care îți place">
      {voices.map((v) => (
        <SheetChoice
          key={v.id}
          label={v.name}
          sub={[ABOUT[v.id], minutes(v)].filter(Boolean).join(" · ")}
          selected={v.id === selectedId}
          onPress={() => {
            onSelect(v.id);
            onClose();
          }}
        />
      ))}
      <SheetNote>Povestea continuă de la aceeași pagină, cu vocea nouă.</SheetNote>
    </Sheet>
  );
}

/** Butonul rotund din dreapta sus: iconița de voce; numele povestitorului se aude la cititorul de ecran. */
export function VoiceButton({ voice, onPress }: { voice: StoryAudio; onPress: () => void }) {
  return (
    <RoundButton label={`Povestitor: ${voice.name}. Schimbă vocea`} onPress={onPress}>
      <AudioLines size={22} color={colors.ink} />
    </RoundButton>
  );
}
