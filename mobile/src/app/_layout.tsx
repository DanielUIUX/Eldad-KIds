import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

import { MusicPlayerProvider } from "@/context/music-player";
import { colors, fontFiles } from "@/theme";

// Ținem ecranul de pornire (splash) vizibil până se încarcă fonturile,
// ca textul să nu apară o clipă cu fontul de sistem.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fontFiles);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <MusicPlayerProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.warm },
        }}
      />
    </MusicPlayerProvider>
  );
}
