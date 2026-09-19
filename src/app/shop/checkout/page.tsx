import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CheckoutDemoClient } from "@/components/shop/CheckoutDemoClient";

export const metadata: Metadata = {
  title: "Checkout demo | Shop Kids",
  description: "Flux demonstrativ de checkout pentru Shop Kids.",
};

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <CheckoutDemoClient />
      <Footer />
    </>
  );
}
