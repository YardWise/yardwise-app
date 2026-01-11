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
const NAVBAR_HEIGHT = 80;
const SCREEN_HEIGHT = Dimensions.get("window").height;

export default function RootLayout() {
  const [loaded] = useFonts({
    "Avenir-Heavy": Inter_900Black,
    "Avenir-Demi": Inter_600SemiBold,
    "Avenir-Regular": Inter_400Regular,
    "Avenir-Light": Inter_300Light,
  });

  const pathname = usePathname();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  // ✅ GLOBAL TITLE (browser only)
  useEffect(() => {
    if (Platform.OS === "web") {
      document.title =
        "YardWise";
    }
  }, []);

  // Existing Google Maps logic (unchanged)
  useEffect(() => {
    if (Platform.OS === "web") {
      const key = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;

      if (!key) {
        console.error("❌ Google Maps API key is missing");
        return;
      }

      installGoogleAutocompleteHack();

      const existing = document.getElementById("google-maps-js");
      if (!existing) {
        const script = document.createElement("script");
        script.id = "google-maps-js";
        script.src =
          `https://maps.googleapis.com/maps/api/js` +
          `?key=${key}` +
          `&libraries=places` +
          `&loading=async`;
        script.async = true;
        document.head.appendChild(script);
      }
    }
  }, []);

  if (!loaded) return null;

  return (
    <AuthProvider>
      <ThemeProvider>
        <View style={styles.appFrame}>
          <NavBar />

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
          >
            <View style={styles.scrollInner}>
              <Slot />
              <View style={styles.spacer} />
              <Footer />
            </View>
          </ScrollView>
        </View>
      </ThemeProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  appFrame: { flex: 1 },
  scroll: { flex: 1 },

  scrollContent: {
    // paddingTop: NAVBAR_HEIGHT,
    minHeight: SCREEN_HEIGHT,
  },

  scrollInner: {
    flexGrow: 1,
  },

  spacer: {
    flexGrow: 1,
  },
});
