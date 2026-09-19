import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StoriesLibraryClient } from "@/components/StoriesLibraryClient";

export const metadata: Metadata = {
  title: "Povești | Eldad Kids",
  description:
    "Povești Eldad Kids de citit și ascultat, create pentru copii și familii.",
};

export default function StoriesPage() {
  return (
    <>
      <Header />
      <StoriesLibraryClient />
      <Footer />
    </>
  );
}
