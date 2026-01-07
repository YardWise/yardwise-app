import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  Linking,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function Footer() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 900;

  return (
    <View style={styles.shadowTopWrapper}>
      {/* MAIN FOOTER */}
      <View style={styles.footer}>
        <View style={[styles.inner, isDesktop && styles.innerDesktop]}>

          {/* COLUMN 1 — BRAND */}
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
                href="https://linkedin.com"
              />
              <SocialIcon
                name="logo-instagram"
                href="https://instagram.com"
              />
              <SocialIcon
                name="logo-facebook"
                href="https://facebook.com"
              />
            </View>
          </View>

          {/* COLUMN 2 */}
          <View style={styles.column}>
            <Text style={styles.columnTitle}>Product</Text>
            <FooterLink label="Features" href="/#features" />
            <FooterLink label="Pricing" href="/pricing" />
            <FooterLink label="FAQ" href="/faqs" />
          </View>

          {/* COLUMN 3 */}
          <View style={styles.column}>
            <Text style={styles.columnTitle}>Company</Text>
            <FooterLink label="About" href="/about" />
            <FooterLink label="Contact" href="/contact" />
            <FooterLink label="Careers" href="/careers" />
          </View>

          {/* COLUMN 4 */}
          <View style={styles.column}>
            <Text style={styles.columnTitle}>Legal</Text>
            <FooterLink label="Privacy Policy" href="/privacy-policy" />
            <FooterLink label="Terms of Service" href="/terms-of-service" />
          </View>

        </View>
      </View>

      {/* LEGAL BAR */}
      <View style={styles.legalBar}>
        <View style={[styles.inner, styles.legalInner]}>
          <Text style={styles.legalText}>
            © {new Date().getFullYear()} YardWise. All rights reserved.
          </Text>

          <View style={styles.legalLinks}>
            <FooterLinkSmall label="Privacy Policy" href="/privacy-policy" />
            <FooterLinkSmall label="Terms of Service" href="/terms-of-service" />
          </View>
        </View>
      </View>
    </View>
  );
}

/* -------------------------------- LINKS -------------------------------- */

function FooterLink({ label, href }: { label: string; href: string }) {
  return (
    <TouchableOpacity onPress={() => router.push(href)}>
      <Text style={styles.link}>{label}</Text>
    </TouchableOpacity>
  );
}

function FooterLinkSmall({ label, href }: { label: string; href: string }) {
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
  name: any;
  href: string;
}) {
  return (
    <TouchableOpacity
      onPress={() => Linking.openURL(href)}
      style={styles.socialIcon}
      accessibilityLabel={name}
    >
      <Ionicons
        name={name}
        size={20}
        color="white"
        style={{ opacity: 0.85 }}
      />
    </TouchableOpacity>
  );
}

/* -------------------------------- STYLES -------------------------------- */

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

  /* GLOBAL INNER WRAPPER */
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

  column: {
    alignItems: "flex-start",
    marginBottom: 40,
  },

  brandColumn: {
    alignItems: "flex-start",
  },

  columnTitle: {
    fontSize: 16,
    color: "white",
    marginBottom: 10,
    opacity: 0.9,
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
  },

  logoImage: {
    width: 125,
    height: 125, // taller than wide — matches owl proportions
    marginBottom: 16,
  },

  socialRow: {
    flexDirection: "row",
    marginTop: 18,
    gap: 14,
  },

  socialIcon: {
    opacity: 0.85,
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
