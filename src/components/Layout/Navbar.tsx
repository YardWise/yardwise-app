import { Ionicons } from "@expo/vector-icons";
import { Link, router, usePathname } from "expo-router";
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
import { trackNavClick } from "../../services/analytics";
import { logoutSession } from "../../services/authApi";
import { theme } from "../../theme";
import { Button } from "../UI/Button";
import { Text } from "../UI/Text";

const MOBILE_HEADER_HEIGHT = 60;

export default function NavBar() {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const [menuOpen, setMenuOpen] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);

  const { user, accessToken, clearAuth } = useAuth();
  const pathname = usePathname();

  // Close the mobile menu whenever the active route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const scrollY = useRef(new Animated.Value(0)).current;
  const slideDown = useRef(new Animated.Value(-50)).current;
  const navRef = useRef<Animated.View>(null);

  // Scroll listener — uses capture phase to catch events on the root
  // scroll container (a div with overflow-y: scroll), not window.
  // Box-shadow is updated directly on the DOM element since React Native Web
  // compiles shadow props to static CSS classes that the Animated API can't update.
  useEffect(() => {
    if (Platform.OS !== "web" || isMobile) return;
    const handler = (e: Event) => {
      const scrollTop = (e.target as HTMLElement).scrollTop ?? 0;
      scrollY.setValue(scrollTop);
      const nav = navRef.current as unknown as HTMLElement;
      if (nav) {
        const t = Math.min(scrollTop / 60, 1);
        nav.style.boxShadow = `0 4px 16px rgba(0, 0, 0, ${(t * 0.12).toFixed(3)})`;
      }
    };
    document.addEventListener("scroll", handler, true);
    return () => document.removeEventListener("scroll", handler, true);
  }, [isMobile]);

  const shrinkHeight = scrollY.interpolate({
    inputRange: [0, 120],
    outputRange: [80, 60],
    extrapolate: "clamp",
  });

  // Slide-in on mount
  useEffect(() => {
    Animated.timing(slideDown, {
      toValue: 0,
      duration: 450,
      easing: Easing.out(Easing.exp),
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    if (Platform.OS !== "web") return;
    document.body.style.overflow = menuOpen && isMobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, isMobile]);

  async function handleLogout() {
    try {
      if (accessToken) await logoutSession(accessToken);
    } catch {
    } finally {
      clearAuth();
      setMenuOpen(false);
      router.replace("/");
    }
  }

  return (
    <>
      <Animated.View
        ref={navRef}
        style={[
          styles.stickyWrapper,
          !isMobile && {
            height: shrinkHeight,
            transform: [{ translateY: slideDown }],
          },
        ]}
      >
        <View style={styles.inner}>
          <View style={styles.row}>
            <Link
              href="/"
              onPress={() =>
                trackNavClick({
                  name: "Brand",
                  href: "/",
                  device: isMobile ? "mobile" : "desktop",
                })
              }
              style={[styles.logoRow, isMobile && styles.mobileBrandRow]}
            >
              <Image
                source={require("../../../assets/images/layout/yardwise-owl-trans.png")}
                style={isMobile ? styles.mobileLogoImage : styles.logoImage}
                resizeMode="contain"
              />
              <Text style={isMobile ? styles.mobileBrandText : styles.logo}>
                YardWise
              </Text>
            </Link>

            {!isMobile && (
              <>
                <View style={styles.desktopLinks}>
                  <Link href="/how-it-works" asChild>
                    <Pressable
                      onPress={() =>
                        trackNavClick({
                          name: "How It Works",
                          href: "/how-it-works",
                          device: "desktop",
                        })
                      }
                    >
                      <Text style={styles.desktopNavText}>How It Works</Text>
                    </Pressable>
                  </Link>

                  <Link href="/pricing" asChild>
                    <Pressable
                      onPress={() =>
                        trackNavClick({
                          name: "Pricing",
                          href: "/pricing",
                          device: "desktop",
                        })
                      }
                    >
                      <Text style={styles.desktopNavText}>Pricing</Text>
                    </Pressable>
                  </Link>

                  <Link href="/about" asChild>
                    <Pressable
                      onPress={() =>
                        trackNavClick({
                          name: "About",
                          href: "/about",
                          device: "desktop",
                        })
                      }
                    >
                      <Text style={styles.desktopNavText}>About</Text>
                    </Pressable>
                  </Link>

                  <View
                    style={styles.learnWrapper as any}
                    onMouseEnter={() => setLearnOpen(true)}
                    onMouseLeave={() => setLearnOpen(false)}
                  >
                    <Pressable style={styles.learnTrigger}>
                      <Text style={styles.desktopNavText}>Learn</Text>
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
                        <Link href="/learn/articles" asChild>
                          <Pressable
                            style={styles.dropdownItem}
                            onPress={() =>
                              trackNavClick({
                                name: "Learn Articles",
                                href: "/learn/articles",
                                device: "desktop",
                              })
                            }
                          >
                            <Text style={styles.desktopNavText}>Articles</Text>
                          </Pressable>
                        </Link>

                        <Link href="/learn/news" asChild>
                          <Pressable
                            style={styles.dropdownItem}
                            onPress={() =>
                              trackNavClick({
                                name: "Learn News",
                                href: "/learn/news",
                                device: "desktop",
                              })
                            }
                          >
                            <Text style={styles.desktopNavText}>News</Text>
                          </Pressable>
                        </Link>
                      </View>
                    )}
                  </View>
                </View>

                <View style={styles.desktopCTA}>
                  {user && (
                    <Link href="/account" asChild>
                      <Pressable
                        onPress={() =>
                          trackNavClick({
                            name: "Account",
                            href: "/account",
                            device: "desktop",
                          })
                        }
                      >
                        <Text style={styles.desktopNavText}>Account</Text>
                      </Pressable>
                    </Link>
                  )}

                  {user ? (
                    <Pressable onPress={handleLogout}>
                      <Text style={styles.desktopNavText}>Log out</Text>
                    </Pressable>
                  ) : (
                    <Link href="/login" asChild>
                      <Pressable
                        onPress={() =>
                          trackNavClick({
                            name: "Log In",
                            href: "/login",
                            device: "desktop",
                          })
                        }
                      >
                        <Text style={styles.desktopNavText}>Log in</Text>
                      </Pressable>
                    </Link>
                  )}

                  <Button
                    title="Get Your Soil Score"
                    analyticsEvent="rec_cta_clicked"
                    analyticsParams={{
                      billing: "none",
                      location: "Navbar",
                    }}
                    onPress={() => router.push("/soil-score")}
                  />
                </View>
              </>
            )}

            {isMobile && (
              <Pressable onPress={() => setMenuOpen(true)}>
                <Ionicons name="menu" size={32} />
              </Pressable>
            )}
          </View>
        </View>
      </Animated.View>

      {/* MOBILE MENU */}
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
              <Link href="/how-it-works" asChild>
                <Pressable
                  onPress={() => {
                    trackNavClick({
                      name: "How It Works",
                      href: "/how-it-works",
                      device: "mobile",
                    });
                    setMenuOpen(false);
                  }}
                >
                  <Text style={styles.mobileLink}>How It Works</Text>
                </Pressable>
              </Link>

              <Link href="/pricing" asChild>
                <Pressable
                  onPress={() => {
                    trackNavClick({
                      name: "Pricing",
                      href: "/pricing",
                      device: "mobile",
                    });
                    setMenuOpen(false);
                  }}
                >
                  <Text style={styles.mobileLink}>Pricing</Text>
                </Pressable>
              </Link>

              <Link href="/about" asChild>
                <Pressable
                  onPress={() => {
                    trackNavClick({
                      name: "About",
                      href: "/about",
                      device: "mobile",
                    });
                    setMenuOpen(false);
                  }}
                >
                  <Text style={styles.mobileLink}>About</Text>
                </Pressable>
              </Link>

              <View style={styles.divider} />

              <Link href="/learn/articles" asChild>
                <Pressable
                  onPress={() => {
                    trackNavClick({
                      name: "Learn Articles",
                      href: "/learn/articles",
                      device: "mobile",
                    });
                    setMenuOpen(false);
                  }}
                >
                  <Text style={styles.mobileLink}>Articles</Text>
                </Pressable>
              </Link>

              <Link href="/learn/news" asChild>
                <Pressable
                  onPress={() => {
                    trackNavClick({
                      name: "Learn News",
                      href: "/learn/news",
                      device: "mobile",
                    });
                    setMenuOpen(false);
                  }}
                >
                  <Text style={styles.mobileLink}>News</Text>
                </Pressable>
              </Link>

              <View style={styles.divider} />

              {user && (
                <Link href="/account" asChild>
                  <Pressable
                    onPress={() => {
                      trackNavClick({
                        name: "Account",
                        href: "/account",
                        device: "mobile",
                      });
                      setMenuOpen(false);
                    }}
                  >
                    <Text style={styles.mobileLink}>Account</Text>
                  </Pressable>
                </Link>
              )}

              {user ? (
                <Pressable
                  onPress={async () => {
                    await handleLogout();
                    setMenuOpen(false);
                  }}
                >
                  <Text style={styles.mobileLink}>Log out</Text>
                </Pressable>
              ) : (
                <Link href="/login" asChild>
                  <Pressable
                    onPress={() => {
                      trackNavClick({
                        name: "Log In",
                        href: "/login",
                        device: "mobile",
                      });
                      setMenuOpen(false);
                    }}
                  >
                    <Text style={styles.mobileLink}>Log in</Text>
                  </Pressable>
                </Link>
              )}

              <Button
                title="Get Your Soil Score"
                onPress={() => {
                  setMenuOpen(false);
                  router.push("/soil-score");
                }}
              />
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
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 16,
    // Mobile: subtle always-on shadow. Desktop: animated via scrollY interpolation.
    shadowOpacity: 0.08,
  },

  inner: {
    width: "100%",
    maxWidth: 1200,
    alignSelf: "center",
    paddingHorizontal: theme.spacing.xl,
    height: "100%",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: "100%",
  },

  logoRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  logoImage: {
    width: 55,
    height: 60,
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
    width: 44,
    height: 44,
  },

  mobileBrandText: {
    fontSize: 22,
    fontWeight: "600",
  },

  desktopLinks: {
    flexDirection: "row",
    gap: 32,
    alignItems: "center",
  },

  desktopNavText: {
    fontWeight: "500",
  },

  desktopCTA: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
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
    overflow: "hidden",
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
});
