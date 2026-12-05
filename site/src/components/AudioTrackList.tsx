"use client";

// Cântecele care se ascultă în playerul de jos, ca rânduri de cântec din aplicație.
import { useMusicPlayer } from "@/context/MusicPlayerContext";
import { SongList, SongRow } from "@/components/ui";

export function AudioTrackList() {
  const { tracks, currentTrack, playing, playTrack } = useMusicPlayer();

  return (
    <SongList label="Cântece de ascultat în player" wide>
      {tracks.map((track) => (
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
