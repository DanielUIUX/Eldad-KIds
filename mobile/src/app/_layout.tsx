import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

import { MusicPlayerProvider } from "@/context/music-player";
import { SessionProvider } from "@/context/session";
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
    <SessionProvider>
      <MusicPlayerProvider>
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
          {/* Playerul mare urcă de jos, ca în prototipul Figma, și se închide trăgând în jos. */}
          <Stack.Screen
            name="player"
            options={{ animation: "slide_from_bottom", gestureEnabled: true, gestureDirection: "vertical" }}
          />
        </Stack>
      </MusicPlayerProvider>
    </SessionProvider>
  );
}
