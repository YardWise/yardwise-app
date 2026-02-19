import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Head from "expo-router/head";
import { useEffect, useState } from "react";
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
import { ConfirmModal } from "../../src/components/UI/ConfirmModal";
import { Text } from "../../src/components/UI/Text";
import { trackEvent } from "../../src/services/analytics/analytics";
import { trackMetaEvent } from "../../src/services/analytics/meta";
import { checkoutProCredit } from "../../src/services/creditApi";

// Consistent pricing constants
const PRICING = {
  PRO_REPORT: 9,
  PRO_REPORT_ORIGINAL: 19,
};

export default function BuyProCreditPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const [authModalVisible, setAuthModalVisible] = useState(false);

  /* ---------------- Auth Guard ---------------- */

  /* ---------------- Analytics ---------------- */

  useEffect(() => {
    trackEvent("checkout_started", {
      plan: "pro_report",
      billing: "one_time",
      price: PRICING.PRO_REPORT,
      currency: "USD",
      source: "buy_pro_credit_page",
    });
  }, []);

  useEffect(() => {
    trackMetaEvent("ViewContent", {
      content_name: "Pro Credit Checkout",
      content_category: "One-Time Purchase",
      value: PRICING.PRO_REPORT,
      currency: "USD",
    });
  }, []);

  /* ---------------- Render ---------------- */

  return (
    <>
      <Head>
        <title>YardWise — Beta Launch Special</title>
        <meta
          name="description"
          content="Get the YardWise Fix-it Report at a special Beta price and unlock your path to a $1 Pro upgrade."
        />
      </Head>

      <View style={[styles.container, isMobile && { paddingTop: 90 }]}>
        {/* ---------- Header ---------- */}
        <View style={styles.header}>
          <View style={styles.betaBadge}>
            <Text style={styles.betaBadgeText}>BETA LAUNCH SPECIAL</Text>
          </View>
          <Text variant="h2">Unlock Your "Fix-It" Plan</Text>
          <Text variant="body" style={styles.subtitle}>
            Stop the guesswork. Get a step-by-step plan built from real soil and
            climate data for your exact address.
          </Text>
        </View>

        {/* ---------- Card ---------- */}
        <View style={[styles.card, styles.featuredCard]}>
          <Text variant="h3">The Pro Report</Text>

          <View style={styles.priceRow}>
            <Text variant="h2" style={styles.price}>
              ${PRICING.PRO_REPORT}
            </Text>
            <Text variant="body" style={styles.originalPrice}>
              ${PRICING.PRO_REPORT_ORIGINAL}
            </Text>
          </View>

          <Text variant="caption" style={styles.priceSub}>
            One-time purchase
          </Text>

          {/* NEW: Explicit Upgrade Incentive */}
          <View style={styles.bonusBox}>
            <Text style={styles.bonusText}>
              🎁 BONUS: This purchase unlocks a $1 upgrade path to full Pro
              Guidance later.
            </Text>
          </View>

          <View style={styles.bullets}>
            <Text variant="body">• Precise address-level soil matching</Text>
            <Text variant="body">• Current month "Fix-It" checklist</Text>
            <Text variant="body">• Seasonal planning roadmap</Text>
            <Text variant="body">• Grass-specific care guidance</Text>
            <Text variant="body">• Exportable PDF report</Text>
            <Text variant="body">• Credit never expires</Text>
          </View>

          <Button
            title="Claim Beta Price"
            onPress={() => {
              if (!user) {
                setAuthModalVisible(true);
                return;
              }
              checkoutProCredit();
            }}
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
          <View style={styles.trustCopy}>
            <Text variant="body">✔ Secure payment via Stripe</Text>
            <Text variant="body">✔ Based on USDA & ISRIC Science</Text>
            <Text variant="body">✔ No subscription required</Text>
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
              <Text style={styles.badgeText}>Verified Analysis</Text>
            </View>
          </View>
        </View>

        {/* ---------- FAQ ---------- */}
        <View style={styles.faq}>
          <Text variant="h3">Common Questions</Text>

          <Text variant="body" style={styles.faqQuestion}>
            How does the $1 upgrade work?
          </Text>
          <Text variant="body" style={styles.faqAnswer}>
            After you purchase your Pro Report, you'll be eligible for a special
            $1 first-month upgrade to our "Pro Guidance" subscription (usually
            $15/mo) to keep your lawn green year-round.
          </Text>

          <Text variant="body" style={styles.faqQuestion}>
            Is this really a one-time charge?
          </Text>
          <Text variant="body" style={styles.faqAnswer}>
            Yes. There are no hidden fees or recurring charges with this report
            credit. You only pay for what you use.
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
  betaBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#2E5939",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 12,
  },
  betaBadgeText: { color: "white", fontWeight: "700", fontSize: 12 },
  subtitle: { marginTop: 8, opacity: 0.75 },
  card: {
    padding: 28,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.75)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
    ...(Platform.OS === "web" && { boxShadow: "0 8px 24px rgba(0,0,0,0.05)" }),
  },
  featuredCard: { borderColor: "#2E5939", borderWidth: 2 },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  price: { marginTop: 12 },
  originalPrice: {
    fontSize: 22,
    textDecorationLine: "line-through",
    opacity: 0.3,
    marginTop: 12,
  },
  priceSub: { opacity: 0.7, marginBottom: 16 },
  bonusBox: {
    backgroundColor: "rgba(46, 89, 57, 0.08)",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(46, 89, 57, 0.15)",
  },
  bonusText: { color: "#2E5939", fontWeight: "600", fontSize: 14 },
  bullets: { gap: 8, marginBottom: 24 },
  backLink: { marginTop: 16, alignItems: "center" },
  backText: { opacity: 0.6 },
  trustWrapper: {
    marginTop: 30,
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
