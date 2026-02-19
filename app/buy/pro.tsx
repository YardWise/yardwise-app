import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import Head from "expo-router/head";
import { useCallback, useEffect, useState } from "react";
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
import { ConfirmModal } from "../../src/components/UI/ConfirmModal";
import { Text } from "../../src/components/UI/Text";
import {
  getAccountSummary,
  type AccountSummary,
} from "../../src/services/accountApi";
import { trackEvent } from "../../src/services/analytics";
import { trackMetaEvent } from "../../src/services/analytics/meta";
import { checkoutProSubscription } from "../../src/services/creditApi";

export default function BuyProSubscriptionPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  /* ---------------- State ---------------- */

  const [summary, setSummary] = useState<AccountSummary | null>(null);
  const [authModalVisible, setAuthModalVisible] = useState(false);

  /* ---------------- Auth Guard & Data Fetch ---------------- */

  useFocusEffect(
    useCallback(() => {
      if (!user) return;

      (async () => {
        try {
          const data = await getAccountSummary();
          setSummary(data);
        } catch {
          /* fail closed */
        }
      })();
    }, [user]),
  );

  const entitlement = summary?.entitlement;
  const proCredits = entitlement?.proCredits ?? 0;
  const hasUnusedCredit = proCredits > 0;
  const currentPrice = hasUnusedCredit ? 1 : 15;

  /* ---------------- Analytics — fire once when entitlement is known ---------------- */

  useEffect(() => {
    // For unauthenticated users, user is null so summary never loads — fire immediately.
    // For authenticated users, wait for summary so the price reflects their actual entitlement.
    if (user && !summary) return;

    const price = summary?.entitlement?.proCredits ? 1 : 15;
    const isUpgrade = price === 1;

    trackEvent("checkout_started", {
      plan: "pro_subscription",
      billing: "recurring",
      price,
      currency: "USD",
      source: "buy_pro_subscription_page",
      is_upgrade: isUpgrade,
    });

    trackMetaEvent("ViewContent", {
      content_name: "Pro Subscription Checkout",
      content_category: "Subscription",
      value: price,
      currency: "USD",
    });
  }, [user, summary]);

  return (
    <>
      <Head>
        <title>
          YardWise — {hasUnusedCredit ? "$1 Pro Upgrade" : "Pro Subscription"}
        </title>
      </Head>

      <View style={[styles.container, isMobile && { paddingTop: 90 }]}>
        {/* ---------- Header ---------- */}
        <View style={styles.header}>
          <Text variant="h2">
            {hasUnusedCredit
              ? "Claim Your $1 Pro Upgrade"
              : "Get Ongoing Lawn Guidance"}
          </Text>
          <Text variant="body" style={styles.subtitle}>
            {hasUnusedCredit
              ? "As a Fix-It report owner, you've unlocked a special rate for your first month of Pro Guidance."
              : "The Pro Subscription provides continuous monthly guidance, unlimited reports, and refined recommendations."}
          </Text>
        </View>

        {/* ---------- Card ---------- */}
        <View style={[styles.card, hasUnusedCredit && styles.upgradeCard]}>
          <Text variant="h3">Pro Subscription</Text>

          <View style={styles.priceRow}>
            <Text variant="h2" style={styles.price}>
              ${currentPrice}
            </Text>
            {hasUnusedCredit && (
              <Text variant="body" style={styles.originalPrice}>
                $15
              </Text>
            )}
          </View>

          <Text variant="caption" style={styles.priceSub}>
            {hasUnusedCredit
              ? "First month (Report Owner Discount)"
              : "Per month"}
          </Text>

          <Text variant="caption" style={styles.reassurance}>
            {hasUnusedCredit
              ? "Renews at $15/mo after first month. Cancel anytime."
              : "Cancel anytime. No long-term commitment."}
          </Text>

          <View style={styles.bullets}>
            <Text variant="body">• Unlimited advanced reports</Text>
            <Text variant="body">• Unlimited exports</Text>
            <Text variant="body">• Continuous monthly plan updates</Text>
            <Text variant="body">• Multi-property support</Text>
            <Text variant="body">• Priority feature updates</Text>
          </View>

          <Button
            title={
              hasUnusedCredit
                ? "Claim $1 Upgrade"
                : "Continue to Secure Checkout"
            }
            onPress={() => {
              if (!user) {
                setAuthModalVisible(true);
                return;
              }
              checkoutProSubscription();
            }}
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
          <View style={styles.trustCopy}>
            <Text variant="body">✔ Secure payment via Stripe</Text>
            <Text variant="body">✔ Built on USDA Soil Surveys</Text>
            <Text variant="body">✔ Cancel anytime in 1-click</Text>
          </View>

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
                name="shield-check-outline"
                size={18}
                color="#2E5939"
              />
              <Text style={styles.badgeText}>Verified Data Sources</Text>
            </View>
          </View>
        </View>

        {/* ---------- FAQ ---------- */}
        <View style={styles.faq}>
          <Text variant="h3">Subscription FAQ</Text>

          <Text variant="body" style={styles.faqQuestion}>
            How does the $1 upgrade work?
          </Text>
          <Text variant="body" style={styles.faqAnswer}>
            Because you purchased a Pro Report, your first month of the
            subscription is just $1. After 30 days, it will renew at the
            standard $15/mo rate unless cancelled.
          </Text>

          <Text variant="body" style={styles.faqQuestion}>
            Can I cancel immediately?
          </Text>
          <Text variant="body" style={styles.faqAnswer}>
            Yes. You can cancel 1 minute after subscribing if you like. You will
            keep your Pro access for the remainder of the billing cycle.
          </Text>
        </View>
      </View>

      <Footer />

      <ConfirmModal
        visible={authModalVisible}
        title="Create an account to continue"
        message="You'll need a YardWise account to upgrade reports or manage subscriptions."
        confirmLabel="Create Account"
        onConfirm={() => {
          setAuthModalVisible(false);
          router.push("/login");
        }}
        onCancel={() => setAuthModalVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 120,
    paddingBottom: 120,
    maxWidth: 900,
    alignSelf: "center",
  },
  header: { marginBottom: 32 },
  subtitle: { marginTop: 8, opacity: 0.75 },
  card: {
    padding: 28,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.75)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
    ...(Platform.OS === "web" && { boxShadow: "0 8px 24px rgba(0,0,0,0.05)" }),
  },
  upgradeCard: {
    borderColor: "#2E5939",
    borderWidth: 2,
    backgroundColor: "#F7F9F7",
  },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  price: { marginTop: 12 },
  originalPrice: {
    fontSize: 20,
    textDecorationLine: "line-through",
    opacity: 0.3,
    marginTop: 12,
  },
  priceSub: { opacity: 0.7 },
  reassurance: { opacity: 0.8, marginBottom: 16, fontWeight: "600" },
  bullets: { gap: 8, marginBottom: 24 },
  backLink: { marginTop: 16, alignItems: "center" },
  backText: { opacity: 0.6 },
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
  trustCopy: { flex: 1, gap: 12 },
  trustVisual: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-end",
    gap: 15,
  },
  stripeLogo: { height: 32, resizeMode: "contain" },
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
  badgeText: { fontSize: 13, fontWeight: "500", color: "#1E1E1E" },
  faq: { marginTop: 30, gap: 8 },
  faqQuestion: { marginTop: 16, fontWeight: "600" },
  faqAnswer: { opacity: 0.75 },
});
