import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ShopLibraryClient } from "@/components/shop/ShopLibraryClient";

export const metadata: Metadata = {
  title: "Shop Kids | Eldad Kids",
  description:
    "Catalogul Eldad Kids pentru cărți, materiale, accesorii și produse pentru copii și familie.",
};

export default function ShopPage() {
  return (
    <>
      <Header />
      <ShopLibraryClient />
      <Footer />
    </>
  );
}
