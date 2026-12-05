import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EventsLibraryClient } from "@/components/EventsLibraryClient";

export const metadata: Metadata = {
  title: "Evenimente | Eldad Kids",
  description:
    "Evenimente, tabere, muzică și experiențe Eldad Kids, cu detalii clare pentru copii și părinți.",
};

export default function EventsPage() {
  return (
    <>
      <Header />
      <EventsLibraryClient />
      <Footer />
    </>
  );
}
