import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SongsPlayer } from "@/components/SongsPlayer";
import { musicVideos } from "@/data/songs";

export function MusicSection() {
  return (
    <section className="music-v124-section">
      <div className="section-shell">
        <div className="music-v124-heading">
          <div>
            <span className="section-kicker">MUZICĂ</span>
            <h2>Cântece de văzut și de cântat acasă.</h2>
          </div>

          <div className="music-v124-heading-aside">
            <p>
              Cântecele animate și videoclipurile Eldad Kids, de pe canalul
              nostru oficial de YouTube.
            </p>

            <Link href="/muzica" className="music-v124-heading-link">
              Toate cântecele
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <SongsPlayer items={musicVideos} />
      </div>
    </section>
  );
}
