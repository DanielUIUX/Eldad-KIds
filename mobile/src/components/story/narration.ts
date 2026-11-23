// Cine citește povestea în „Ascultă”. Două variante, cu aceleași comenzi:
//
// 1. Înregistrare (una din `story.voices`, aleasă de copil): voce AI generată sau un om care citește, fișier din CMS.
//    Textul evidențiat urmează timpul din fișier: după `sentenceStarts` (secunda la care începe
//    fiecare propoziție, dacă CMS-ul le are) sau, altfel, estimat după lungimea propozițiilor.
// 2. Vocea telefonului (text în vorbire), când povestea nu are încă înregistrare.
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import * as Speech from "expo-speech";
import { useEffect, useMemo, useRef, useState } from "react";

import type { StoryAudio } from "@/data/stories";

export type Sentence = { paragraph: number; text: string };

export type Narration = {
  index: number;
  playing: boolean;
  elapsed: number;
  total: number;
  toggle: () => void;
  step: (delta: number) => void;
};

/** Împarte povestea în propoziții, ținând minte din ce paragraf (pagină) vine fiecare. */
export function toSentences(paragraphs: string[]): Sentence[] {
  return paragraphs.flatMap((p, paragraph) =>
    (p.match(/[^.!?»]+[.!?]+[»”"]?\s*/g) ?? [p]).map((text) => ({ paragraph, text: text.trim() })).filter((s) => s.text),
  );
}

/** Cât durează aproximativ citirea unui text de către vocea telefonului (secunde). */
const secondsFor = (text: string, rate: number) => text.length / (14 * rate);

/** Vocea telefonului: citește propoziție cu propoziție. */
export function useDeviceVoice(
  sentences: Sentence[],
  startIndex: number,
  rate: number,
  enabled: boolean,
  onStart: () => void,
): Narration {
  const [index, setIndex] = useState(startIndex);
  const [playing, setPlaying] = useState(false);

  const total = useMemo(() => sentences.reduce((t, s) => t + secondsFor(s.text, rate), 0), [sentences, rate]);
  const elapsed = useMemo(
    () => sentences.slice(0, index).reduce((t, s) => t + secondsFor(s.text, rate), 0),
    [sentences, index, rate],
  );

  // Cât timp e pornită, citește propoziția curentă; când termină, trece la următoarea.
  // La orice schimbare (propoziție, viteză, ieșire din ecran), citirea veche se oprește
  // (`cancelled`), ca un „gata” întârziat să nu sară peste propoziții.
  useEffect(() => {
    if (!enabled || !playing) return;
    let cancelled = false;
    Speech.speak(sentences[index].text, {
      language: "ro-RO",
      rate,
      onDone: () => {
        if (cancelled) return;
        if (index + 1 < sentences.length) setIndex(index + 1);
        else setPlaying(false);
      },
      onError: () => {
        if (!cancelled) setPlaying(false);
      },
    });
    return () => {
      cancelled = true;
      Speech.stop();
    };
  }, [enabled, playing, index, rate, sentences]);

  return {
    index,
    playing,
    elapsed,
    total,
    toggle: () => {
      if (playing) {
        // Android nu poate pune vocea pe pauză: o oprim și reluăm de la aceeași propoziție.
        setPlaying(false);
        return;
      }
      onStart();
      if (index >= sentences.length - 1) setIndex(0);
      setPlaying(true);
    },
    step: (delta) => setIndex((i) => Math.max(0, Math.min(sentences.length - 1, i + delta))),
  };
}

/** Înregistrarea (AI sau om): un fișier audio, cu textul sincronizat după timp. */
export function useRecordedVoice(
  audio: StoryAudio | undefined,
  sentences: Sentence[],
  startIndex: number,
  rate: number,
  onStart: () => void,
  /** Pornește singură după încărcare (când copilul a schimbat vocea în timp ce asculta). */
  autoPlay = false,
): Narration {
  const player = useAudioPlayer(audio?.src ?? null, { updateInterval: 250 });
  const status = useAudioPlayerStatus(player);
  const total = status.duration || 0;

  // Secunda la care începe fiecare propoziție.
  const starts = useMemo(() => {
    if (audio?.sentenceStarts?.length === sentences.length) return audio.sentenceStarts;
    const chars = sentences.map((s) => s.text.length);
    const sum = chars.reduce((a, b) => a + b, 0) || 1;
    let acc = 0;
    return chars.map((c) => {
      const t = (acc / sum) * total;
      acc += c;
      return t;
    });
  }, [audio, sentences, total]);

  // Propoziția care se aude acum = ultima care a început înainte de secunda curentă.
  let index = 0;
  for (let i = 0; i < starts.length; i++) if (starts[i] <= status.currentTime + 0.05) index = i;

  useEffect(() => {
    player.setPlaybackRate(rate);
  }, [player, rate]);

  // La prima încărcare sare la pagina de unde ai venit din „Citește”.
  const didSeek = useRef(false);
  useEffect(() => {
    if (!audio || didSeek.current || !status.isLoaded || !total) return;
    didSeek.current = true;
    const seek = startIndex > 0 ? player.seekTo(starts[startIndex] ?? 0) : Promise.resolve();
    seek.catch(() => {}).then(() => {
      if (autoPlay) player.play();
    });
  }, [audio, status.isLoaded, total, startIndex, starts, player, autoPlay]);

  return {
    index,
    playing: status.playing,
    elapsed: status.currentTime,
    total,
    toggle: () => {
      if (status.playing) {
        player.pause();
        return;
      }
      onStart();
      if (total && status.currentTime >= total - 0.5) player.seekTo(0).catch(() => {});
      player.play();
    },
    step: (delta) => {
      const i = Math.max(0, Math.min(sentences.length - 1, index + delta));
      player.seekTo(starts[i] ?? 0).catch(() => {});
    },
  };
}
