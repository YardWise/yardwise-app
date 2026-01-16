import { useRouter } from "expo-router";
import {
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { Button } from "../../src/components/UI/Button";
import { Text } from "../../src/components/UI/Text";
import { checkoutProSubscription } from "../../src/services/creditApi";
import { theme } from "../../src/theme";

export default function BuyProSubscriptionPage() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  return (
    <View
      style={[
        styles.container,
        isMobile && { paddingTop: 90 },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text variant="h2">Upgrade to Pro</Text>
        <Text variant="body" style={styles.subtitle}>
          The Pro Subscription unlocks unlimited advanced reports, exports, and
          insights across all your properties.
        </Text>
      </View>

      {/* Summary Card */}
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
          analyticsEvent="checkout_started"
          analyticsParams={{
            plan: "pro",
            billing: "subscription",
            price: 15,
            currency: "USD",
            location: "pricing_card",
          }}
        />

        {/* Back link */}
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

  primaryBtn: {
    backgroundColor: theme.colors.deepForest,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },

  primaryBtnText: {
    color: "white",
    fontWeight: "600",
  },

  backLink: {
    marginTop: 16,
    alignItems: "center",
  },

  backText: {
    opacity: 0.6,
  },
});
