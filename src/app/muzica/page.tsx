import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MusicLibraryClient } from "@/components/MusicLibraryClient";

export const metadata: Metadata = {
  title: "Muzică | Eldad Kids",
  description:
    "Cântece, albume și playlisturi Eldad Kids într-o experiență creată pentru copii și familii.",
};

export default function MusicPage() {
  return (
    <>
      <Header />
      <MusicLibraryClient />
      <Footer />
    </>
  );
}
