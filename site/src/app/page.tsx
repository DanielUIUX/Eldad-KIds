import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Events,
  Explore,
  HomeHero,
  ParentsBanner,
  Shop,
  Songs,
  Stories,
  Videos,
} from "@/components/home/sections";
import styles from "@/components/home/Home.module.css";

// Pagina se reface din oră în oră, ca povestea zilei și evenimentele să fie la zi.
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <HomeHero />
        <Explore />
        <Songs />
        <Videos />
        <Stories />
        <Events />
        <Shop />
        <ParentsBanner />
      </main>
      <Footer />
    </>
  );
}
