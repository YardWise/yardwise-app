import { Ionicons } from "@expo/vector-icons";
import { Href, router } from "expo-router";
import React from "react";
import {
  Image,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

/* ───────────────────────────────────────────────
   Data
─────────────────────────────────────────────── */

const SECTIONS: { title: string; links: { label: string; href: Href }[] }[] = [
  {
    title: "Platform",
    links: [
      { label: "Soil Score", href: "/soil-score" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "FAQ", href: "/faqs" },
      { label: "Articles", href: "/learn/articles" },
      { label: "News", href: "/learn/news" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms", href: "/terms-of-service" },
    ],
  },
];

/* ───────────────────────────────────────────────
   Component
─────────────────────────────────────────────── */

export default function Footer() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 900;
  const isTablet = width >= 600 && width < 900;

  return (
    <View style={styles.shadowTopWrapper}>
      {/* MAIN FOOTER */}
      <View style={styles.footer}>
        <View
          style={[
            styles.inner,
            isDesktop ? styles.innerDesktop : styles.innerMobile,
          ]}
        >
          {/* BRAND */}
          <View
            style={[
              styles.brandColumn,
              isTablet && styles.brandTablet,
            ]}
          >
            <Image
              source={require("../../../assets/images/layout/YardWise-logo-inverse.png")}
              style={styles.logoImage}
              resizeMode="contain"
            />

            <Text style={styles.tagline}>
              Helping homeowners understand their soil.
            </Text>

            <View style={styles.socialRow}>
              <SocialIcon
                name="logo-linkedin"
                href="https://www.linkedin.com/company/yardwisehq"
              />
              <SocialIcon
                name="logo-instagram"
                href="https://www.instagram.com/getyardwise"
              />
              <SocialIcon
                name="logo-facebook"
                href="https://www.facebook.com/YardWiseHQ"
              />
            </View>
          </View>

          {/* LINK SECTIONS */}
          <View
            style={[
              styles.sectionsContainer,
              isDesktop && styles.sectionsDesktop,
              isTablet && styles.sectionsTablet,
            ]}
          >
            {SECTIONS.map((section) => (
              <View
                key={section.title}
                style={[styles.column, isTablet && styles.columnTablet]}
              >
                <Text style={styles.columnTitle}>{section.title}</Text>
                {section.links.map((link) => (
                  <FooterLink
                    key={link.label}
                    label={link.label}
                    href={link.href}
                  />
                ))}
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* LEGAL BAR */}
      <View style={styles.legalBar}>
        <View
          style={[
            styles.inner,
            styles.legalInner,
            !isDesktop && styles.legalInnerMobile,
          ]}
        >
          <Text style={styles.legalText}>
            © {new Date().getFullYear()} YardWise. All rights reserved.
          </Text>
        </View>
      </View>
    </View>
  );
}

/* ───────────────────────────────────────────────
   Subcomponents
─────────────────────────────────────────────── */

function FooterLink({ label, href }: { label: string; href: Href }) {
  return (
    <Pressable onPress={() => router.push(href)} style={styles.linkPressable}>
      {(state) => (
        <Text style={[styles.link, (state as any).hovered && styles.linkHovered]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

function FooterLinkSmall({ label, href }: { label: string; href: Href }) {
  return (
    <Pressable onPress={() => router.push(href)}>
      {(state) => (
        <Text
          style={[styles.legalLink, (state as any).hovered && styles.legalLinkHovered]}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

function SocialIcon({
  name,
  href,
}: {
  name: keyof typeof Ionicons.glyphMap;
  href: string;
}) {
  function handlePress() {
    if (Platform.OS === "web") {
      window.open(href, "_blank", "noopener,noreferrer");
    } else {
      Linking.openURL(href);
    }
  }

  return (
    <Pressable
      onPress={handlePress}
      style={styles.socialIcon}
      accessibilityRole="link"
      accessibilityLabel={name}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      {(state) => (
        <Ionicons
          name={name}
          size={22}
          color="white"
          style={{ opacity: (state as any).hovered ? 1 : 0.75 }}
        />
      )}
    </Pressable>
  );
}

/* ───────────────────────────────────────────────
   Styles
─────────────────────────────────────────────── */

const styles = StyleSheet.create({
  shadowTopWrapper: {
    width: "100%",
    shadowColor: theme.colors.deepForest,
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },

  footer: {
    width: "100%",
    paddingVertical: 64,
    backgroundColor: theme.colors.deepForest,
  },

  inner: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: 30,
  },

  /* Desktop: brand left, columns right in one row */
  innerDesktop: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 48,
  },

  /* Mobile + tablet: brand stacked on top */
  innerMobile: {
    flexDirection: "column",
    gap: 40,
  },

  /* ── Brand ── */
  brandColumn: {
    alignItems: "flex-start",
    maxWidth: 280,
  },

  brandTablet: {
    maxWidth: "100%",
    width: "100%",
  },

  logoImage: {
    width: 125,
    height: 125,
    marginBottom: 16,
  },

  tagline: {
    fontSize: 15,
    color: "white",
    opacity: 0.7,
    maxWidth: 240,
    lineHeight: 22,
    marginBottom: 8,
  },

  socialRow: {
    flexDirection: "row",
    marginTop: 18,
    gap: 14,
  },

  socialIcon: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },

  /* ── Link sections container ── */
  sectionsContainer: {
    /* Mobile default: vertical stack */
    flexDirection: "column",
    gap: 32,
  },

  sectionsDesktop: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  sectionsTablet: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 32,
  },

  /* ── Individual column ── */
  column: {
    alignItems: "flex-start",
  },

  /* Tablet: 2 columns per row (~45% each) */
  columnTablet: {
    width: "45%",
  },

  columnTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "white",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 14,
    opacity: 0.55,
  },

  /* ── Links ── */
  linkPressable: {
    marginBottom: 10,
  },

  link: {
    color: "white",
    opacity: 0.85,
    fontSize: 15,
  },

  linkHovered: {
    opacity: 1,
    textDecorationLine: "underline",
  },

  /* ── Legal bar ── */
  legalBar: {
    width: "100%",
    backgroundColor: theme.colors.deepForest,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.12)",
    paddingVertical: 14,
  },

  legalInner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  legalInnerMobile: {
    flexDirection: "column",
    gap: 10,
    alignItems: "flex-start",
  },

  legalText: {
    color: "white",
    opacity: 0.5,
    fontSize: 12,
  },

  legalLinks: {
    flexDirection: "row",
    gap: 20,
  },

  legalLink: {
    color: "white",
    opacity: 0.6,
    fontSize: 12,
  },

  legalLinkHovered: {
    opacity: 1,
    textDecorationLine: "underline",
  },
});
