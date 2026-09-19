import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartoonsLibraryClient } from "@/components/CartoonsLibraryClient";

export const metadata: Metadata = {
  title: "Desene animate | Eldad Kids",
  description:
    "Desene animate Eldad Kids, episoade și serii pentru copii, într-o experiență vizuală premium.",
};

export default function CartoonsPage() {
  return (
    <>
      <Header />
      <CartoonsLibraryClient />
      <Footer />
    </>
  );
}
