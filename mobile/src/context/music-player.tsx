// Playerul de muzică al întregii aplicații, la fel ca MusicPlayerContext de pe site:
// un singur cântec se aude la un moment dat, iar orice ecran (lista de cântece,
// mini playerul, ecranul Muzică) îl poate porni, opri sau schimba.
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

import { Track, tracks } from "@/data/music";

type MusicPlayer = {
  tracks: Track[];
  /** Cântecul încărcat în player (null = playerul e închis). */
  current: Track | null;
  playing: boolean;
  /** Secunde. */
  currentTime: number;
  duration: number;
  /** Tap pe un cântec: îl pornește, sau pune pauză dacă e chiar cel care se aude. */
  playTrack: (track: Track) => void;
  togglePlay: () => void;
  /** Oprește redarea și ascunde mini playerul. */
  stop: () => void;
  next: () => void;
  previous: () => void;
  seek: (seconds: number) => void;
};

const MusicPlayerContext = createContext<MusicPlayer | null>(null);

export function MusicPlayerProvider({ children }: { children: React.ReactNode }) {
  const player = useAudioPlayer(null, { updateInterval: 500 });
  const status = useAudioPlayerStatus(player);
  const [current, setCurrent] = useState<Track | null>(null);

  // Muzica se aude și când telefonul e pe silențios (copiii nu știu de butonul acela).
  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  }, []);

  const load = useCallback(
    (track: Track) => {
      setCurrent(track);
      player.replace(track.audio);
      player.play();
    },
    [player],
  );

  const playTrack = useCallback(
    (track: Track) => {
      if (current?.id === track.id) {
        if (player.playing) player.pause();
        else player.play();
        return;
      }
      load(track);
    },
    [current, load, player],
  );

  const togglePlay = useCallback(() => {
    if (!current) return;
    if (player.playing) player.pause();
    else player.play();
  }, [current, player]);

  const stop = useCallback(() => {
    player.pause();
    setCurrent(null);
  }, [player]);

  const step = useCallback(
    (delta: number) => {
      const index = current ? tracks.findIndex((t) => t.id === current.id) : -1;
      const nextIndex = (index + delta + tracks.length) % tracks.length;
      load(tracks[nextIndex]);
    },
    [current, load],
  );
  const next = useCallback(() => step(1), [step]);
  const previous = useCallback(() => step(-1), [step]);

  const seek = useCallback((seconds: number) => {
    player.seekTo(seconds).catch(() => {});
  }, [player]);

  // Când se termină un cântec, trece la următorul (ca pe site).
  const nextRef = useRef(next);
  useEffect(() => {
    nextRef.current = next;
  }, [next]);
  useEffect(() => {
    const sub = player.addListener("playbackStatusUpdate", (s) => {
      if (s.didJustFinish) nextRef.current();
    });
    return () => sub.remove();
  }, [player]);

  const value = useMemo<MusicPlayer>(
    () => ({
      tracks,
      current,
      playing: status.playing,
      currentTime: status.currentTime,
      duration: status.duration || current?.durationSeconds || 0,
      playTrack,
      togglePlay,
      stop,
      next,
      previous,
      seek,
    }),
    [current, status.playing, status.currentTime, status.duration, playTrack, togglePlay, stop, next, previous, seek],
  );

  return <MusicPlayerContext.Provider value={value}>{children}</MusicPlayerContext.Provider>;
}

export function useMusicPlayer() {
  const ctx = useContext(MusicPlayerContext);
  if (!ctx) throw new Error("useMusicPlayer trebuie folosit în interiorul <MusicPlayerProvider>");
  return ctx;
}
