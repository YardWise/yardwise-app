import { Ionicons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions
} from "react-native";
import { useAuth } from "../../auth/AuthContext";
import { logoutSession } from "../../services/authApi";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);

  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  // --- Animated values ---
  const scrollY = useRef(new Animated.Value(0)).current;
  const slideDown = useRef(new Animated.Value(-50)).current;
  const mobileMenuHeight = useRef(new Animated.Value(0)).current;

  // --- AUTH
  const { user, accessToken, clearAuth } = useAuth();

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
      toValue: menuOpen ? 200 : 0,
      duration: 220,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start();
  }, [menuOpen]);

  async function handleLogout() {
    try {
      if (accessToken) {
        await logoutSession(accessToken);
      }
    } catch (err) {
      console.warn("Logout failed, clearing session anyway");
    } finally {
      clearAuth();
      router.replace("/");
    }
  }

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
          {/* Logo */}
          <Link href="/" style={styles.logoRow}>
            <View>
              <Image
                source={require("../../../assets/images/layout/yardwise-owl-trans.png")}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
            <View>
              <Text style={styles.logo}>YardWise</Text>
            </View>
          </Link>

          {/* Desktop Links */}
          {!isMobile && (
            <View style={styles.desktopLinks}>
              <Link href="/how-it-works">
                <Pressable>
                  <Text>How It Works</Text>
                </Pressable>
              </Link>

              <Link href="/pricing">
                <Pressable>
                  <Text>Pricing</Text>
                </Pressable>
              </Link>

              <Link href="/about">
                <Pressable>
                  <Text>About</Text>
                </Pressable>
              </Link>

              {/* Learn Dropdown */}
              <View
                style={styles.learnWrapper as any}
                onMouseEnter={() => setLearnOpen(true)}
                onMouseLeave={() => setLearnOpen(false)}
              >
                <Pressable style={styles.learnTrigger}>
                  <Text>Learn</Text>
                  <Ionicons
                    name="chevron-down-outline"
                    size={16}
                    color={theme.colors.textPrimary}
                    style={[
                      styles.chevron,
                      learnOpen && styles.chevronOpen,
                    ]}
                  />
                </Pressable>

                {learnOpen && (
                  <View style={styles.learnDropdown}>
                    <Link href="/learn/articles">
                      <Pressable style={styles.dropdownItem}>
                        <Text>Articles</Text>
                      </Pressable>
                    </Link>

                    <Link href="/learn/news">
                      <Pressable style={styles.dropdownItem}>
                        <Text>News</Text>
                      </Pressable>
                    </Link>
                  </View>
                )}
              </View>
            </View>
          )}

          {/* Desktop CTA */}
          {!isMobile && (
            <View style={styles.desktopCTA}>
              {user && (
                <Link href="/account">
                  <Pressable>
                    <Text>Account</Text>
                  </Pressable>
                </Link>
              )}

              {user ? (
                <Pressable onPress={handleLogout}>
                  <Text>Log out</Text>
                </Pressable>
              ) : (
                <Link href="/login">
                  <Pressable>
                    <Text>Log in</Text>
                  </Pressable>
                </Link>
              )}

              <Link href="/recommend">
                <Pressable style={styles.getStarted}>
                  <Text style={{ color: "#fff" }}>Get Report</Text>
                </Pressable>
              </Link>
            </View>
          )}

          {/* Mobile Menu Toggle */}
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

        {/* Mobile Menu */}
        {isMobile && (
          <Animated.View
            style={[styles.mobileMenu, { height: mobileMenuHeight }]}
          >
            <View style={styles.mobileMenuInner}>
              <Link href="/how-it-works">
                <Pressable>
                  <Text style={styles.mobileLink}>How It Works</Text>
                </Pressable>
              </Link>

              <Link href="/pricing">
                <Pressable>
                  <Text style={styles.mobileLink}>Pricing</Text>
                </Pressable>
              </Link>

              <Link href="/about">
                <Pressable>
                  <Text style={styles.mobileLink}>About</Text>
                </Pressable>
              </Link>

              <Link href="/learn/articles">
                <Pressable>
                  <Text style={styles.mobileLink}>Articles</Text>
                </Pressable>
              </Link>

              <Link href="/learn/news">
                <Pressable>
                  <Text style={styles.mobileLink}>News</Text>
                </Pressable>
              </Link>

              {user && (
                <Link href="/account">
                  <Pressable>
                    <Text>Account</Text>
                  </Pressable>
                </Link>
              )}

              {user ? (
                <Pressable onPress={handleLogout}>
                  <Text style={styles.mobileLink}>Log out</Text>
                </Pressable>
              ) : (
                <Link href="/login">
                  <Pressable>
                    <Text style={styles.mobileLink}>Log in</Text>
                  </Pressable>
                </Link>
              )}

              <Link href="/recommend">
                <Pressable style={styles.mobileCTA}>
                  <Text style={{ color: "#fff", fontSize: 18 }}>
                    Get Report
                  </Text>
                </Pressable>
              </Link>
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

  logoImage: {
    width: 90,
    height: 50,
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    display: "flex",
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

  learnWrapper: {
    position: "relative",
  },

  learnTrigger: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  chevron: {
    marginTop: 1,
    opacity: 0.7,
  },

  chevronOpen: {
    transform: [{ rotate: "180deg" }],
  },

  learnDropdown: {
    position: "absolute",
    top: 23,
    left: -12,
    backgroundColor: theme.colors.canvasIvory,
    borderRadius: 10,
    paddingVertical: 8,
    minWidth: 150,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    zIndex: 3000,
  },

  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 18,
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
