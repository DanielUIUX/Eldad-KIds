"use client";

// Cititorul poveștii: „Citește” (text) și „Ascultă” (vocea Celine sau Leo, ca în aplicație),
// cu propoziția care se aude evidențiată în text. Un clic pe o propoziție sare acolo.
// Poveștile fără înregistrare sunt citite de vocea browserului.
import {
  BookOpen,
  Headphones,
  Minus,
  Pause,
  Play,
  Plus,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { StoryItem } from "@/data/stories";
import {
  formatTime,
  pickVoice,
  sentenceStarts,
  toSentences,
  type Sentence,
} from "@/lib/story-narration";
import styles from "@/app/povesti/[slug]/StoryDetail.module.css";

type ReaderMode = "citeste" | "asculta";

/** Vocea aleasă rămâne aceeași la toate poveștile (ca în aplicație). */
const VOICE_KEY = "eldad-kids:voce-poveste";
const RATES = [0.85, 1, 1.15];
const VOICE_EVENT = "eldad-kids:voce-schimbata";

function readVoice() {
  try {
    return window.localStorage.getItem(VOICE_KEY);
  } catch {
    return null; // fără localStorage: rămâne prima voce
  }
}

function saveVoice(id: string) {
  try {
    window.localStorage.setItem(VOICE_KEY, id);
  } catch {
    // nu contează: alegerea ține doar până la închiderea paginii
  }
  window.dispatchEvent(new Event(VOICE_EVENT));
}

function subscribeVoice(onChange: () => void) {
  window.addEventListener(VOICE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(VOICE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

const noSubscribe = () => () => {};

type Narration = {
  index: number;
  playing: boolean;
  elapsed: number;
  total: number;
  ready: boolean;
  play: () => void;
  pause: () => void;
  jumpTo: (sentence: number) => void;
  seek: (seconds: number) => void;
};

/** Înregistrarea: un fișier audio, cu textul sincronizat după `sentenceStarts`. */
function useRecordedVoice(
  src: string | undefined,
  starts: (total: number) => number[],
  rate: number,
): Narration {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  // Fiecare valoare ține minte fișierul de care ține; la schimbarea vocii pornesc de la zero.
  const [state, setState] = useState({ src: "", playing: false, elapsed: 0, total: 0 });
  const current = state.src === src ? state : { src: "", playing: false, elapsed: 0, total: 0 };
  const { playing, elapsed, total } = current;
  const ready = current.src !== "" && total > 0;
  const setPlaying = (value: boolean) => setState((st) => ({ ...st, playing: value }));
  const setElapsed = (value: number) => setState((st) => ({ ...st, elapsed: value }));

  useEffect(() => {
    if (!src) return;
    const audio = new Audio(src);
    audio.preload = "metadata";
    audioRef.current = audio;
    const update = (patch: Partial<typeof state>) =>
      setState((st) => ({ ...(st.src === src ? st : { playing: false, elapsed: 0, total: 0 }), ...patch, src }));

    let frame = 0;
    const tick = () => {
      update({ elapsed: audio.currentTime });
      frame = requestAnimationFrame(tick);
    };
    const onMeta = () => update({ total: audio.duration || 0 });
    const onPlay = () => {
      update({ playing: true });
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(tick);
    };
    const onPause = () => {
      cancelAnimationFrame(frame);
      update({ playing: false, elapsed: audio.currentTime });
    };
    const onSeeked = () => update({ elapsed: audio.currentTime });

    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onPause);
    audio.addEventListener("seeked", onSeeked);

    return () => {
      cancelAnimationFrame(frame);
      audio.pause();
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onPause);
      audio.removeEventListener("seeked", onSeeked);
      audio.src = "";
      audioRef.current = null;
    };
  }, [src]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = rate;
  }, [rate, src]);

  const list = starts(total);
  let index = 0;
  for (let i = 0; i < list.length; i++) if (list[i] <= elapsed + 0.05) index = i;

  return {
    index,
    playing,
    elapsed,
    total,
    ready,
    play: () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.playbackRate = rate;
      if (audio.duration && audio.currentTime >= audio.duration - 0.3) audio.currentTime = 0;
      audio.play().catch(() => setPlaying(false));
    },
    pause: () => audioRef.current?.pause(),
    jumpTo: (sentence) => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.currentTime = list[sentence] ?? 0;
      setElapsed(audio.currentTime);
    },
    seek: (seconds) => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.currentTime = seconds;
      setElapsed(seconds);
    },
  };
}

/** Vocea browserului, propoziție cu propoziție, pentru poveștile fără înregistrare. */
function useBrowserVoice(sentences: Sentence[], rate: number, enabled: boolean): Narration {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  // Aflat abia în browser; pe server presupunem că poate, ca pagina să fie la fel.
  const supported = useSyncExternalStore(
    noSubscribe,
    () => "speechSynthesis" in window,
    () => true,
  );

  useEffect(() => {
    if (!enabled || !playing || !supported) return;
    let cancelled = false;
    const utterance = new SpeechSynthesisUtterance(sentences[index].text);
    utterance.lang = "ro-RO";
    utterance.rate = 0.92 * rate;
    utterance.onend = () => {
      if (cancelled) return;
      if (index + 1 < sentences.length) setIndex(index + 1);
      else {
        setPlaying(false);
        setIndex(0);
      }
    };
    utterance.onerror = () => {
      if (!cancelled) setPlaying(false);
    };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    return () => {
      cancelled = true;
      window.speechSynthesis.cancel();
    };
  }, [enabled, playing, index, rate, sentences, supported]);

  return {
    index,
    playing,
    elapsed: 0,
    total: 0,
    ready: supported,
    play: () => setPlaying(true),
    pause: () => setPlaying(false),
    jumpTo: (sentence) => setIndex(sentence),
    seek: () => {},
  };
}

export function StoryReader({
  story,
  initialMode = "citeste",
}: {
  story: StoryItem;
  initialMode?: ReaderMode;
}) {
  const [mode, setMode] = useState<ReaderMode>(initialMode);
  const [fontScale, setFontScale] = useState(1);
  const [rate, setRate] = useState(1);
  // Vocea aleasă data trecută (citită abia în browser, ca pagina să se construiască la fel pe server).
  const voiceId = useSyncExternalStore(subscribeVoice, readVoice, () => null);

  const sentences = useMemo(() => toSentences(story.paragraphs), [story.paragraphs]);
  const voice = pickVoice(story, voiceId);
  const hasRecording = Boolean(voice);

  const startsFor = useCallback(
    (total: number) => sentenceStarts(voice, sentences, total),
    [voice, sentences],
  );
  const recorded = useRecordedVoice(voice?.src, startsFor, rate);
  const browser = useBrowserVoice(sentences, rate, !hasRecording && mode === "asculta");
  const narration = hasRecording ? recorded : browser;
  const listening = mode === "asculta";
  const active = listening && (narration.playing || narration.elapsed > 0 || narration.index > 0)
    ? narration.index
    : -1;

  // Venit de la „Ascultă” din lista de povești: pornește singură (dacă browserul permite).
  const autoStarted = useRef(false);
  useEffect(() => {
    if (initialMode !== "asculta" || autoStarted.current || !narration.ready) return;
    autoStarted.current = true;
    narration.play();
  }, [initialMode, narration]);

  // Propoziția care se aude rămâne pe ecran.
  const sentenceRefs = useRef<(HTMLSpanElement | null)[]>([]);
  useEffect(() => {
    if (active < 0 || !narration.playing) return;
    const el = sentenceRefs.current[active];
    if (!el) return;
    const box = el.getBoundingClientRect();
    if (box.top < 150 || box.bottom > window.innerHeight - 40) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [active, narration.playing]);

  const chooseMode = (next: ReaderMode) => {
    setMode(next);
    if (next === "citeste") narration.pause();
  };

  // După schimbarea vocii, sare la propoziția unde era și pornește din nou.
  const pendingJump = useRef<{ sentence: number; play: boolean } | null>(null);
  const chooseVoice = (id: string) => {
    if (id === voice?.id) return;
    const wasPlaying = narration.playing;
    // Continuă de la aceeași propoziție, cu noua voce.
    const at = narration.index;
    narration.pause();
    saveVoice(id);
    pendingJump.current = { sentence: at, play: wasPlaying };
  };

  // După schimbarea vocii, sare la propoziția unde era și pornește din nou.
  useEffect(() => {
    const jump = pendingJump.current;
    if (!jump || !recorded.ready) return;
    pendingJump.current = null;
    recorded.jumpTo(jump.sentence);
    if (jump.play) recorded.play();
  }, [recorded]);

  const step = (delta: number) => {
    const next = Math.max(0, Math.min(sentences.length - 1, narration.index + delta));
    narration.jumpTo(next);
  };

  const onSentenceClick = (i: number) => {
    if (!listening) return;
    narration.jumpTo(i);
    if (!narration.playing) narration.play();
  };

  const fontSize = `${Math.round(20 * fontScale)}px`;
  const progress = narration.total ? (narration.elapsed / narration.total) * 100 : 0;

  // Propozițiile, grupate pe paragrafe, cu numărul lor din toată povestea.
  const paragraphs = useMemo(() => {
    const groups: { sentence: Sentence; index: number }[][] = story.paragraphs.map(() => []);
    sentences.forEach((sentence, index) => groups[sentence.paragraph].push({ sentence, index }));
    return groups;
  }, [sentences, story.paragraphs]);

  return (
    <div className={styles.reader}>
      <div className={styles.readerToolbar}>
        <div className={styles.modeSwitch} role="group" aria-label="Mod poveste">
          <button
            type="button"
            className={mode === "citeste" ? styles.modeActive : ""}
            onClick={() => chooseMode("citeste")}
            aria-pressed={mode === "citeste"}
          >
            <BookOpen size={18} />
            Citește
          </button>

          <button
            type="button"
            className={mode === "asculta" ? styles.modeActive : ""}
            onClick={() => chooseMode("asculta")}
            aria-pressed={mode === "asculta"}
          >
            <Headphones size={18} />
            Ascultă
          </button>
        </div>

        <div className={styles.textControls}>
          <span>Text</span>
          <button
            type="button"
            onClick={() => setFontScale((value) => Math.max(0.9, value - 0.1))}
            aria-label="Micșorează textul"
          >
            <Minus size={17} />
          </button>
          <button
            type="button"
            onClick={() => setFontScale((value) => Math.min(1.3, value + 0.1))}
            aria-label="Mărește textul"
          >
            <Plus size={17} />
          </button>
        </div>
      </div>

      {listening && (
        <div className={styles.listenPanel}>
          <button
            type="button"
            className={styles.listenPlay}
            onClick={narration.playing ? narration.pause : narration.play}
            disabled={!narration.ready}
            aria-label={narration.playing ? "Pauză" : "Ascultă povestea"}
          >
            {narration.playing ? (
              <Pause size={26} fill="currentColor" />
            ) : (
              <Play size={26} fill="currentColor" />
            )}
          </button>

          <div className={styles.listenCopy}>
            <span>ASCULTĂ POVESTEA</span>
            <strong>{story.title}</strong>
            <small>
              {voice
                ? voice.voice === "human" && voice.narrator
                  ? `Citită de ${voice.narrator}`
                  : `Povestită de ${voice.name}`
                : "Citită de vocea dispozitivului"}
            </small>
          </div>

          <div className={styles.listenActions}>
            <button type="button" onClick={() => step(-1)} aria-label="Propoziția anterioară">
              <SkipBack size={19} fill="currentColor" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Propoziția următoare">
              <SkipForward size={19} fill="currentColor" />
            </button>
            <button
              type="button"
              className={styles.listenRate}
              onClick={() => setRate((r) => RATES[(RATES.indexOf(r) + 1) % RATES.length])}
              aria-label={`Viteza vocii: ${rate}x. Schimbă viteza`}
            >
              {rate === 1 ? "1x" : `${String(rate).replace(".", ",")}x`}
            </button>
          </div>

          {hasRecording && (
            <div className={styles.listenProgress}>
              <span>{formatTime(narration.elapsed)}</span>
              <input
                type="range"
                min={0}
                max={narration.total || 1}
                step={0.1}
                value={Math.min(narration.elapsed, narration.total || 1)}
                onChange={(event) => narration.seek(Number(event.target.value))}
                aria-label="Unde ești în poveste"
                style={{ "--progress": `${progress}%` } as React.CSSProperties}
              />
              <span>{formatTime(narration.total || voice?.seconds || 0)}</span>
            </div>
          )}

          {story.voices && story.voices.length > 1 && (
            <div className={styles.voicePicker} role="radiogroup" aria-label="Alege vocea">
              <span>Vocea</span>
              {story.voices.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  role="radio"
                  aria-checked={v.id === voice?.id}
                  className={v.id === voice?.id ? styles.voiceActive : ""}
                  onClick={() => chooseVoice(v.id)}
                >
                  {v.name}
                </button>
              ))}
            </div>
          )}

          {!narration.ready && !hasRecording && (
            <p className={styles.speechWarning}>
              Browserul acestui dispozitiv nu poate citi cu voce. Povestea poate fi citită în
              continuare în modul „Citește”.
            </p>
          )}
        </div>
      )}

      <article
        className={`${styles.storyBody} ${listening ? styles.storyListening : ""}`}
        style={{ "--story-font-size": fontSize } as React.CSSProperties}
      >
        {paragraphs.map((group, p) => (
          <p
            key={`${story.slug}-${p}`}
            className={active >= 0 && sentences[active]?.paragraph === p ? styles.activeParagraph : ""}
          >
            {group.map(({ sentence, index }) => (
              <span
                key={index}
                ref={(el) => {
                  sentenceRefs.current[index] = el;
                }}
                className={index === active ? styles.activeSentence : undefined}
                onClick={() => onSentenceClick(index)}
              >
                {sentence.text}{" "}
              </span>
            ))}
          </p>
        ))}
      </article>
    </div>
  );
}
