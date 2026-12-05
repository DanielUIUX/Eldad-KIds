"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { musicTracks, type MusicTrack } from "@/data/music";

type MusicPlayerContextValue = {
  tracks: MusicTrack[];
  currentTrack: MusicTrack;
  playing: boolean;
  shuffle: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  hasRealAudio: boolean;
  playTrack: (track: MusicTrack) => void;
  selectTrack: (track: MusicTrack, autoplay?: boolean) => void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  stop: () => void;
  next: () => void;
  previous: () => void;
  toggleShuffle: () => void;
  setVolume: (value: number) => void;
  toggleMute: () => void;
  seek: (seconds: number) => void;
};

const MusicPlayerContext = createContext<MusicPlayerContextValue | null>(null);

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/** Ultimul cântec de start, ca la următorul refresh să fie sigur altul. */
const START_KEY = "eldad-kids:cantec-de-start";

function pickStartTrack(): MusicTrack {
  if (typeof window === "undefined") return musicTracks[0];
  let lastId: string | null = null;
  try {
    lastId = window.localStorage.getItem(START_KEY);
  } catch {
    // fără localStorage: doar la întâmplare
  }
  const others = musicTracks.filter((track) => String(track.id) !== lastId);
  const pool = others.length ? others : musicTracks;
  const track = pool[Math.floor(Math.random() * pool.length)];
  try {
    window.localStorage.setItem(START_KEY, String(track.id));
  } catch {
    // nu contează
  }
  return track;
}

export function MusicPlayerProvider({ children }: { children: ReactNode }) {
  // La fiecare vizită (și la fiecare refresh) playerul pornește cu alt cântec, ales la întâmplare,
  // iar cântecele următoare vin tot amestecate. Pe server alegerea nu contează: playerul se
  // desenează abia în browser (vezi GlobalMusicPlayer).
  const [currentTrack, setCurrentTrack] = useState<MusicTrack>(pickStartTrack);
  const [playing, setPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolumeState] = useState(0.82);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const duration = currentTrack.durationSeconds;
  const hasRealAudio = Boolean(currentTrack.audioSrc);

  const selectTrack = useCallback((track: MusicTrack, autoplay = true) => {
    setCurrentTrack(track);
    setCurrentTime(0);
    setPlaying(autoplay);
  }, []);

  const playTrack = useCallback(
    (track: MusicTrack) => {
      if (track.id === currentTrack.id) {
        setPlaying((value) => !value);
        return;
      }

      selectTrack(track, true);
    },
    [currentTrack.id, selectTrack],
  );

  const play = useCallback(() => {
    setPlaying(true);
  }, []);

  const pause = useCallback(() => {
    setPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    setPlaying((value) => !value);
  }, []);

  const stop = useCallback(() => {
    setPlaying(false);
    setCurrentTime(0);

    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }, []);

  const chooseTrack = useCallback(
    (direction: -1 | 1) => {
      const currentIndex = musicTracks.findIndex(
        (track) => track.id === currentTrack.id,
      );

      if (shuffle && musicTracks.length > 1) {
        const otherTracks = musicTracks.filter(
          (track) => track.id !== currentTrack.id,
        );
        const randomIndex = Math.floor(Math.random() * otherTracks.length);
        return otherTracks[randomIndex];
      }

      const nextIndex =
        (currentIndex + direction + musicTracks.length) % musicTracks.length;

      return musicTracks[nextIndex];
    },
    [currentTrack.id, shuffle],
  );

  const next = useCallback(() => {
    selectTrack(chooseTrack(1), true);
  }, [chooseTrack, selectTrack]);

  const previous = useCallback(() => {
    if (currentTime > 4) {
      setCurrentTime(0);

      const audio = audioRef.current;
      if (audio) {
        audio.currentTime = 0;
      }
      return;
    }

    selectTrack(chooseTrack(-1), true);
  }, [chooseTrack, currentTime, selectTrack]);

  const toggleShuffle = useCallback(() => {
    setShuffle((value) => !value);
  }, []);

  const setVolume = useCallback((value: number) => {
    const nextVolume = clamp(value, 0, 1);
    setVolumeState(nextVolume);

    if (nextVolume > 0) {
      setMuted(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((value) => !value);
  }, []);

  const seek = useCallback(
    (seconds: number) => {
      const nextTime = clamp(seconds, 0, duration);
      setCurrentTime(nextTime);

      const audio = audioRef.current;
      if (audio && Number.isFinite(audio.duration)) {
        audio.currentTime = Math.min(nextTime, audio.duration);
      }
    },
    [duration],
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = muted ? 0 : volume;
  }, [muted, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack.audioSrc) return;

    if (audio.getAttribute("src") !== currentTrack.audioSrc) {
      audio.src = currentTrack.audioSrc;
      audio.load();
    }

    if (playing) {
      void audio.play().catch(() => {
        setPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [currentTrack, playing]);

  useEffect(() => {
    if (!playing || currentTrack.audioSrc) return;

    const timer = window.setInterval(() => {
      setCurrentTime((value) => {
        const nextValue = value + 0.5;

        if (nextValue >= currentTrack.durationSeconds) {
          window.clearInterval(timer);
          window.setTimeout(() => {
            next();
          }, 0);
          return currentTrack.durationSeconds;
        }

        return nextValue;
      });
    }, 500);

    return () => window.clearInterval(timer);
  }, [currentTrack, next, playing]);

  const value = useMemo<MusicPlayerContextValue>(
    () => ({
      tracks: musicTracks,
      currentTrack,
      playing,
      shuffle,
      currentTime,
      duration,
      volume,
      muted,
      hasRealAudio,
      playTrack,
      selectTrack,
      play,
      pause,
      togglePlay,
      stop,
      next,
      previous,
      toggleShuffle,
      setVolume,
      toggleMute,
      seek,
    }),
    [
      currentTrack,
      playing,
      shuffle,
      currentTime,
      duration,
      volume,
      muted,
      hasRealAudio,
      playTrack,
      selectTrack,
      play,
      pause,
      togglePlay,
      stop,
      next,
      previous,
      toggleShuffle,
      setVolume,
      toggleMute,
      seek,
    ],
  );

  return (
    <MusicPlayerContext.Provider value={value}>
      {children}

      <audio
        ref={audioRef}
        preload="metadata"
        onTimeUpdate={(event) => {
          if (currentTrack.audioSrc) {
            setCurrentTime(event.currentTarget.currentTime);
          }
        }}
        onEnded={next}
      />
    </MusicPlayerContext.Provider>
  );
}

export function useMusicPlayer() {
  const context = useContext(MusicPlayerContext);

  if (!context) {
    throw new Error(
      "useMusicPlayer trebuie folosit în interiorul MusicPlayerProvider.",
    );
  }

  return context;
}
