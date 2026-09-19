import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartPageClient } from "@/components/shop/CartPageClient";

export const metadata: Metadata = {
  title: "Coș | Shop Kids",
  description: "Coșul Shop Kids — Eldad Kids.",
};

export default function CartPage() {
  return (
    <>
      <Header />
      <CartPageClient />
      <Footer />
    </>
  );
}
