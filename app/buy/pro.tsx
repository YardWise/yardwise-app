import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import Head from "expo-router/head";
import { useCallback, useEffect } from "react";
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";

import { useAuth } from "../../src/auth/AuthContext";
import Footer from "../../src/components/Layout/Footer";
import { Button } from "../../src/components/UI/Button";
import { Text } from "../../src/components/UI/Text";
import { trackEvent } from "../../src/services/analytics";
import { trackMetaEvent } from "../../src/services/analytics/meta";
import { checkoutProSubscription } from "../../src/services/creditApi";

export default function BuyProSubscriptionPage() {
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
      plan: "pro_subscription",
      billing: "recurring",
      price: 15,
      currency: "USD",
      source: "buy_pro_subscription_page",
    });
  }, []);

  useEffect(() => {
    trackMetaEvent("ViewContent", {
      content_name: "Pro Subscription Checkout",
      content_category: "Subscription",
      value: 15,
      currency: "USD",
    });
  }, []);

  return (
    <>
      <Head>
        <title>YardWise — Pro Subscription</title>
        <meta
          name="description"
          content="Upgrade to YardWise Pro for ongoing, monthly lawn guidance tailored to your soil and goals."
        />
      </Head>

      <View style={[styles.container, isMobile && { paddingTop: 90 }]}>
        {/* ---------- Header ---------- */}
        <View style={styles.header}>
          <Text variant="h2">Get Ongoing Lawn Guidance</Text>
          <Text variant="body" style={styles.subtitle}>
            The Pro Subscription provides continuous monthly guidance, unlimited
            reports, and refined recommendations across all your properties.
          </Text>
        </View>

        {/* ---------- Card ---------- */}
        <View style={styles.card}>
          <Text variant="h3">Pro Subscription</Text>

          <Text variant="h2" style={styles.price}>
            $15
          </Text>

          <Text variant="caption" style={styles.priceSub}>
            Per month
          </Text>

          <Text variant="caption" style={styles.reassurance}>
            Cancel anytime. No long-term commitment.
          </Text>

          <View style={styles.bullets}>
            <Text variant="body">• Unlimited advanced reports</Text>
            <Text variant="body">• Unlimited exports</Text>
            <Text variant="body">• Continuous monthly plan updates</Text>
            <Text variant="body">• No credits required</Text>
            <Text variant="body">• Priority feature updates</Text>
          </View>

          <Button
            title="Continue to Secure Checkout"
            onPress={checkoutProSubscription}
          />

          <Pressable
            onPress={() => router.push("/pricing")}
            style={styles.backLink}
          >
            <Text variant="caption" style={styles.backText}>
              ← Back to Pricing
            </Text>
          </Pressable>
        </View>

        {/* ---------- Trust Block ---------- */}
        <View
          style={[styles.trustWrapper, !isMobile && styles.trustWrapperDesktop]}
        >
          {/* Left Column */}
          <View style={styles.trustCopy}>
            <Text variant="body">✔ Secure payment powered by Stripe</Text>
            <Text variant="body">
              ✔ Built from official soil survey & climate data
            </Text>
            <Text variant="body">✔ Cancel anytime</Text>
            <Text variant="body">✔ No hidden fees</Text>
          </View>

          {/* Right Column */}
          <View
            style={[
              styles.trustVisual,
              isMobile && { alignItems: "flex-start" },
            ]}
          >
            <Image
              source={require("../../assets/images/checkout/PoweredbyStripe-blurple.svg")}
              style={styles.stripeLogo}
              resizeMode="contain"
            />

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

            <View style={styles.trustBadge}>
              <MaterialCommunityIcons
                name="calendar-check-outline"
                size={18}
                color="#2E5939"
              />
              <Text style={styles.badgeText}>Monthly Ongoing Guidance</Text>
            </View>
          </View>
        </View>

        {/* ---------- FAQ ---------- */}
        <View style={styles.faq}>
          <Text variant="h3">Questions</Text>

          <Text variant="body" style={styles.faqQuestion}>
            Can I cancel anytime?
          </Text>
          <Text variant="body" style={styles.faqAnswer}>
            Yes. You can cancel your subscription at any time from your account
            settings.
          </Text>

          <Text variant="body" style={styles.faqQuestion}>
            Do I still need credits?
          </Text>
          <Text variant="body" style={styles.faqAnswer}>
            No. Pro Subscription removes the need for report credits entirely.
          </Text>

          <Text variant="body" style={styles.faqQuestion}>
            Does this cover multiple properties?
          </Text>
          <Text variant="body" style={styles.faqAnswer}>
            Yes. Your subscription applies to all properties in your account.
          </Text>
        </View>
      </View>

      <Footer />
    </>
  );
}

/* ---------------- Styles (MATCH CREDIT PAGE) ---------------- */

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
    backgroundColor: "#F7F6F3",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  badgeText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#1E1E1E",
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
