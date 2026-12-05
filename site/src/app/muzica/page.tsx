// Pagina Muzică: pick-upul cu cântecele de ascultat, apoi videoclipurile.
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SongsPlayer } from "@/components/SongsPlayer";
import { MusicDeck } from "@/components/music/MusicDeck";
import styles from "./Muzica.module.css";

export const metadata: Metadata = {
  title: "Muzică | Eldad Kids",
  description: "Cântecele Eldad Kids, de ascultat și de văzut împreună.",
};

export default function MusicPage() {
  return (
    <>
      <Header />
      <main className={styles.page} id="main-content">
        <MusicDeck />

        <section className={styles.videos} aria-labelledby="videoclipuri">
          <h2 id="videoclipuri">Videoclipuri</h2>
          <SongsPlayer />
        </section>
      </main>
      <Footer />
    </>
  );
}
