import { useFocusEffect, useRouter } from "expo-router";
import Head from "expo-router/head";
import { useCallback } from "react";
import { Pressable, StyleSheet, View, useWindowDimensions } from "react-native";

import { useAuth } from "../../src/auth/AuthContext";
import Footer from "../../src/components/Layout/Footer";
import { Button } from "../../src/components/UI/Button";
import { Text } from "../../src/components/UI/Text";
import { checkoutProSubscription } from "../../src/services/creditApi";

import { useEffect } from "react";
import { trackEvent } from "../../src/services/analytics";
import { trackMetaEvent } from "../../src/services/analytics/meta";

export default function BuyProSubscriptionPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  /* ---------------- Auth Guard (Expo-safe) ---------------- */

  useFocusEffect(
    useCallback(() => {
      if (!user) {
        router.replace("/login");
      }
    }, [user]),
  );

  if (!user) {
    return null;
  }

  useEffect(() => {
    if (!user) return;

    trackEvent("checkout_started", {
      plan: "pro_subscription",
      billing: "recurring",
      price: 15,
      currency: "USD",
      source: "buy_pro_subscription_page",
    });
  }, [user]);

  useEffect(() => {
    if (!user) return;

    trackMetaEvent("ViewContent", {
      content_name: "Pro Subscription Checkout",
      content_category: "Subscription",
      value: 15,
      currency: "USD",
    });
  }, [user]);

  return (
    <>
      <Head>
        <title>Yardwise — Pro Subscription</title>
        <meta
          name="description"
          content="Unlock YardWise Pro for advanced soil metrics, seasonal scheduling, and priority support."
        />
      </Head>
      <View style={[styles.container, isMobile && { paddingTop: 90 }]}>
        <View style={styles.header}>
          <Text variant="h2">Upgrade to Pro</Text>
          <Text variant="body" style={styles.subtitle}>
            The Pro Subscription unlocks unlimited advanced reports, exports,
            and insights across all your properties.
          </Text>
        </View>

        <View style={styles.card}>
          <Text variant="h3">Pro Subscription</Text>

          <Text variant="h2" style={styles.price}>
            $15
          </Text>
          <Text variant="caption" style={styles.priceSub}>
            per month
          </Text>

          <View style={styles.bullets}>
            <Text variant="body">• Unlimited advanced reports</Text>
            <Text variant="body">• Unlimited exports</Text>
            <Text variant="body">• No credits required</Text>
            <Text variant="body">• Cancel anytime</Text>
          </View>

          <Button
            title="Continue to Checkout"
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
    padding: 24,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.55)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
  },

  price: {
    marginTop: 12,
  },

  priceSub: {
    opacity: 0.6,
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
});
