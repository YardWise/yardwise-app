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
  useWindowDimensions,
} from "react-native";
import { useAuth } from "../../auth/AuthContext";
import { logoutSession } from "../../services/authApi";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

/* ================= CONSTANTS ================= */

const MOBILE_HEADER_HEIGHT = 60;

/* ================= COMPONENT ================= */

export default function NavBar() {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const [menuOpen, setMenuOpen] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);

  const { user, accessToken, clearAuth } = useAuth();

  /* ---------------- Desktop-only scroll animation (UNCHANGED) ---------------- */

  const scrollY = useRef(new Animated.Value(0)).current;
  const slideDown = useRef(new Animated.Value(-50)).current;

  useEffect(() => {
    if (Platform.OS === "web" && !isMobile) {
      const el =
        document.scrollingElement ||
        document.documentElement ||
        document.body;

      const handler = () => scrollY.setValue(el.scrollTop);
      el.addEventListener("scroll", handler);
      return () => el.removeEventListener("scroll", handler);
    }
  }, [isMobile]);

  const shrinkHeight = scrollY.interpolate({
    inputRange: [0, 120],
    outputRange: [80, 60],
    extrapolate: "clamp",
  });

  const shrinkPadding = scrollY.interpolate({
    inputRange: [0, 120],
    outputRange: [10, 12],
    extrapolate: "clamp",
  });

  const shadowOpacity = scrollY.interpolate({
    inputRange: [0, 20],
    outputRange: [0, 0.15],
    extrapolate: "clamp",
  });

  useEffect(() => {
    Animated.timing(slideDown, {
      toValue: 0,
      duration: 450,
      easing: Easing.out(Easing.exp),
      useNativeDriver: true,
    }).start();
  }, []);

  /* ---------------- Mobile scroll lock ---------------- */

  useEffect(() => {
    if (Platform.OS !== "web") return;

    document.body.style.overflow =
      menuOpen && isMobile ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, isMobile]);

  async function handleLogout() {
    try {
      if (accessToken) await logoutSession(accessToken);
    } catch {
      // noop
    } finally {
      clearAuth();
      setMenuOpen(false);
      router.replace("/");
    }
  }

  /* ================= RENDER ================= */

  return (
    <>
      {/* ================= NAVBAR ================= */}

      <Animated.View
        style={[
          styles.stickyWrapper,
          !isMobile && {
            height: shrinkHeight,
            paddingVertical: shrinkPadding,
            shadowOpacity,
            transform: [{ translateY: slideDown }],
          },
        ]}
      >
        <View style={styles.inner}>
          <View style={styles.row}>
            {/* Brand */}
            <Link
              href="/"
              style={[
                styles.logoRow,
                isMobile && styles.mobileBrandRow,
              ]}
            >
              <Image
                source={require("../../../assets/images/layout/yardwise-owl-trans.png")}
                style={
                  isMobile
                    ? styles.mobileLogoImage
                    : styles.logoImage
                }
                resizeMode="contain"
              />
              <Text
                style={
                  isMobile
                    ? styles.mobileBrandText
                    : styles.logo
                }
              >
                YardWise
              </Text>
            </Link>

            {/* DESKTOP MENU (UNCHANGED) */}
            {!isMobile && (
              <>
                <View style={styles.desktopLinks}>
                  <Link href="/how-it-works"><Pressable><Text>How It Works</Text></Pressable></Link>
                  <Link href="/pricing"><Pressable><Text>Pricing</Text></Pressable></Link>
                  <Link href="/about"><Pressable><Text>About</Text></Pressable></Link>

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
                        style={[
                          styles.chevron,
                          learnOpen && styles.chevronOpen,
                        ]}
                      />
                    </Pressable>

                    {learnOpen && (
                      <View style={styles.learnDropdown}>
                        <Link href="/learn/articles"><Pressable style={styles.dropdownItem}><Text>Articles</Text></Pressable></Link>
                        <Link href="/learn/news"><Pressable style={styles.dropdownItem}><Text>News</Text></Pressable></Link>
                      </View>
                    )}
                  </View>
                </View>

                <View style={styles.desktopCTA}>
                  {user && (
                    <Link href="/account"><Pressable><Text>Account</Text></Pressable></Link>
                  )}
                  {user ? (
                    <Pressable onPress={handleLogout}><Text>Log out</Text></Pressable>
                  ) : (
                    <Link href="/login"><Pressable><Text>Log in</Text></Pressable></Link>
                  )}
                  <Link href="/recommend">
                    <Pressable style={styles.getStarted}>
                      <Text style={{ color: "#fff" }}>Get Report</Text>
                    </Pressable>
                  </Link>
                </View>
              </>
            )}

            {/* MOBILE TOGGLE */}
            {isMobile && (
              <Pressable onPress={() => setMenuOpen(true)}>
                <Ionicons name="menu" size={32} />
              </Pressable>
            )}
          </View>
        </View>
      </Animated.View>

      {/* ================= MOBILE MENU SHEET ================= */}

      {isMobile && menuOpen && (
        <View style={styles.mobileOverlay}>
          <Pressable
            style={styles.backdrop}
            onPress={() => setMenuOpen(false)}
          />

          <View style={styles.mobilePanel}>
            <View style={styles.mobileHeader}>
              <View style={styles.mobileBrandRow}>
                <Image
                  source={require("../../../assets/images/layout/yardwise-owl-trans.png")}
                  style={styles.mobileLogoImage}
                  resizeMode="contain"
                />
                <Text style={styles.mobileBrandText}>YardWise</Text>
              </View>

              <Pressable onPress={() => setMenuOpen(false)}>
                <Ionicons name="close" size={28} />
              </Pressable>
            </View>

            <View style={styles.mobileMenuInner}>
              <Link href="/how-it-works" onPress={() => setMenuOpen(false)}><Pressable><Text style={styles.mobileLink}>How It Works</Text></Pressable></Link>
              <Link href="/pricing" onPress={() => setMenuOpen(false)}><Pressable><Text style={styles.mobileLink}>Pricing</Text></Pressable></Link>
              <Link href="/about" onPress={() => setMenuOpen(false)}><Pressable><Text style={styles.mobileLink}>About</Text></Pressable></Link>

              <View style={styles.divider} />

              <Link href="/learn/articles" onPress={() => setMenuOpen(false)}><Pressable><Text style={styles.mobileLink}>Articles</Text></Pressable></Link>
              <Link href="/learn/news" onPress={() => setMenuOpen(false)}><Pressable><Text style={styles.mobileLink}>News</Text></Pressable></Link>

              <View style={styles.divider} />

              {user ? (
                <Pressable onPress={handleLogout}><Text style={styles.mobileLink}>Log out</Text></Pressable>
              ) : (
                <Link href="/login" onPress={() => setMenuOpen(false)}><Pressable><Text style={styles.mobileLink}>Log in</Text></Pressable></Link>
              )}

              <Link href="/recommend" onPress={() => setMenuOpen(false)}>
                <Pressable style={styles.mobileCTA}>
                  <Text style={styles.mobileCTAText}>
                    Get Your Soil Report
                  </Text>
                </Pressable>
              </Link>
            </View>
          </View>
        </View>
      )}
    </>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  stickyWrapper: {
    position: Platform.OS === "web" ? "fixed" : "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 2000,
    backgroundColor: theme.colors.canvasIvory,
    height: MOBILE_HEADER_HEIGHT,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    shadowOpacity: 0.35,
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
    height: MOBILE_HEADER_HEIGHT,
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    display: "flex",
    height: 42
  },

  logoImage: {
    width: 90,
    height: 50,
    maxHeight: 44,
  },

  logo: {
    fontSize: 28,
    fontWeight: "600",
  },

  mobileBrandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    height: MOBILE_HEADER_HEIGHT,
  },

  mobileLogoImage: {
    width: 50,
    height: 50,
    maxHeight: 50, 
  },

  mobileBrandText: {
    fontSize: 22,
    fontWeight: "600",
    lineHeight: 26,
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

  learnWrapper: { position: "relative" },
  learnTrigger: { flexDirection: "row", alignItems: "center", gap: 6 },
  chevron: { opacity: 0.7 },
  chevronOpen: { transform: [{ rotate: "180deg" }] },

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
    zIndex: 3000,
  },

  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 18,
  },

  mobileOverlay: {
    position: "fixed",
    inset: 0,
    zIndex: 3000,
  },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(20, 40, 80, 0.55)",
  },

  mobilePanel: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.colors.canvasIvory,
    paddingHorizontal: 24,
    paddingBottom: 28,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    maxHeight: "90vh",
  },

  mobileHeader: {
    height: MOBILE_HEADER_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
    overflow: "hidden", // ✅ prevents owl overflow
  },

  mobileMenuInner: {
    gap: 22,
  },

  mobileLink: {
    fontSize: 20,
    paddingVertical: 4,
  },

  divider: {
    height: 1,
    backgroundColor: "rgba(0,0,0,0.08)",
    marginVertical: 16,
  },

  mobileCTA: {
    backgroundColor: theme.colors.moss,
    borderRadius: 24,
    alignItems: "center",
    paddingTop: 14,
    paddingBottom: 14,
    paddingLeft: 15,
    paddingRight: 15, 
  },

  mobileCTAText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
