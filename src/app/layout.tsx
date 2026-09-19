import type { Metadata } from "next";
import "./globals.css";
import { SiteNavigationUX } from "@/components/SiteNavigationUX";

export const metadata: Metadata = {
  title: "Eldad Kids — Credință. Bucurie. Aventură.",
  description:
    "Muzică, povești, desene animate, emisiuni, evenimente și experiențe pentru copii — Eldad Kids.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body>
        {children}
        <SiteNavigationUX />
      </body>
    </html>
  );
}
