"use client";

// Lista scurtă de cântece de pe Acasă: rândul de cântec din aplicație.
// Apăsarea pornește cântecul în playerul de sub hero și în cel de jos.
import { useMusicPlayer } from "@/context/MusicPlayerContext";
import { SongList, SongRow } from "@/components/ui";

/** Aceleași cântece și aceeași ordine ca la „Cântece noi” din aplicație. */
const SONG_IDS = [2, 3, 10, 5, 4];

export function HomeSongs() {
  const { tracks, currentTrack, playing, playTrack } = useMusicPlayer();
  const list = SONG_IDS.flatMap((id) => tracks.find((track) => track.id === id) ?? []);

  return (
    <SongList label="Cântece">
      {list.map((track) => (
        <li key={track.id}>
          <SongRow
            title={track.title}
            details={`${track.category} · ${track.duration}`}
            tone={track.accent}
            cover={track.cover}
            current={track.id === currentTrack.id && playing}
            playing={playing}
            onClick={() => playTrack(track)}
          />
        </li>
      ))}
    </SongList>
  );
}
