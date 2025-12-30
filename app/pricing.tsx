import { useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "../src/components/UI/Text";
import { theme } from "../src/theme";

export default function PricingPage() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="h2">Pricing</Text>
        <Text variant="body" style={styles.subtitle}>
          Choose how you want to unlock advanced soil insights.
        </Text>
      </View>

      {/* Pricing Cards */}
      <View style={styles.cards}>
        {/* Pro Credit */}
        <View style={styles.card}>
          <Text variant="h3">Pro Report Credit</Text>

          <Text variant="h2" style={styles.price}>
            $9
          </Text>
          <Text variant="caption" style={styles.priceSub}>
            per credit
          </Text>

          <Text variant="body" style={styles.description}>
            Unlock advanced analysis and recommendations for one existing report.
            Use credits whenever you’re ready.
          </Text>

          <View style={styles.bullets}>
            <Text variant="body">• Applies to one report</Text>
            <Text variant="body">• Advanced analysis & insights</Text>
            <Text variant="body">• Exportable PDF</Text>
            <Text variant="body">• No subscription required</Text>
          </View>

          <Pressable
            style={styles.primaryBtn}
            onPress={() => router.push("/buy/pro-credit")}
          >
            <Text variant="body" style={styles.primaryBtnText}>
              Buy Pro Report Credit
            </Text>
          </Pressable>
        </View>

        {/* Pro Subscription */}
        <View style={styles.card}>
          <Text variant="h3">Pro Subscription</Text>

          <Text variant="h2" style={styles.price}>
            $30
          </Text>
          <Text variant="caption" style={styles.priceSub}>
            per month
          </Text>

          <Text variant="body" style={styles.description}>
            Unlimited access to advanced reports, exports, and insights.
            Best for homeowners managing multiple properties.
          </Text>

          <View style={styles.bullets}>
            <Text variant="body">• Unlimited reports</Text>
            <Text variant="body">• Unlimited exports</Text>
            <Text variant="body">• No credits required</Text>
            <Text variant="body">• Cancel anytime</Text>
          </View>

          <Pressable
            style={styles.secondaryBtn}
            onPress={() => router.push("/buy/pro")}
          >
            <Text variant="body" style={styles.secondaryBtnText}>
              Upgrade to Pro
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    maxWidth: 1100,
    alignSelf: "center",
  },

  header: {
    marginBottom: 32,
  },

  subtitle: {
    marginTop: 8,
    opacity: 0.75,
  },

  cards: {
    flexDirection: "row",
    gap: 24,
    flexWrap: "wrap",
  },

  card: {
    flex: 1,
    minWidth: 320,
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
    marginBottom: 12,
  },

  description: {
    marginBottom: 16,
    opacity: 0.85,
  },

  bullets: {
    gap: 6,
    marginBottom: 20,
  },

  primaryBtn: {
    backgroundColor: theme.colors.deepForest,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  primaryBtnText: {
    color: "white",
    fontWeight: "600",
  },

  secondaryBtn: {
    borderWidth: 1,
    borderColor: theme.colors.deepForest,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  secondaryBtnText: {
    color: theme.colors.deepForest,
    fontWeight: "600",
  },
});
