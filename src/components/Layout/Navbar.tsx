import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  // --- Animated values ---
  const scrollY = useRef(new Animated.Value(0)).current;
  const slideDown = useRef(new Animated.Value(-50)).current;
  const mobileMenuHeight = useRef(new Animated.Value(0)).current;

  // --- Scroll listener (web only) ---
  useEffect(() => {
    if (Platform.OS === "web") {
      const container =
        document.scrollingElement ||
        document.documentElement ||
        document.body;

      const handler = () => {
        scrollY.setValue(container.scrollTop);
      };

      container.addEventListener("scroll", handler);
      return () => container.removeEventListener("scroll", handler);
    }
  }, []);

  // --- Interpolations based on scroll ---
  const shrinkHeight = scrollY.interpolate({
    inputRange: [0, 120],
    outputRange: [80, 60],
    extrapolate: "clamp",
  });

  const shrinkPadding = scrollY.interpolate({
    inputRange: [0, 120],
    outputRange: [24, 12],
    extrapolate: "clamp",
  });

  const shadowOpacity = scrollY.interpolate({
    inputRange: [0, 20],
    outputRange: [0, 0.15],
    extrapolate: "clamp",
  });

  // --- Navbar slide-down animation on mount ---
  useEffect(() => {
    Animated.timing(slideDown, {
      toValue: 0,
      duration: 450,
      easing: Easing.out(Easing.exp),
      useNativeDriver: true,
    }).start();
  }, []);

  // --- Mobile menu expand/collapse ---
  useEffect(() => {
    Animated.timing(mobileMenuHeight, {
      toValue: menuOpen ? 180 : 0,
      duration: 220,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start();
  }, [menuOpen]);

  return (
    <Animated.View
      style={[
        styles.stickyWrapper,
        {
          height: shrinkHeight,
          paddingVertical: shrinkPadding,
          shadowOpacity,
          transform: [{ translateY: slideDown }],
        },
      ]}
    >
      <View style={styles.inner}>
        <View style={styles.row}>
          <Text style={styles.logo}>YardWise</Text>

          {!isMobile && (
            <View style={styles.desktopLinks}>
              <Pressable><Text>Features</Text></Pressable>
              <Pressable><Text>Pricing</Text></Pressable>
              <Pressable><Text>FAQ</Text></Pressable>
            </View>
          )}

          {!isMobile && (
            <View style={styles.desktopCTA}>
              <Pressable><Text>Log in</Text></Pressable>

              <Pressable style={styles.getStarted}>
                <Text style={{ color: "#fff" }}>Get started</Text>
              </Pressable>
            </View>
          )}

          {isMobile && (
            <Pressable onPress={() => setMenuOpen(!menuOpen)}>
              <Ionicons
                name={menuOpen ? "close" : "menu"}
                size={32}
                color={theme.colors.textPrimary}
              />
            </Pressable>
          )}
        </View>

        {isMobile && (
          <Animated.View style={[styles.mobileMenu, { height: mobileMenuHeight }]}>
            <View style={styles.mobileMenuInner}>
              <Pressable><Text style={styles.mobileLink}>Features</Text></Pressable>
              <Pressable><Text style={styles.mobileLink}>Pricing</Text></Pressable>
              <Pressable><Text style={styles.mobileLink}>FAQ</Text></Pressable>
              <Pressable><Text style={styles.mobileLink}>Log in</Text></Pressable>

              <Pressable style={styles.mobileCTA}>
                <Text style={{ color: "#fff", fontSize: 18 }}>Get started</Text>
              </Pressable>
            </View>
          </Animated.View>
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  stickyWrapper: {
    position: Platform.OS === "web" ? "fixed" : "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 2000,
    backgroundColor: theme.colors.canvasIvory,
    borderBottomColor: "#E5E5E5",
    borderBottomWidth: Platform.OS === "web" ? 0 : 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  inner: {
    width: "100%",
    maxWidth: 1200,
    alignSelf: "center",
    paddingHorizontal: theme.spacing.xl,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    fontSize: 28,
    fontWeight: "600",
    color: theme.colors.textPrimary,
  },
  desktopLinks: {
    flexDirection: "row",
    gap: 32,
    alignItems: "center",
  },
  desktopCTA: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
  },
  getStarted: {
    backgroundColor: theme.colors.moss,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 999,
  },
  mobileMenu: {
    overflow: "hidden",
    marginTop: 12,
  },
  mobileMenuInner: {
    paddingVertical: 10,
    gap: 18,
    backgroundColor: theme.colors.canvasIvory,
  },
  mobileLink: {
    fontSize: 18,
  },
  mobileCTA: {
    backgroundColor: theme.colors.moss,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginTop: 10,
  },
});
