import { Link, useRouter } from "expo-router";
import Head from "expo-router/head";
import { useEffect, useState } from "react";
import { Platform, StyleSheet, View, useWindowDimensions } from "react-native";

import Footer from "../src/components/Layout/Footer";
import { Button } from "../src/components/UI/Button";
import { ConfirmModal } from "../src/components/UI/ConfirmModal";
import { Text } from "../src/components/UI/Text";
import { theme } from "../src/theme";

import { useAuth } from "../src/auth/AuthContext";
import {
  getAccountSummary,
  type AccountSummary,
} from "../src/services/accountApi";
import { trackMetaEvent } from "../src/services/analytics/meta";

// Constants for easier pivoting
const PRICING = {
  PRO_REPORT: 9,
  PRO_REPORT_ORIGINAL: 19,
  SUBSCRIPTION: 15,
  UPGRADE_PRICE: 1,
};

export default function PricingPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const [summary, setSummary] = useState<AccountSummary | null>(null);
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [pendingAction, setPendingAction] = useState<null | (() => void)>(null);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const data = await getAccountSummary();
        setSummary(data);
      } catch {
        /* fail closed */
      }
    })();
  }, [user]);

  const requireAuth = (action: () => void) => {
    if (!user) {
      setPendingAction(() => action);
      setAuthModalVisible(true);
      return;
    }
    action();
  };

  useEffect(() => {
    trackMetaEvent("ViewContent", {
      content_name: "Pricing Page",
      content_category: "Monetization",
    });
  }, []);

  const entitlement = summary?.entitlement;
  const isProSubscriber = entitlement?.plan === "pro";
  const proCredits = entitlement?.proCredits ?? 0;
  const hasUnusedCredit = proCredits > 0;

  /* ---------------- Shared Pro Bullets ---------------- */
  const SharedProBullets = (
    <>
      <Text variant="body">• Precise address-level soil matching</Text>
      <Text variant="body">• Real climate data interpretation</Text>
      <Text variant="body">• Advanced soil interpretation</Text>
      <Text variant="body">• Grass-specific care guidance</Text>
      <Text variant="body">• Seasonal planning insights</Text>
      <Text variant="body">• Exportable PDF report</Text>
    </>
  );

  /* ---------------- Cards ---------------- */

  const FreeCard = (
    <View style={styles.card}>
      <View style={styles.badgeSlot} />
      <Text variant="h3">Free Soil Report</Text>
      <Text variant="h2" style={styles.price}>
        $0
      </Text>
      <Text variant="caption" style={styles.priceSub}>
        free forever
      </Text>

      <Text variant="body" style={styles.description}>
        Understand the "Why." A clear baseline view of your soil and lawn.
      </Text>

      <View style={styles.comparisonBlock}>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Lawn Health
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            Baseline
          </Text>
        </View>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Fix-it Plan
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            General
          </Text>
        </View>
      </View>

      <View style={styles.bullets}>
        <Text variant="body">• Soil texture overview</Text>
        <Text variant="body">• Grass compatibility</Text>
        <Text variant="body">• Basic recommendations</Text>
      </View>

      <Link href="/recommend" asChild>
        <Button
          title="Start Free"
          analyticsEvent="pricing_cta_clicked"
          analyticsParams={{ plan: "free", card: "free" }}
          onPress={() => router.push("/recommend")}
        />
      </Link>
    </View>
  );

  const ProReportCard = (
    <View style={[styles.card, styles.featuredCard]}>
      <View style={styles.badgeSlot}>
        <View style={styles.badge}>
          <Text variant="caption" style={styles.badgeText}>
            BETA LAUNCH SPECIAL
          </Text>
        </View>
      </View>

      <Text variant="h3">The "Fix-It" Report</Text>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <Text variant="h2" style={styles.price}>
          ${PRICING.PRO_REPORT}
        </Text>
        <Text variant="body" style={styles.strikePrice}>
          ${PRICING.PRO_REPORT_ORIGINAL}
        </Text>
      </View>
      <Text variant="caption" style={styles.priceSub}>
        one-time payment
      </Text>

      <Text variant="body" style={styles.description}>
        Stop the guesswork. A custom, step-by-step plan to fix your specific
        grass.
      </Text>

      {/* NEW: Pre-purchase incentive copy */}
      <View style={styles.promoBox}>
        <Text variant="caption" style={styles.promoText}>
          🎁 Unlocks a $1 upgrade path to Pro Guidance.
        </Text>
      </View>

      <View style={styles.comparisonBlock}>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Lawn Health
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            Verified
          </Text>
        </View>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Fix-it Plan
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            Step-by-Step
          </Text>
        </View>
      </View>

      <View style={styles.bullets}>{SharedProBullets}</View>

      <Button
        title={hasUnusedCredit ? "Use Pro Credit" : "Unlock Pro Report"}
        analyticsEvent="pricing_cta_clicked"
        analyticsParams={{
          plan: "pro_report",
          price: PRICING.PRO_REPORT,
          card: "pro_report",
        }}
        onPress={() => requireAuth(() => router.push("/buy/pro-credit"))}
      />
    </View>
  );

  const SubscriptionCard = (
    <View style={styles.card}>
      <View style={styles.badgeSlot} />

      <Text variant="h3">Pro Guidance</Text>
      <Text variant="h2" style={styles.price}>
        {hasUnusedCredit
          ? `$${PRICING.UPGRADE_PRICE}`
          : `$${PRICING.SUBSCRIPTION}`}
      </Text>
      <Text variant="caption" style={styles.priceSub}>
        {hasUnusedCredit ? "special report-owner price" : "per month"}
      </Text>

      {/* NEW: Dynamic copy explaining the $1 deal path */}
      <Text variant="body" style={styles.description}>
        {hasUnusedCredit
          ? "Congrats! Since you've bought a report, you've unlocked our $1 first-month upgrade."
          : "Keep it green year-round. Try a Fix-It report first to unlock a $1 first-month upgrade."}
      </Text>

      <View style={styles.comparisonBlock}>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Lawn Health
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            Optimized
          </Text>
        </View>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Fix-it Plan
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            Monthly Guidance
          </Text>
        </View>
      </View>

      <View style={styles.bullets}>
        {SharedProBullets}
        <View style={styles.bulletDivider} />
        <Text variant="body">• Ongoing seasonal updates</Text>
        <Text variant="body">• Multiple property support</Text>
        <Text variant="body">• Cancel anytime</Text>
      </View>

      <Button
        variant={hasUnusedCredit ? "primary" : "secondary"}
        title={
          isProSubscriber
            ? "Manage Subscription"
            : hasUnusedCredit
              ? "Claim $1 Upgrade"
              : "Subscribe to Pro"
        }
        analyticsEvent="pricing_cta_clicked"
        analyticsParams={{
          plan: "pro",
          price: hasUnusedCredit ? 1 : 15,
          card: "subscription",
        }}
        onPress={() =>
          requireAuth(() =>
            router.push(isProSubscriber ? "/account" : "/buy/pro"),
          )
        }
      />
    </View>
  );

  return (
    <>
      <Head>
        <title>YardWise — Pricing</title>
      </Head>

      <View style={styles.page}>
        <View style={[styles.wrapper, isMobile && { paddingVertical: 90 }]}>
          <View style={[styles.header, isMobile && styles.headerMobile]}>
            <Text variant="h2">Simple, Fair Pricing</Text>
            <Text
              variant="body"
              style={[styles.subtitle, isMobile && styles.subtitleMobile]}
            >
              Start free to see your baseline. Upgrade only when you're ready to
              fix the frustration and take control of your lawn.
            </Text>
          </View>

          <View style={styles.cards}>
            {isMobile ? (
              <>
                {ProReportCard}
                {FreeCard}
                {SubscriptionCard}
              </>
            ) : (
              <>
                {FreeCard}
                {ProReportCard}
                {SubscriptionCard}
              </>
            )}
          </View>
        </View>

        <ConfirmModal
          visible={authModalVisible}
          title="Create an account to continue"
          message="You’ll need a YardWise account to upgrade reports or manage subscriptions."
          onConfirm={() => {
            setAuthModalVisible(false);
            router.push("/login");
          }}
        />
      </View>
      <Footer />
    </>
  );
}

const styles = StyleSheet.create({
  strikePrice: {
    fontSize: 18,
    textDecorationLine: "line-through",
    opacity: 0.4,
    marginTop: 12,
  },
  promoBox: {
    backgroundColor: "rgba(76, 111, 83, 0.1)",
    padding: 8,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(76, 111, 83, 0.2)",
  },
  promoText: {
    color: theme.colors.deepForest,
    fontWeight: "600",
    textAlign: "center",
    fontSize: 13,
  },
  page: { backgroundColor: theme.colors.canvasIvory, position: "relative" },
  wrapper: {
    paddingTop: 100,
    paddingBottom: 140,
    paddingHorizontal: 24,
    maxWidth: 1200,
    alignSelf: "center",
  },
  header: { marginBottom: 40, alignItems: "flex-start" },
  headerMobile: { alignItems: "center" },
  subtitle: { marginTop: 8, opacity: 0.75, maxWidth: 720 },
  subtitleMobile: { textAlign: "center" },
  cards: {
    flexDirection: "row",
    gap: 24,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    flex: 1,
    minWidth: 280,
    maxWidth: 360,
    padding: 24,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.55)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
  },
  featuredCard: {
    borderColor: theme.colors.deepForest,
    backgroundColor: "rgba(255,255,255,0.75)",
    ...(Platform.OS === "web"
      ? { padding: 28, marginTop: -6, marginBottom: -6 }
      : { transform: [{ scale: 1.05 }] }),
  },
  badgeSlot: { minHeight: 28, marginBottom: 4 },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: theme.colors.deepForest,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: { color: "white", fontWeight: "600" },
  price: { marginTop: 12 },
  priceSub: { opacity: 0.6, marginBottom: 12 },
  description: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 16,
    opacity: 0.85,
  },
  comparisonBlock: {
    marginBottom: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
    gap: 6,
    minHeight: 96,
    justifyContent: "center",
  },
  comparisonRow: { flexDirection: "row", justifyContent: "space-between" },
  comparisonLabel: { opacity: 0.6 },
  comparisonValue: { fontWeight: "600" },
  bullets: { gap: 6, marginBottom: 20 },
  bulletDivider: {
    height: 1,
    backgroundColor: "rgba(0,0,0,0.06)",
    marginVertical: 10,
  },
});
