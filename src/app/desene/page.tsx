import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SongsPlayer } from "@/components/SongsPlayer";
import { animatedSongs } from "@/data/songs";
import styles from "./Desene.module.css";

export const metadata: Metadata = {
  title: "Desene animate | Eldad Kids",
  description:
    "Cântece animate Eldad Kids cu povești din Biblie, pe înțelesul copiilor.",
};

export default function CartoonsPage() {
  return (
    <>
      <Header />
      <main className={styles.page} id="main-content">
        <div className={styles.shell}>
          <div className={styles.head}>
            <div>
              <span className={styles.kicker}>DESENE ANIMATE</span>
              <h1>Povești din Biblie, în desene animate.</h1>
            </div>
            <p className={styles.lead}>
              Cântecele animate Eldad Kids spun povestea lui Samuel și a lui
              Daniel pe înțelesul copiilor. Deocamdată sunt două, iar cele noi
              apar pe canalul nostru de YouTube.
            </p>
          </div>

          <SongsPlayer
            items={animatedSongs}
            layout="stacked"
            channelLabel="Toate desenele pe YouTube"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
