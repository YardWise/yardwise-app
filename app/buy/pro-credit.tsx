import { useRouter } from "expo-router";
import {
  StyleSheet,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { Button } from "../../src/components/UI/Button";
import { Text } from "../../src/components/UI/Text";
import { checkoutProCredit } from "../../src/services/creditApi";
import { theme } from "../../src/theme";

export default function BuyProCreditPage() {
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
        <Text variant="h2">Buy Pro Report Credit</Text>
        <Text variant="body" style={styles.subtitle}>
          Pro Report Credits let you unlock advanced analysis and recommendations
          for one existing report.
        </Text>
      </View>

      {/* Summary Card */}
      <View style={styles.card}>
        <Text variant="h3">Pro Report Credit</Text>

        <Text variant="h2" style={styles.price}>
          $9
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

        <Button
          title="Continue to Checkout"
          onPress={checkoutProCredit}
          analyticsEvent="checkout_started"
          analyticsParams={{
            plan: "pro credit",
            billing: "subscription",
            price: 15,
            currency: "USD",
            location: "pricing_card",
          }}
        />

        {/* Back link */}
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
