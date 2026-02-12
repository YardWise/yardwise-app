import { Link, useRouter } from "expo-router";
import Head from "expo-router/head";
import { useEffect, useState } from "react";
import { Platform, StyleSheet, View, useWindowDimensions } from "react-native";

import Footer from "../src/components/Layout/Footer";
import { Button } from "../src/components/UI/Button";
import { ConfirmModal } from "../src/components/UI/ConfirmModal";
import { Text } from "../src/components/UI/Text";
import { theme } from "../src/theme";

import { trackMetaEvent } from "../src/services/analytics/meta";

import { useAuth } from "../src/auth/AuthContext";
import {
  getAccountSummary,
  type AccountSummary,
} from "../src/services/accountApi";

export default function PricingPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  /* ---------------- State ---------------- */

  const [summary, setSummary] = useState<AccountSummary | null>(null);
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [pendingAction, setPendingAction] = useState<null | (() => void)>(null);

  /* ---------------- Effects ---------------- */

  useEffect(() => {
    if (!user) return;

    (async () => {
      try {
        const data = await getAccountSummary();
        setSummary(data);
      } catch {
        // fail closed
      }
    })();
  }, [user]);

  /* ---------------- Auth Guard ---------------- */

  const requireAuth = (action: () => void) => {
    if (!user) {
      setPendingAction(() => action);
      setAuthModalVisible(true);
      return;
    }
    action();
  };

  /* ---------------- Analytics ---------------- */
  useEffect(() => {
    trackMetaEvent("ViewContent", {
      content_name: "Pricing Page",
      content_category: "Monetization",
    });
  }, []);

  /* ---------------- Derived Entitlement ---------------- */

  const entitlement = summary?.entitlement;
  const isProSubscriber = entitlement?.plan === "pro";
  const proCredits = entitlement?.proCredits ?? 0;
  const hasUnusedCredit = proCredits > 0;

  /* ---------------- Shared Pro Bullets ---------------- */

  const SharedProBullets = (
    <>
      <Text variant="body">• Precise address-level soil matching</Text>
      <Text variant="body">
        • Real climate data interpretation for your location
      </Text>
      <Text variant="body">• Advanced soil interpretation</Text>
      <Text variant="body">• Grass-specific care guidance</Text>
      <Text variant="body">• Seasonal planning insights</Text>
      <Text variant="body">• Current month care plan</Text>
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
        free
      </Text>

      <Text variant="body" style={styles.description}>
        A clear baseline view of your soil and lawn, with no commitment.
      </Text>

      <View style={styles.comparisonBlock}>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Confidence
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            Baseline
          </Text>
        </View>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Planning
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            Snapshot
          </Text>
        </View>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Re-runs
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            —
          </Text>
        </View>
      </View>

      <View style={styles.bullets}>
        <Text variant="body">• Soil texture & drainage overview</Text>
        <Text variant="body">• Grass compatibility snapshot</Text>
        <Text variant="body">• Basic recommendations</Text>
        <Text variant="body">• Designed as a starting point</Text>
      </View>

      <Link href="/recommend" asChild>
        <Button
          title="Start Free"
          analyticsEvent="pricing_cta_clicked"
          analyticsParams={{
            plan: "free",
            billing: "none",
            location: "pricing_page",
            card: "free",
          }}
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
            Most homeowners start here
          </Text>
        </View>
      </View>

      <Text variant="h3">One-Time Pro Report</Text>
      <Text variant="h2" style={styles.price}>
        $19
      </Text>
      <Text variant="caption" style={styles.priceSub}>
        one-time
      </Text>

      <Text variant="body" style={styles.description}>
        Turn your soil data into a clear, step-by-step plan tailored to your
        lawn.
      </Text>

      <View style={styles.comparisonBlock}>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Confidence
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            Verified
          </Text>
        </View>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Planning
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            Step-by-step
          </Text>
        </View>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Re-runs
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            One time
          </Text>
        </View>
      </View>

      <View style={styles.bullets}>{SharedProBullets}</View>

      <Button
        title={hasUnusedCredit ? "Use Pro Credit" : "Unlock Pro Report"}
        analyticsEvent="pricing_cta_clicked"
        analyticsParams={{
          plan: "pro_report",
          billing: "one_time",
          price: 19,
          currency: "USD",
          location: "pricing_page",
          card: "pro_report",
          has_unused_credit: hasUnusedCredit,
        }}
        onPress={() => requireAuth(() => router.push("/buy/pro-credit"))}
      />
    </View>
  );

  const SubscriptionCard = (
    <View style={styles.card}>
      <View style={styles.badgeSlot} />

      <Text variant="h3">Pro Subscription</Text>
      <Text variant="h2" style={styles.price}>
        $15
      </Text>
      <Text variant="caption" style={styles.priceSub}>
        per month
      </Text>

      <Text variant="body" style={styles.description}>
        Ongoing guidance for homeowners who want clear direction month after
        month.
      </Text>

      <View style={styles.comparisonBlock}>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Confidence
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            Continuously refined
          </Text>
        </View>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Planning
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            Monthly guidance
          </Text>
        </View>
        <View style={styles.comparisonRow}>
          <Text variant="body" style={styles.comparisonLabel}>
            Re-runs
          </Text>
          <Text variant="body" style={styles.comparisonValue}>
            Unlimited
          </Text>
        </View>
      </View>

      <View style={styles.bullets}>
        {SharedProBullets}

        <View style={styles.bulletDivider} />

        <Text variant="body">
          • Clear month-to-month lawn care instructions
        </Text>
        <Text variant="body">
          • Ongoing updates as seasons and conditions change
        </Text>
        <Text variant="body">• Multiple Pro reports each month</Text>
        <Text variant="body">• Support for multiple properties</Text>
        <Text variant="body">• Cancel anytime</Text>
      </View>

      <Button
        title={isProSubscriber ? "Manage Subscription" : "Upgrade to Pro"}
        analyticsEvent="pricing_cta_clicked"
        analyticsParams={{
          plan: "pro",
          billing: "subscription",
          price: 15,
          currency: "USD",
          location: "pricing_page",
          card: "subscription",
          is_existing_subscriber: isProSubscriber,
        }}
        onPress={() =>
          requireAuth(() =>
            router.push(isProSubscriber ? "/account" : "/buy/pro"),
          )
        }
      />
    </View>
  );

  /* ---------------- Render ---------------- */

  return (
    <>
      <Head>
        <title>YardWise — Pricing</title>
        <meta
          name="description"
          content="View our affordable lawn care and soil analysis plans."
        />
      </Head>

      <View style={styles.page}>
        <View style={[styles.wrapper, isMobile && { paddingVertical: 90 }]}>
          <View style={[styles.header, isMobile && styles.headerMobile]}>
            <Text variant="h2">Pricing</Text>
            <Text
              variant="body"
              style={[styles.subtitle, isMobile && styles.subtitleMobile]}
            >
              Every YardWise report starts free. Upgrade only when you’re ready
              for deeper insight and actionable guidance.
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

          <View style={styles.reassurance}>
            <Text variant="caption">
              Think of it this way: Free helps you understand your lawn. A
              one-time Pro report helps you fix it. A subscription helps you
              keep it healthy.
            </Text>
          </View>
        </View>

        <ConfirmModal
          visible={authModalVisible}
          title="Create an account to continue"
          message="You’ll need a YardWise account to upgrade reports or manage subscriptions."
          confirmLabel="Create Account"
          cancelLabel="Not now"
          onCancel={() => {
            setAuthModalVisible(false);
            setPendingAction(null);
          }}
          onConfirm={() => {
            setAuthModalVisible(false);
            setPendingAction(null);
            router.push("/login");
          }}
        />
      </View>

      <Footer />
    </>
  );
}

/* ---------------- Styles ---------------- */

const styles = StyleSheet.create({
  page: {
    backgroundColor: theme.colors.canvasIvory,
    position: "relative",
  },

  wrapper: {
    paddingTop: 100,
    paddingBottom: 140,
    paddingHorizontal: 24,
    maxWidth: 1200,
    alignSelf: "center",
  },

  header: {
    marginBottom: 40,
    alignItems: "flex-start",
  },

  headerMobile: {
    alignItems: "center",
  },

  subtitle: {
    marginTop: 8,
    opacity: 0.75,
    maxWidth: 720,
  },

  subtitleMobile: {
    textAlign: "center",
  },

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

  badgeSlot: {
    minHeight: 28,
    marginBottom: 4,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: theme.colors.deepForest,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },

  badgeText: {
    color: "white",
    fontWeight: "600",
  },

  price: {
    marginTop: 12,
  },

  priceSub: {
    opacity: 0.6,
    marginBottom: 12,
  },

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

  comparisonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  comparisonLabel: {
    opacity: 0.6,
  },

  comparisonValue: {
    fontWeight: "600",
  },

  bullets: {
    gap: 6,
    marginBottom: 20,
  },

  bulletDivider: {
    height: 1,
    backgroundColor: "rgba(0,0,0,0.06)",
    marginVertical: 10,
  },

  reassurance: {
    marginTop: 32,
    opacity: 0.7,
    maxWidth: 560,
    alignSelf: "center",
    textAlign: "center",
  },
});
