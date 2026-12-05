"use client";

import {
  BookOpen,
  Headphones,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Square,
  Volume2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { StoryItem } from "@/data/stories";
import styles from "@/app/povesti/[slug]/StoryDetail.module.css";

type ReaderMode = "citeste" | "asculta";

export function StoryReader({
  story,
  initialMode = "citeste",
}: {
  story: StoryItem;
  initialMode?: ReaderMode;
}) {
  const [mode, setMode] = useState<ReaderMode>(initialMode);
  const [fontScale, setFontScale] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [activeParagraph, setActiveParagraph] = useState(-1);
  const [speechSupported, setSpeechSupported] = useState(true);
  const runIdRef = useRef(0);

  useEffect(() => {
    setSpeechSupported(
      typeof window !== "undefined" &&
        "speechSynthesis" in window &&
        "SpeechSynthesisUtterance" in window,
    );

    return () => {
      runIdRef.current += 1;
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const fontSize = useMemo(
    () => `${Math.round(20 * fontScale)}px`,
    [fontScale],
  );

  const stopSpeech = () => {
    runIdRef.current += 1;

    if (speechSupported) {
      window.speechSynthesis.cancel();
    }

    setPlaying(false);
    setPaused(false);
    setActiveParagraph(-1);
  };

  const speakFrom = (startIndex: number) => {
    if (!speechSupported) return;

    runIdRef.current += 1;
    const currentRun = runIdRef.current;
    window.speechSynthesis.cancel();
    setPlaying(true);
    setPaused(false);

    const speakParagraph = (index: number) => {
      if (currentRun !== runIdRef.current) return;

      if (index >= story.paragraphs.length) {
        setPlaying(false);
        setPaused(false);
        setActiveParagraph(-1);
        return;
      }

      setActiveParagraph(index);

      const utterance = new SpeechSynthesisUtterance(
        story.paragraphs[index],
      );
      utterance.lang = "ro-RO";
      utterance.rate = 0.92;
      utterance.pitch = 1;

      utterance.onend = () => {
        if (currentRun === runIdRef.current) {
          speakParagraph(index + 1);
        }
      };

      utterance.onerror = () => {
        if (currentRun === runIdRef.current) {
          setPlaying(false);
          setPaused(false);
        }
      };

      window.speechSynthesis.speak(utterance);
    };

    speakParagraph(Math.max(0, startIndex));
  };

  const toggleSpeech = () => {
    if (!speechSupported) return;

    if (!playing) {
      speakFrom(activeParagraph >= 0 ? activeParagraph : 0);
      return;
    }

    if (paused) {
      window.speechSynthesis.resume();
      setPaused(false);
    } else {
      window.speechSynthesis.pause();
      setPaused(true);
    }
  };

  const chooseMode = (nextMode: ReaderMode) => {
    setMode(nextMode);

    if (nextMode === "citeste") {
      stopSpeech();
    }
  };

  return (
    <div className={styles.reader}>
      <div className={styles.readerToolbar}>
        <div
          className={styles.modeSwitch}
          role="group"
          aria-label="Mod poveste"
        >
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
            onClick={() =>
              setFontScale((value) => Math.max(0.9, value - 0.1))
            }
            aria-label="Micșorează textul"
          >
            <Minus size={17} />
          </button>
          <button
            type="button"
            onClick={() =>
              setFontScale((value) => Math.min(1.3, value + 0.1))
            }
            aria-label="Mărește textul"
          >
            <Plus size={17} />
          </button>
        </div>
      </div>

      {mode === "asculta" && (
        <div className={styles.listenPanel}>
          <div className={styles.listenIcon}>
            <Volume2 size={26} />
          </div>

          <div className={styles.listenCopy}>
            <span>ASCULTĂ POVESTEA</span>
            <strong>{story.title}</strong>
            <small>
              Vocea este generată de funcția de citire a dispozitivului.
            </small>
          </div>

          <div className={styles.listenActions}>
            <button
              type="button"
              className={styles.listenPrimary}
              onClick={toggleSpeech}
              disabled={!speechSupported}
            >
              {!playing || paused ? (
                <Play size={20} fill="currentColor" />
              ) : (
                <Pause size={20} fill="currentColor" />
              )}
              {!playing ? "Pornește" : paused ? "Continuă" : "Pauză"}
            </button>

            <button
              type="button"
              onClick={() => speakFrom(0)}
              disabled={!speechSupported}
              aria-label="Reia povestea de la început"
            >
              <RotateCcw size={19} />
            </button>

            <button
              type="button"
              onClick={stopSpeech}
              disabled={!speechSupported}
              aria-label="Oprește povestea"
            >
              <Square size={18} fill="currentColor" />
            </button>
          </div>

          {!speechSupported && (
            <p className={styles.speechWarning}>
              Browserul acestui dispozitiv nu oferă citire vocală. Povestea
              poate fi citită în continuare în modul „Citește”.
            </p>
          )}
        </div>
      )}

      <article
        className={styles.storyBody}
        style={{ "--story-font-size": fontSize } as React.CSSProperties}
      >
        {story.paragraphs.map((paragraph, index) => (
          <p
            key={`${story.slug}-${index}`}
            className={
              activeParagraph === index ? styles.activeParagraph : ""
            }
          >
            {paragraph}
          </p>
        ))}
      </article>
    </div>
  );
}
