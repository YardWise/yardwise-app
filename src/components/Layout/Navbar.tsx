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
import { logout } from "../../services/authApi";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

const NAV_HEIGHT_DESKTOP = 96;
const NAV_HEIGHT_MOBILE = 80;

export default function NavBar() {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const { user, accessToken, clearAuth } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);

  // ─── Animations ───────────────────────────────────────────────
  const scrollY = useRef(new Animated.Value(0)).current;
  const slideDown = useRef(new Animated.Value(-NAV_HEIGHT_DESKTOP)).current;

  const mobileMenuHeight = useRef(new Animated.Value(0)).current;
  const mobileContentHeight = useRef(0);

  // ─── Scroll listener (web only) ───────────────────────────────
  useEffect(() => {
    if (Platform.OS !== "web") return;

    const container =
      document.scrollingElement ||
      document.documentElement ||
      document.body;

    const onScroll = () => scrollY.setValue(container.scrollTop);
    container.addEventListener("scroll", onScroll);

    return () => container.removeEventListener("scroll", onScroll);
  }, []);

  // ─── Navbar entrance animation ───────────────────────────────
  useEffect(() => {
    Animated.timing(slideDown, {
      toValue: 0,
      duration: 420,
      easing: Easing.out(Easing.exp),
      useNativeDriver: true,
    }).start();
  }, []);

  // ─── Mobile menu auto-height animation ───────────────────────
  useEffect(() => {
    Animated.timing(mobileMenuHeight, {
      toValue: menuOpen ? mobileContentHeight.current : 0,
      duration: 280,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start();
  }, [menuOpen]);

  // ─── Derived navbar styles ───────────────────────────────────
  const navHeight = scrollY.interpolate({
    inputRange: [0, 120],
    outputRange: [NAV_HEIGHT_DESKTOP, NAV_HEIGHT_MOBILE],
    extrapolate: "clamp",
  });

  const navPadding = scrollY.interpolate({
    inputRange: [0, 120],
    outputRange: [24, 12],
    extrapolate: "clamp",
  });

  const shadowOpacity = scrollY.interpolate({
    inputRange: [0, 20],
    outputRange: [0, 0.14],
    extrapolate: "clamp",
  });

  // ─── Actions ─────────────────────────────────────────────────
  async function handleLogout() {
    try {
      if (accessToken) await logout(accessToken);
    } catch {
      console.warn("Logout failed");
    } finally {
      clearAuth();
      router.replace("/");
    }
  }

  // ─── Render ──────────────────────────────────────────────────
  return (
    <Animated.View
      style={[
        styles.nav,
        {
          height: navHeight,
          paddingVertical: navPadding,
          shadowOpacity,
          transform: [{ translateY: slideDown }],
        },
      ]}
    >
      <View style={styles.inner}>
        {/* ── Header Row ───────────────────── */}
        <View style={styles.row}>
          <Link href="/" style={styles.logoRow}>
            <Image
              source={require("../../../assets/images/layout/yardwise-owl-trans.png")}
              style={styles.logoImage}
              resizeMode="contain"
            />
            <Text style={styles.logo}>YardWise</Text>
          </Link>

          {!isMobile && (
            <>
              <View style={styles.links}>
                <Link href="/how-it-works"><Pressable><Text>How It Works</Text></Pressable></Link>

                <View
                  style={styles.learnWrapper}
                  onMouseEnter={() => setLearnOpen(true)}
                  onMouseLeave={() => setLearnOpen(false)}
                >
                  <Pressable style={styles.learnTrigger}>
                    <Text>Learn</Text>
                    <Ionicons
                      name="chevron-down-outline"
                      size={16}
                      style={[styles.chevron, learnOpen && styles.chevronOpen]}
                    />
                  </Pressable>

                  {learnOpen && (
                    <View style={styles.dropdown}>
                      <Link href="/learn/articles"><Pressable style={styles.dropdownItem}><Text>Articles</Text></Pressable></Link>
                      <Link href="/learn/news"><Pressable style={styles.dropdownItem}><Text>News</Text></Pressable></Link>
                    </View>
                  )}
                </View>

                <Link href="/about"><Pressable><Text>About</Text></Pressable></Link>
              </View>

              <View style={styles.cta}>
                {user && <Link href="/account"><Pressable><Text>Account</Text></Pressable></Link>}
                {user ? (
                  <Pressable onPress={handleLogout}><Text>Log out</Text></Pressable>
                ) : (
                  <Link href="/login"><Pressable><Text>Log in</Text></Pressable></Link>
                )}
                <Link href="/recommend">
                  <Pressable style={styles.primaryBtn}>
                    <Text style={{ color: "#fff" }}>Get Report</Text>
                  </Pressable>
                </Link>
              </View>
            </>
          )}

          {isMobile && (
            <Pressable onPress={() => setMenuOpen(v => !v)}>
              <Ionicons
                name={menuOpen ? "close" : "menu"}
                size={32}
                color={theme.colors.textPrimary}
              />
            </Pressable>
          )}
        </View>

        {/* Divider */}
        {isMobile && menuOpen && <View style={styles.mobileDivider} />}

        {/* ── Mobile Menu ──────────────────── */}
        {isMobile && (
          <Animated.View style={[styles.mobileMenu, { height: mobileMenuHeight }]}>
            <View
              style={styles.mobileInner}
              onLayout={e => {
                mobileContentHeight.current = e.nativeEvent.layout.height;
              }}
            >
              {[
                ["How It Works", "/how-it-works"],
                ["Articles", "/learn/articles"],
                ["News", "/learn/news"],
                ["About", "/about"],
              ].map(([label, href]) => (
                <Link key={href} href={href}>
                  <Pressable><Text style={styles.mobileLink}>{label}</Text></Pressable>
                </Link>
              ))}

              {user && <Link href="/account"><Pressable><Text style={styles.mobileLink}>Account</Text></Pressable></Link>}

              {user ? (
                <Pressable onPress={handleLogout}><Text style={styles.mobileLink}>Log out</Text></Pressable>
              ) : (
                <Link href="/login"><Pressable><Text style={styles.mobileLink}>Log in</Text></Pressable></Link>
              )}

              <Link href="/recommend">
                <Pressable style={styles.mobileCTA}>
                  <Text style={{ color: "#fff", fontSize: 18 }}>Get Report</Text>
                </Pressable>
              </Link>
            </View>
          </Animated.View>
        )}
      </View>
    </Animated.View>
  );
}

// ─── Styles ─────────────────────────────────────────────────────
const styles = StyleSheet.create({
  nav: {
    position: Platform.OS === "web" ? "fixed" : "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 3000,
    backgroundColor: theme.colors.canvasIvory,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
  },

  inner: {
    maxWidth: 1200,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: theme.spacing.xl,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  logoImage: {
    width: 90,
    height: 48,
  },

  logo: {
    fontSize: 28,
    fontWeight: "600",
  },

  links: {
    flexDirection: "row",
    gap: 32,
    alignItems: "center",
  },

  cta: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
  },

  primaryBtn: {
    backgroundColor: theme.colors.moss,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 999,
  },

  learnWrapper: {
    position: "relative",
  },

  learnTrigger: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
  },

  chevron: {
    opacity: 0.6,
  },

  chevronOpen: {
    transform: [{ rotate: "180deg" }],
  },

  dropdown: {
    position: "absolute",
    top: 24,
    left: -12,
    backgroundColor: theme.colors.canvasIvory,
    borderRadius: 10,
    paddingVertical: 8,
    minWidth: 150,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 14,
    zIndex: 4000,
  },

  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 18,
  },

  mobileDivider: {
    height: 1,
    backgroundColor: theme.colors.sageGreen,
    opacity: 0.25,
    marginTop: 12,
  },

  mobileMenu: {
    overflow: "hidden",
  },

  mobileInner: {
    backgroundColor: theme.colors.canvasIvory,
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 20,
  },

  mobileLink: {
    fontSize: 18,
    paddingVertical: 6,
  },

  mobileCTA: {
    backgroundColor: theme.colors.moss,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    width: "100%",
  },
});
