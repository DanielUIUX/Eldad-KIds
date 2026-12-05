import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ShowsLibraryClient } from "@/components/ShowsLibraryClient";

export const metadata: Metadata = {
  title: "Emisiuni | Eldad Kids",
  description:
    "Emisiuni Eldad Kids pentru copii și familie, organizate pe teme, vârste și episoade.",
};

export default function ShowsPage() {
  return (
    <>
      <Header />
      <ShowsLibraryClient />
      <Footer />
    </>
  );
}
