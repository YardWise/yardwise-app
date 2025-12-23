import {
  Inter_300Light,
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_900Black,
  useFonts,
} from "@expo-google-fonts/inter";
import { Stack } from "expo-router";
import { AuthProvider } from "../src/auth/AuthContext";
import { ThemeProvider } from "../src/theme/ThemeProvider";

export default function RootLayout() {
  // Load fonts FIRST before anything else renders
  const [loaded] = useFonts({
    "Avenir-Heavy": Inter_900Black,
    "Avenir-Demi": Inter_600SemiBold,
    "Avenir-Regular": Inter_400Regular,
    "Avenir-Light": Inter_300Light,
  });

  // Prevent layout flash — return null until fonts are ready
  if (!loaded) {
    return null;
  }

  return (
    <AuthProvider>    
      <ThemeProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </ThemeProvider>
    </AuthProvider>

  );
}
