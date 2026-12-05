import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ParentsPageClient } from "@/components/ParentsPageClient";

export const metadata: Metadata = {
  title: "Pentru părinți | Eldad Kids",
  description:
    "Informații pentru părinți despre conținutul Eldad Kids, siguranță, evenimente, Shop Kids și experiența copiilor pe platformă.",
};

export default function ParentsPage() {
  return (
    <>
      <Header />
      <ParentsPageClient />
      <Footer />
    </>
  );
}
