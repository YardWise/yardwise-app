import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import Head from "expo-router/head";
import { useCallback, useEffect } from "react";
import {
  Image,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { useAuth } from "../../src/auth/AuthContext";
import Footer from "../../src/components/Layout/Footer";
import { Button } from "../../src/components/UI/Button";
import { Text } from "../../src/components/UI/Text";
import { trackEvent } from "../../src/services/analytics/analytics";
import { trackMetaEvent } from "../../src/services/analytics/meta";
import { checkoutProCredit } from "../../src/services/creditApi";

export default function BuyProCreditPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  /* ---------------- Auth Guard ---------------- */

  useFocusEffect(
    useCallback(() => {
      if (!user) {
        router.replace("/login");
      }
    }, [user]),
  );

  if (!user) return null;

  /* ---------------- Analytics ---------------- */

  useEffect(() => {
    trackEvent("checkout_started", {
      plan: "pro_report",
      billing: "one_time",
      price: 19,
      currency: "USD",
      source: "buy_pro_credit_page",
    });
  }, []);

  useEffect(() => {
    trackMetaEvent("ViewContent", {
      content_name: "Pro Credit Checkout",
      content_category: "One-Time Purchase",
      value: 19,
      currency: "USD",
    });
  }, []);

  /* ---------------- Render ---------------- */

  return (
    <>
      <Head>
        <title>YardWise — Pro Report Upgrade</title>
        <meta
          name="description"
          content="Upgrade your YardWise report with a complete, science-backed lawn plan tailored to your address and goals."
        />
      </Head>

      <View style={[styles.container, isMobile && { paddingTop: 90 }]}>
        {/* ---------- Header ---------- */}
        <View style={styles.header}>
          <Text variant="h2">Unlock Your Complete Lawn Plan</Text>
          <Text variant="body" style={styles.subtitle}>
            Upgrade your existing report with a detailed, step-by-step lawn plan
            built from real soil and climate data for your exact address.
          </Text>
        </View>

        {/* ---------- Card ---------- */}
        <View style={styles.card}>
          <Text variant="h3">Pro Report Credit</Text>

          <Text variant="h2" style={styles.price}>
            $19
          </Text>

          <Text variant="caption" style={styles.priceSub}>
            One-time purchase
          </Text>

          <Text variant="caption" style={styles.reassurance}>
            No subscription. No recurring charges.
          </Text>

          <View style={styles.bullets}>
            <Text variant="body">• Personalized step-by-step lawn plan</Text>
            <Text variant="body">• Current month action checklist</Text>
            <Text variant="body">• Seasonal planning roadmap</Text>
            <Text variant="body">• Grass-specific care guidance</Text>
            <Text variant="body">• Exportable PDF report</Text>
            <Text variant="body">• Credit never expires</Text>
          </View>

          <Button
            title="Continue to Secure Checkout"
            onPress={checkoutProCredit}
          />

          <TouchableOpacity
            onPress={() => router.push("/pricing")}
            style={styles.backLink}
          >
            <Text variant="caption" style={styles.backText}>
              ← Back to Pricing
            </Text>
          </TouchableOpacity>
        </View>

        {/* ---------- Trust Block ---------- */}
        <View
          style={[styles.trustWrapper, !isMobile && styles.trustWrapperDesktop]}
        >
          {/* Left Column - Copy */}
          <View style={styles.trustCopy}>
            <Text variant="body">✔ Secure payment powered by Stripe</Text>
            <Text variant="body">
              ✔ Built from official soil survey & climate data
            </Text>
            <Text variant="body">✔ One-time upgrade per report</Text>
            <Text variant="body">✔ No subscription required</Text>
          </View>

          {/* Right Column - Visual Badges */}
          <View
            style={[
              styles.trustVisual,
              isMobile && { alignItems: "flex-start" },
            ]}
          >
            {/* Stripe Pill */}
            <View style={styles.imagePill}>
              <Image
                source={require("../../assets/images/checkout/PoweredbyStripe-blurple.svg")}
                style={styles.stripeLogo}
                resizeMode="contain"
              />
            </View>

            {/* Soil Data Badge */}
            <View style={styles.trustBadge}>
              <MaterialCommunityIcons
                name="layers-outline"
                size={18}
                color="#2E5939"
              />
              <Text style={styles.badgeText}>
                Built on USDA & ISRIC Soil Data
              </Text>
            </View>

            {/* One-Time Upgrade Badge */}
            <View style={styles.trustBadge}>
              <MaterialCommunityIcons
                name="credit-card-outline"
                size={18}
                color="#2E5939"
              />
              <Text style={styles.badgeText}>One-Time Upgrade</Text>
            </View>
          </View>
        </View>

        {/* ---------- FAQ ---------- */}
        <View style={styles.faq}>
          <Text variant="h3">Questions</Text>

          <Text variant="body" style={styles.faqQuestion}>
            Is this a subscription?
          </Text>
          <Text variant="body" style={styles.faqAnswer}>
            No. This is a one-time upgrade for one existing report.
          </Text>

          <Text variant="body" style={styles.faqQuestion}>
            Does my credit expire?
          </Text>
          <Text variant="body" style={styles.faqAnswer}>
            No. Once purchased, it stays on your account until used.
          </Text>

          <Text variant="body" style={styles.faqQuestion}>
            Can I upgrade multiple properties?
          </Text>
          <Text variant="body" style={styles.faqAnswer}>
            Yes. Each property requires one Pro credit.
          </Text>
        </View>
      </View>

      <Footer />
    </>
  );
}

/* ---------------- Styles ---------------- */

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 120,
    paddingBottom: 120,
    maxWidth: 900,
    alignSelf: "center",
  },

  header: {
    marginBottom: 32,
  },

  subtitle: {
    marginTop: 8,
    opacity: 0.75,
  },

  card: {
    padding: 28,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.75)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
    ...(Platform.OS === "web" && {
      boxShadow: "0 8px 24px rgba(0,0,0,0.05)",
    }),
  },

  price: {
    marginTop: 12,
  },

  priceSub: {
    opacity: 0.7,
  },

  reassurance: {
    opacity: 0.8,
    marginBottom: 16,
  },

  bullets: {
    gap: 8,
    marginBottom: 24,
  },

  backLink: {
    marginTop: 16,
    alignItems: "center",
  },

  backText: {
    opacity: 0.6,
  },

  /* ---------- Trust Section ---------- */

  trustWrapper: {
    marginTop: 50,
    paddingTop: 40,
    paddingBottom: 40,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
    gap: 32,
  },

  trustWrapperDesktop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "stretch",
  },

  trustCopy: {
    flex: 1,
    gap: 12,
  },

  trustVisual: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-end",
    gap: 15,
  },

  stripeLogo: {
    height: 32,
    resizeMode: "contain",
  },

  trustBadge: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    backgroundColor: "#F7F6F3", // subtle warm neutral (matches your site)
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  badgeText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#1E1E1E", // strong readable text
  },

  faq: {
    marginTop: 30,
    gap: 8,
  },

  faqQuestion: {
    marginTop: 16,
    fontWeight: "600",
  },

  faqAnswer: {
    opacity: 0.75,
  },
});
