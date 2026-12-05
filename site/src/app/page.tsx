import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Community,
  Events,
  Explore,
  HomeHero,
  Parents,
  Shop,
  Songs,
  Stories,
  Videos,
} from "@/components/home/sections";
import { HomePlayer } from "@/components/home/HomePlayer";
import styles from "@/components/home/Home.module.css";

// Pagina se reface din oră în oră, ca povestea zilei și evenimentele să fie la zi.
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <HomeHero />
        <HomePlayer />
        <Explore />
        <Songs />
        <Videos />
        <Stories />
        <Community />
        <Events />
        <Shop />
        <Parents />
      </main>
      <Footer />
    </>
  );
}
