import { Ionicons } from "@expo/vector-icons";
import { Href, router } from "expo-router";
import React from "react";
import {
  Image,
  Linking,
  Platform,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

/* ───────────────────────────────────────────────
   Component
─────────────────────────────────────────────── */

export default function Footer() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 900;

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
          <View style={[styles.column, styles.brandColumn]}>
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

          {/* PRODUCT */}
          <View style={styles.column}>
            <Text style={styles.columnTitle}>Product</Text>
            <FooterLink label="Soil Score" href="/soil-score" />
            <FooterLink label="How It Works" href="/how-it-works" />
            <FooterLink label="Pricing" href="/pricing" />
            <FooterLink label="FAQ" href="/faqs" />
          </View>

          {/* COMPANY */}
          <View style={styles.column}>
            <Text style={styles.columnTitle}>Company</Text>
            <FooterLink label="About" href="/about" />
            <FooterLink label="Contact" href="/contact" />
            <FooterLink label="Careers" href="/careers" />
          </View>

          {/* LEGAL */}
          <View style={styles.column}>
            <Text style={styles.columnTitle}>Legal</Text>
            <FooterLink label="Privacy Policy" href="/privacy-policy" />
            <FooterLink label="Terms of Service" href="/terms-of-service" />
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

          <View style={styles.legalLinks}>
            <FooterLinkSmall label="Privacy Policy" href="/privacy-policy" />
            <FooterLinkSmall
              label="Terms of Service"
              href="/terms-of-service"
            />
          </View>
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
    <TouchableOpacity onPress={() => router.push(href)}>
      <Text style={styles.link}>{label}</Text>
    </TouchableOpacity>
  );
}

function FooterLinkSmall({ label, href }: { label: string; href: Href }) {
  return (
    <TouchableOpacity onPress={() => router.push(href)}>
      <Text style={styles.legalLink}>{label}</Text>
    </TouchableOpacity>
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
    <TouchableOpacity
      onPress={handlePress}
      style={styles.socialIcon}
      accessibilityRole="link"
      accessibilityLabel={name}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <Ionicons name={name} size={22} color="white" style={{ opacity: 0.85 }} />
    </TouchableOpacity>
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
    paddingVertical: 60,
    backgroundColor: theme.colors.deepForest,
  },

  inner: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: 30,
  },

  innerDesktop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  innerMobile: {
    flexDirection: "column",
    gap: 36,
  },

  column: {
    alignItems: "flex-start",
  },

  brandColumn: {
    maxWidth: 300,
  },

  /* Stronger column titles */
  columnTitle: {
    fontSize: 16,
    // fontFamily: "Avenir-Demi",
    color: "white",
    marginBottom: 12,
    letterSpacing: 0.3,
    fontWeight: "600",
  },

  link: {
    color: "white",
    opacity: 0.85,
    fontSize: 15,
    marginBottom: 8,
  },

  tagline: {
    fontSize: 16,
    color: "white",
    opacity: 0.7,
    maxWidth: 260,
    lineHeight: 20,
    marginBottom: 8,
  },

  logoImage: {
    width: 125,
    height: 125,
    marginBottom: 16,
  },

  socialRow: {
    flexDirection: "row",
    marginTop: 18,
    gap: 14,
  },

  socialIcon: {
    opacity: 0.85,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },

  /* LEGAL BAR */
  legalBar: {
    width: "100%",
    backgroundColor: theme.colors.deepForest,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.15)",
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
    opacity: 0.6,
    fontSize: 12,
  },

  legalLinks: {
    flexDirection: "row",
    gap: 20,
  },

  legalLink: {
    color: "white",
    opacity: 0.7,
    fontSize: 12,
  },
});
