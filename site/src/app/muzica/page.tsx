import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SongsPlayer } from "@/components/SongsPlayer";
import { AudioTrackList } from "@/components/AudioTrackList";
import styles from "./Muzica.module.css";

export const metadata: Metadata = {
  title: "Muzică | Eldad Kids",
  description:
    "Cântecele animate și videoclipurile Eldad Kids, de văzut și de cântat împreună.",
};

export default function MusicPage() {
  return (
    <>
      <Header />
      <main className={styles.page} id="main-content">
        <div className={styles.shell}>
          <span className={styles.kicker}>MUZICĂ</span>
          <h1>Cântece de văzut și de cântat împreună.</h1>
          <p className={styles.lead}>
            Cântecele animate Eldad Kids, cu povești din Biblie, și videoclipurile
            noastre. Alege un cântec din listă și apasă Play.
          </p>

          <SongsPlayer />

          <section className={styles.audio} aria-labelledby="asculta-title">
            <span className={styles.kicker}>ASCULTĂ ÎN FUNDAL</span>
            <h2 id="asculta-title">Cântece pentru playerul de jos.</h2>
            <p className={styles.lead}>
              Apasă pe un cântec și pornește în playerul din partea de jos a
              paginii. Muzica merge mai departe când treci pe altă pagină.
            </p>
            <AudioTrackList />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
