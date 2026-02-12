import { useFocusEffect, useRouter } from "expo-router";
import Head from "expo-router/head";
import { useCallback, useEffect } from "react";
import {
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
      plan: "pro_report",
      billing: "one_time",
      price: 19,
      currency: "USD",
      source: "buy_pro_credit_page",
    });
  }, [user]);

  useEffect(() => {
    if (!user) return;

    trackMetaEvent("ViewContent", {
      content_name: "Pro Credit Checkout",
      content_category: "One-Time Purchase",
      value: 19,
      currency: "USD",
    });
  }, [user]);

  /* ---------------- Render ---------------- */

  return (
    <>
      <Head>
        <title>Yardwise — Pro Credit</title>
        <meta
          name="description"
          content="Unlock YardWise Pro for advanced soil metrics, seasonal scheduling, and priority support."
        />
      </Head>
      <View style={[styles.container, isMobile && { paddingTop: 90 }]}>
        <View style={styles.header}>
          <Text variant="h2">Buy Pro Report Credit</Text>
          <Text variant="body" style={styles.subtitle}>
            Pro Report Credits let you unlock advanced analysis and
            recommendations for one existing report.
          </Text>
        </View>

        <View style={styles.card}>
          <Text variant="h3">Pro Report Credit</Text>

          <Text variant="h2" style={styles.price}>
            $19
          </Text>
          <Text variant="caption" style={styles.priceSub}>
            one-time purchase
          </Text>

          <View style={styles.bullets}>
            <Text variant="body">• Unlocks one existing report</Text>
            <Text variant="body">• Advanced soil analysis & insights</Text>
            <Text variant="body">• Exportable PDF</Text>
            <Text variant="body">• Credit never expires</Text>
          </View>

          <Button title="Continue to Checkout" onPress={checkoutProCredit} />

          <TouchableOpacity
            onPress={() => router.push("/pricing")}
            style={styles.backLink}
          >
            <Text variant="caption" style={styles.backText}>
              ← Back to Pricing
            </Text>
          </TouchableOpacity>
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
