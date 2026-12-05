import type { Metadata } from "next";
import "./globals.css";
import "./qa-v2.css";
import "../styles/tokens.css";
import { SiteNavigationUX } from "@/components/SiteNavigationUX";
import { SkipToContent } from "@/components/SkipToContent";
import { MusicPlayerProvider } from "@/context/MusicPlayerContext";
import { GlobalMusicPlayer } from "@/components/GlobalMusicPlayer";

export const metadata: Metadata = {
  title: "Eldad Kids — cântece și povești din Biblie pentru copii",
  description:
    "Muzică, povești, desene animate și evenimente pentru copii, de la Eldad Kids.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body>
        <SkipToContent />
        <MusicPlayerProvider>
          {children}
          <GlobalMusicPlayer />
          <SiteNavigationUX />
        </MusicPlayerProvider>
      </body>
    </html>
  );
}
