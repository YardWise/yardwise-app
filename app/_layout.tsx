import {
  Inter_300Light,
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_900Black,
  useFonts,
} from "@expo-google-fonts/inter";
import { Slot, usePathname } from "expo-router";
import { useEffect } from "react";
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { AuthProvider } from "../src/auth/AuthContext";
import Footer from "../src/components/Layout/Footer";
import NavBar from "../src/components/Layout/Navbar";
import {
  initAnalytics,
  trackPageView,
} from "../src/services/analytics";
import { installGoogleAutocompleteHack } from "../src/styles/googleAutocompleteHack";
import { ThemeProvider } from "../src/theme/ThemeProvider";

const SCREEN_HEIGHT = Dimensions.get("window").height;
const MainContainer = Platform.OS === "web" ? ScrollView : View;

export default function RootLayout() {
  // Fonts load lazily — MUST NOT block root render on web
  useFonts({
    "Avenir-Heavy": Inter_900Black,
    "Avenir-Demi": Inter_600SemiBold,
    "Avenir-Regular": Inter_400Regular,
    "Avenir-Light": Inter_300Light,
  });

  const pathname = usePathname();
  const MainContainer = Platform.OS === "web" ? ScrollView : View;

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  // Browser-only title
  useEffect(() => {
    if (Platform.OS === "web") {
      document.title = "YardWise";
    }
  }, []);

  // Google Maps loader (web-only, static-safe)
  useEffect(() => {
    if (Platform.OS !== "web") return;

    const key = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!key) {
      console.error("❌ Google Maps API key is missing");
      return;
    }

    installGoogleAutocompleteHack();

    if (!document.getElementById("google-maps-js")) {
      const script = document.createElement("script");
      script.id = "google-maps-js";
      script.src =
        `https://maps.googleapis.com/maps/api/js` +
        `?key=${key}&libraries=places&loading=async`;
      script.async = true;
      document.head.appendChild(script);
    }
    
  }, []);

  return (
  <AuthProvider>
    <ThemeProvider>
      <View style={styles.root}>
        <NavBar />

        <View style={styles.shell}>
          <MainContainer
            style={styles.main}
            contentContainerStyle={Platform.OS === "web" ? styles.scrollContent : undefined}
          >
            <Slot />
          </MainContainer>

          <Footer />
        </View>
      </View>
    </ThemeProvider>
  </AuthProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    minHeight: "100vh",
  },

  shell: {
    flex: 1,
    minHeight: "100vh",
  },

  main: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
  },
});
