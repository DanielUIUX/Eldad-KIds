import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useCallback, useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { Intro } from "@/components/intro";
import { KidGuard } from "@/components/kid";
import { EnrollmentsProvider } from "@/context/enrollments";
import { FavoritesProvider } from "@/context/favorites";
import { KidModeProvider } from "@/context/kid-mode";
import { MusicPlayerProvider } from "@/context/music-player";
import { ReadingProvider } from "@/context/reading";
import { SessionProvider } from "@/context/session";
import { colors, fontFiles } from "@/theme";
import { applyUpdateAtLaunch } from "@/utils/app-update";
import { syncVideos } from "@/data/videos";
import { settings } from "@/data/preferences";
import { loadSaved } from "@/utils/storage";

// Ținem ecranul de pornire (splash) vizibil până se încarcă fonturile,
// ca textul să nu apară o clipă cu fontul de sistem.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fontFiles);
  // Datele salvate pe telefon (favorite, setări, modul copil…) se citesc cât stă ecranul de pornire.
  const [savedLoaded, setSavedLoaded] = useState(false);
  // Animația logoului de la intrare (o dată, la fiecare pornire a aplicației).
  const [intro, setIntro] = useState(true);
  const endIntro = useCallback(() => setIntro(false), []);

  useEffect(() => {
    loadSaved().then(() => {
      // Părintele a oprit animația din Setări: aplicația se deschide direct.
      if (settings.get().introAnimation === false) setIntro(false);
      setSavedLoaded(true);
      // Videoclipurile noi din playlistul YouTube (după ce s-a citit lista salvată).
      syncVideos();
    });
    // Aplicația instalată: caută o actualizare și o aplică dacă vine repede.
    applyUpdateAtLaunch();
  }, []);

  const ready = (fontsLoaded || !!fontError) && savedLoaded;
  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync();
    }
  }, [ready]);

  if (!ready) {
    return null;
  }

  return (
    // Necesar pentru gesturi (de exemplu întoarcerea paginii în cărți).
    <GestureHandlerRootView style={StyleSheet.absoluteFill}>
      <SessionProvider>
        <MusicPlayerProvider>
          <ReadingProvider>
            <FavoritesProvider>
              <EnrollmentsProvider>
                <KidModeProvider>
                  <Stack
                    screenOptions={{
                      headerShown: false,
                      contentStyle: { backgroundColor: colors.warm },
                    }}
                  >
                    {/* Din aceste ecrane nu te întorci cu gestul „înapoi”: sunt puncte de plecare. */}
                    <Stack.Screen name="welcome" options={{ gestureEnabled: false }} />
                    <Stack.Screen name="(tabs)" options={{ gestureEnabled: false }} />
                    <Stack.Screen name="cont-creat" options={{ gestureEnabled: false }} />
                    {/* „Doar pentru părinți”: ieșirea din modul copil. */}
                    <Stack.Screen name="parinte-copil" options={{ animation: "fade" }} />
                    {/* Cartea urcă de jos, ca un ecran separat de restul aplicației. */}
                    <Stack.Screen name="poveste/[slug]" options={{ animation: "slide_from_bottom" }} />
                    {/* Playerul mare urcă de jos, ca în prototipul Figma, și se închide trăgând în jos. */}
                    <Stack.Screen
                      name="player"
                      options={{ animation: "slide_from_bottom", gestureEnabled: true, gestureDirection: "vertical" }}
                    />
                  </Stack>
                  {/* Modul copil: ține copilul pe ecranele permise și pune pauza când expiră timpul. */}
                  <KidGuard />
                  {intro && <Intro onDone={endIntro} />}
                </KidModeProvider>
              </EnrollmentsProvider>
            </FavoritesProvider>
          </ReadingProvider>
        </MusicPlayerProvider>
      </SessionProvider>
    </GestureHandlerRootView>
  );
}
