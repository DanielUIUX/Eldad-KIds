// Playerul de muzică al întregii aplicații, la fel ca MusicPlayerContext de pe site:
// un singur cântec se aude la un moment dat, iar orice ecran (lista de cântece,
// mini playerul, playerul mare) îl poate porni, opri sau schimba.
//
// „Coada” e lista din care cântăm acum (toate cântecele sau un playlist).
// „Urmează” e cântecul care vine după cel curent, ținând cont de amestecare.
import { Asset } from "expo-asset";
import { type AudioPlayer, setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { isRunningInExpoGo } from "expo";
import { LogBox } from "react-native";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

import { useActivityTimer } from "@/data/activity";
import { Track, tracks as allTracks } from "@/data/music";
import { settings } from "@/data/preferences";

export type RepeatMode = "off" | "all" | "one";

/** Temporizatorul de somn: după un număr de minute sau la sfârșitul cântecului. */
export type SleepTimer = { kind: "minutes"; minutes: number; endsAt: number } | { kind: "track" } | null;

/** În ultimele secunde dinainte de oprire, muzica se stinge treptat. */
const SLEEP_FADE_MS = 15_000;

type PlayOptions = {
  /** Lista din care cântăm (implicit: toate cântecele). */
  queue?: Track[];
  /** Ce scrie în playerul mare la „Se redă din”. */
  source?: string;
};

type MusicPlayer = {
  tracks: Track[];
  /** Cântecul încărcat în player (null = playerul e închis). */
  current: Track | null;
  playing: boolean;
  /** Secunde. */
  currentTime: number;
  duration: number;
  source: string;
  queue: Track[];
  upNext: Track | null;
  shuffle: boolean;
  repeat: RepeatMode;
  /** Tap pe un cântec: îl pornește, sau pune pauză dacă e chiar cel care se aude. */
  playTrack: (track: Track, options?: PlayOptions) => void;
  /** „Ascultă tot” / „Amestecă”: pornește o listă de la început (sau aleatoriu). */
  playAll: (queue: Track[], source: string, shuffle?: boolean) => void;
  togglePlay: () => void;
  /** Oprește redarea și ascunde mini playerul. */
  stop: () => void;
  next: () => void;
  previous: () => void;
  seek: (seconds: number) => void;
  toggleShuffle: () => void;
  /** off → toate → unul → off */
  cycleRepeat: () => void;
  sleep: SleepTimer;
  /** Minute rămase până la oprire (pentru „Se oprește în 12 min”). */
  sleepMinutesLeft: number | null;
  /** Pornește temporizatorul (minute sau „track”); null îl oprește. */
  setSleepTimer: (value: number | "track" | null) => void;
};

const DEFAULT_SOURCE = "Toate cântecele";

const MusicPlayerContext = createContext<MusicPlayer | null>(null);

/**
 * Expo Go e o aplicație comună pentru toate proiectele și nu are serviciul nostru de redare
 * (notificarea cu player). Acolo nu cerem controalele de pe ecranul de blocare, ca să nu apară
 * eroarea „Failed to activate lock screen controls”. În versiunea proprie a aplicației merg.
 */
const LOCK_SCREEN_SUPPORTED = !isRunningInExpoGo();

// Plasă de siguranță: dacă Expo Go tot raportează lipsa serviciului de redare, mesajul nu e o
// problemă a aplicației (în versiunea proprie serviciul există), așa că nu-l mai afișăm pe ecran.
if (__DEV__) LogBox.ignoreLogs(["Failed to activate lock screen controls"]);

/** Titlul, artistul și coperta afișate pe ecranul de blocare. */
function lockScreenMetadata(track: Track) {
  let artworkUrl: string | undefined;
  if (typeof track.cover === "string") artworkUrl = track.cover;
  else if (typeof track.cover === "number") artworkUrl = Asset.fromModule(track.cover).uri;
  return { title: track.title, artist: "Eldad Kids", albumTitle: track.category, artworkUrl };
}

/** Volumul playerului (obiect nativ; îl schimbăm printr-o funcție, nu direct în componentă). */
function setVolume(player: AudioPlayer, volume: number) {
  player.volume = volume;
}

function randomOther(queue: Track[], exceptId?: number) {
  const pool = queue.filter((t) => t.id !== exceptId);
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
}

export function MusicPlayerProvider({ children }: { children: React.ReactNode }) {
  const player = useAudioPlayer(null, { updateInterval: 500 });
  const status = useAudioPlayerStatus(player);
  const [current, setCurrent] = useState<Track | null>(null);
  const [queue, setQueue] = useState<Track[]>(allTracks);
  const [source, setSource] = useState(DEFAULT_SOURCE);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>("off");
  /** Cu amestecarea pornită, alegem dinainte următorul cântec, ca să-l putem arăta la „Urmează”. */
  const [shuffleNext, setShuffleNext] = useState<Track | null>(null);
  const [sleep, setSleep] = useState<SleepTimer>(null);
  const [sleepMinutesLeft, setSleepMinutesLeft] = useState<number | null>(null);

  // Cum se poartă sunetul aplicației:
  // - se aude și când telefonul e pe silențios (copiii nu știu de butonul acela);
  // - continuă când ieși din aplicație sau blochezi ecranul;
  // - „doNotMixPersistent” = ca orice aplicație de muzică: celelalte aplicații tac cât cântăm noi.
  //   La un apel (întrerupere temporară) sistemul pune pauză, iar după apel reia singur redarea.
  //   Dacă altă aplicație pornește muzica ei (întrerupere definitivă), rămânem pe pauză.
  useEffect(() => {
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: "doNotMixPersistent",
    }).catch(() => {});
  }, []);

  const load = useCallback(
    (track: Track, q: Track[], shuffled: boolean) => {
      setCurrent(track);
      setShuffleNext(shuffled ? randomOther(q, track.id) : null);
      player.replace(track.audio);
      player.play();
      // Controalele de pe ecranul de blocare și din notificare (pe Android țin redarea
      // pornită în fundal mai mult de ~3 minute).
      if (LOCK_SCREEN_SUPPORTED) {
        try {
          player.setActiveForLockScreen(true, lockScreenMetadata(track), {
            showSeekBackward: true,
            showSeekForward: true,
          });
        } catch {
          // Pe web lipsesc; redarea merge oricum.
        }
      }
    },
    [player],
  );

  const playTrack = useCallback(
    (track: Track, options?: PlayOptions) => {
      if (current?.id === track.id && !options?.queue) {
        if (player.playing) player.pause();
        else player.play();
        return;
      }
      const q = options?.queue ?? allTracks;
      setQueue(q);
      setSource(options?.source ?? DEFAULT_SOURCE);
      load(track, q, shuffle);
    },
    [current, load, player, shuffle],
  );

  const playAll = useCallback(
    (q: Track[], src: string, shuffled = false) => {
      if (!q.length) return;
      setQueue(q);
      setSource(src);
      setShuffle(shuffled);
      load(shuffled ? q[Math.floor(Math.random() * q.length)] : q[0], q, shuffled);
    },
    [load],
  );

  const togglePlay = useCallback(() => {
    if (!current) return;
    if (player.playing) player.pause();
    else {
      // Temporizatorul a expirat cât era pe pauză: îl oprim, ca muzica să nu se oprească imediat.
      if (sleep?.kind === "minutes" && sleep.endsAt <= Date.now()) {
        setSleep(null);
        setSleepMinutesLeft(null);
        setVolume(player, 1);
      }
      player.play();
    }
  }, [current, player, sleep]);

  const stop = useCallback(() => {
    player.pause();
    if (LOCK_SCREEN_SUPPORTED) {
      try {
        player.clearLockScreenControls();
      } catch {}
    }
    setCurrent(null);
    setSleep(null);
    setSleepMinutesLeft(null);
    setVolume(player, 1);
  }, [player]);

  /** Cântecul de după cel curent, în ordinea cozii (null = am ajuns la final). */
  const upNext = useMemo(() => {
    if (!current) return null;
    if (shuffle) return shuffleNext;
    const i = queue.findIndex((t) => t.id === current.id);
    if (i < queue.length - 1) return queue[i + 1];
    return queue[0] ?? null; // după ultimul, lista o ia de la capăt
  }, [current, queue, shuffle, shuffleNext]);

  const next = useCallback(() => {
    if (upNext) load(upNext, queue, shuffle);
  }, [upNext, load, queue, shuffle]);

  const previous = useCallback(() => {
    if (!current) return;
    // Ca la orice player: după primele 3 secunde, „înapoi” reia cântecul curent.
    if (player.currentTime > 3) {
      player.seekTo(0).catch(() => {});
      return;
    }
    const i = queue.findIndex((t) => t.id === current.id);
    load(queue[(i - 1 + queue.length) % queue.length], queue, shuffle);
  }, [current, load, player, queue, shuffle]);

  const seek = useCallback(
    (seconds: number) => {
      player.seekTo(Math.max(0, seconds)).catch(() => {});
    },
    [player],
  );

  const toggleShuffle = useCallback(() => {
    const on = !shuffle;
    setShuffle(on);
    setShuffleNext(on && current ? randomOther(queue, current.id) : null);
  }, [shuffle, current, queue]);

  const setSleepTimer = useCallback(
    (value: number | "track" | null) => {
      setVolume(player, 1);
      if (value === null) {
        setSleep(null);
        setSleepMinutesLeft(null);
      } else if (value === "track") {
        setSleep({ kind: "track" });
        setSleepMinutesLeft(null);
      } else {
        setSleep({ kind: "minutes", minutes: value, endsAt: Date.now() + value * 60_000 });
        setSleepMinutesLeft(value);
      }
    },
    [player],
  );

  const cycleRepeat = useCallback(() => {
    setRepeat((r) => (r === "off" ? "all" : r === "all" ? "one" : "off"));
  }, []);

  // Când se termină un cântec: îl repetăm, trecem la următorul, sau ne oprim la finalul listei.
  const onFinish = useCallback(() => {
    if (!current) return;
    // Temporizator „la sfârșitul cântecului”: ne oprim aici.
    if (sleep?.kind === "track") {
      setSleep(null);
      player.seekTo(0).catch(() => {});
      return;
    }
    if (repeat === "one") {
      player
        .seekTo(0)
        .then(() => player.play())
        .catch(() => {});
      return;
    }
    const isLast = queue.findIndex((t) => t.id === current.id) === queue.length - 1;
    // „Pornește automat următorul” oprit (Setări): ne oprim după fiecare cântec,
    // în afară de cazul în care părintele a ales „Repetă tot”.
    const autoplay = settings.get().autoplay || repeat === "all";
    if (!autoplay || (isLast && !shuffle && repeat === "off")) {
      player.seekTo(0).catch(() => {});
      return;
    }
    next();
  }, [current, next, player, queue, repeat, shuffle, sleep]);

  // Temporizatorul în minute: îl verificăm la fiecare actualizare a redării (de două ori pe
  // secundă, și cu ecranul blocat). Spre final muzica se stinge, apoi se pune pe pauză.
  const onTick = useCallback(() => {
    if (sleep?.kind !== "minutes") return;
    const left = sleep.endsAt - Date.now();
    if (left <= 0) {
      player.pause();
      setVolume(player, 1);
      setSleep(null);
      setSleepMinutesLeft(null);
      return;
    }
    if (left < SLEEP_FADE_MS) setVolume(player, Math.max(0.05, left / SLEEP_FADE_MS));
    setSleepMinutesLeft(Math.ceil(left / 60_000));
  }, [player, sleep]);

  const finishRef = useRef(onFinish);
  const tickRef = useRef(onTick);
  useEffect(() => {
    finishRef.current = onFinish;
    tickRef.current = onTick;
  }, [onFinish, onTick]);
  useEffect(() => {
    const sub = player.addListener("playbackStatusUpdate", (s) => {
      if (s.didJustFinish) finishRef.current();
      else if (s.playing) tickRef.current();
    });
    return () => sub.remove();
  }, [player]);

  // Istoricul activității: cât s-a ascultat fiecare cântec.
  useActivityTimer("song", current ? String(current.id) : undefined, current?.title ?? "", status.playing);

  const value = useMemo<MusicPlayer>(
    () => ({
      tracks: allTracks,
      current,
      playing: status.playing,
      currentTime: status.currentTime,
      duration: status.duration || current?.durationSeconds || 0,
      source,
      queue,
      upNext,
      shuffle,
      repeat,
      playTrack,
      playAll,
      togglePlay,
      stop,
      next,
      previous,
      seek,
      toggleShuffle,
      cycleRepeat,
      sleep,
      sleepMinutesLeft,
      setSleepTimer,
    }),
    [
      current,
      status.playing,
      status.currentTime,
      status.duration,
      source,
      queue,
      upNext,
      shuffle,
      repeat,
      playTrack,
      playAll,
      togglePlay,
      stop,
      next,
      previous,
      seek,
      toggleShuffle,
      cycleRepeat,
      sleep,
      sleepMinutesLeft,
      setSleepTimer,
    ],
  );

  return <MusicPlayerContext.Provider value={value}>{children}</MusicPlayerContext.Provider>;
}

export function useMusicPlayer() {
  const ctx = useContext(MusicPlayerContext);
  if (!ctx) throw new Error("useMusicPlayer trebuie folosit în interiorul <MusicPlayerProvider>");
  return ctx;
}
