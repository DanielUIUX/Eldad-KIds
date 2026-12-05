import { Music2, Play } from "lucide-react";

export function FloatingPlayer() {
  return (
    <div className="floating-player">
      <div className="player-cover"><Music2 size={20} /></div>
      <div className="player-copy">
        <small>ACUM LA ELDAD KIDS</small>
        <strong>Cântăm împreună</strong>
      </div>
      <button type="button" aria-label="Redă">
        <Play size={17} fill="currentColor" />
      </button>
    </div>
  );
}
