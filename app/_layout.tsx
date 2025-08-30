import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import "./global.css";
import { useEffect } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { View } from "react-native";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "Roboto-Regular": require("../modules/shared/fonts/Roboto_Condensed-Regular.ttf"),
    "Roboto-Medium": require("../modules/shared/fonts/Roboto_Condensed-Medium.ttf"),
    "Roboto-Bold": require("../modules/shared/fonts/Roboto_Condensed-Bold.ttf"),
  });

  const safeArea = useSafeAreaInsets();

  useEffect(() => {
    if (error) throw error;
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [error, loaded]);

  if (!loaded && !error) return null;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
        paddingBottom: safeArea.bottom,
      }}
    >
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </View>
  );
}
