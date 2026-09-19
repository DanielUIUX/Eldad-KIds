import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartoonsLibraryClient } from "@/components/CartoonsLibraryClient";

export const metadata: Metadata = {
  title: "Desene animate | Eldad Kids",
  description:
    "Serii și episoade de desene animate Eldad Kids pentru copii și familie.",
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
