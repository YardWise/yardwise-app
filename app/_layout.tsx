import {
  Inter_300Light,
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_900Black,
  useFonts,
} from "@expo-google-fonts/inter";
import { Stack, usePathname, useSegments } from "expo-router";
import { useEffect, useRef } from "react";
import { Platform, StyleSheet, View } from "react-native";

import { AuthProvider } from "../src/auth/AuthContext";
import NavBar from "../src/components/Layout/Navbar";
import { initAnalytics, trackPageView } from "../src/services/analytics";
import { initClarity } from "../src/services/analytics/clarity";
import { installGoogleAutocompleteHack } from "../src/styles/googleAutocompleteHack";
import { ThemeProvider } from "../src/theme/ThemeProvider";

export default function RootLayout() {
  const rootRef = useRef<View>(null);
  const segments = useSegments();
  // If first segment is "(landing)"
  const isLanding = segments[0] === "(landing)";

  const isWeb = Platform.OS === "web";

  if (!isWeb) {
    useFonts({
      "Avenir-Heavy": Inter_900Black,
      "Avenir-Demi": Inter_600SemiBold,
      "Avenir-Regular": Inter_400Regular,
      "Avenir-Light": Inter_300Light,
    });
  }

  const pathname = usePathname();

  const isInternalUser = () => {
    if (Platform.OS !== "web") return false;
    return localStorage.getItem("internal_user") === "true";
  };

  useEffect(() => {
    if (isInternalUser()) return;
    initAnalytics();
  }, []);

  useEffect(() => {
    if (Platform.OS !== "web") return;
    const node = rootRef.current as unknown as HTMLElement;
    if (node) node.scrollTop = 0;
  }, [pathname]);

  useEffect(() => {
    if (isInternalUser()) return;
    trackPageView(pathname);
  }, [pathname]);

  useEffect(() => {
    if (Platform.OS !== "web") return;
    if (isInternalUser()) return;
    const w = window as any;
    if (typeof w.fbq === "function") w.fbq("track", "PageView");
  }, [pathname]);

  useEffect(() => {
    if (Platform.OS !== "web") return;

    const key = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!key) return;

    installGoogleAutocompleteHack();

    if (!document.getElementById("google-maps-js")) {
      const script = document.createElement("script");
      script.id = "google-maps-js";
      script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&libraries=places&loading=async`;
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  useEffect(() => {
    if (isInternalUser()) return;
    initAnalytics();
    initClarity();
  }, []);

  return (
    <AuthProvider>
      <ThemeProvider>
        <View ref={rootRef} style={styles.root}>
          {!isLanding && <NavBar />}
          <Stack
            screenOptions={{
              headerShown: false,
              title: "YardWise — Helping homeowners understand their soil",
            }}
          />
        </View>
      </ThemeProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    overflowY: Platform.OS === "web" ? "scroll" : undefined,
    height: Platform.OS === "web" ? "100%" : "100%",
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
  },
});
