import { Link } from "expo-router";
import {
  Platform,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { colors } from "../../theme/colors";
import { Text } from "../UI/Text";

export interface AccountPlanCardProps {
  onBuyProReport: () => void;
  onUpgradeSubscription: () => void;
}

export function AccountPlanCard({
  onBuyProReport,
  onUpgradeSubscription,
}: AccountPlanCardProps) {
  const { width } = useWindowDimensions();
  const isMobile = width < 600;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Upgrade your plan</Text>
        <View style={styles.freeBadge}>
          <Text style={styles.freeBadgeText}>Free</Text>
        </View>
      </View>

      <View style={[styles.options, isMobile && styles.optionsMobile]}>
        {/* Pro Report Credit */}
        <View style={styles.option}>
          <View style={styles.optionTop}>
            <Text style={styles.optionTitle}>Pro Report Credit</Text>
            <Text style={styles.optionPrice}>$9</Text>
          </View>
          <Text style={styles.optionDesc}>
            Unlock one advanced soil report with seasonal guidance and
            personalized recommendations.
          </Text>
          <Link href="/buy/pro-credit" asChild>
            <Pressable
              style={({ hovered }) => [
                styles.optionBtn,
                Platform.OS === "web" && hovered && { opacity: 0.85 },
              ]}
            >
              <Text style={styles.optionBtnText}>Buy credit →</Text>
            </Pressable>
          </Link>
        </View>

        {/* Divider */}
        <View style={[styles.divider, isMobile && styles.dividerMobile]} />

        {/* Pro Subscription */}
        <View style={styles.option}>
          <View style={styles.optionTop}>
            <Text style={styles.optionTitle}>Pro Subscription</Text>
            <Text style={styles.optionPrice}>$15/mo</Text>
          </View>
          <Text style={styles.optionDesc}>
            Unlimited advanced reports, deeper soil insights, and priority
            support.
          </Text>
          <Link href="/buy/pro" asChild>
            <Pressable
              style={({ hovered }) => [
                styles.upgradeBtn,
                Platform.OS === "web" && hovered && { opacity: 0.85 },
              ]}
            >
              <Text style={styles.upgradeBtnText}>Upgrade to Pro →</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textPrimary,
    flex: 1,
  },

  freeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.06)",
  },

  freeBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.textSecondary,
  },

  options: {
    flexDirection: "row",
    gap: 20,
  },

  optionsMobile: {
    flexDirection: "column",
  },

  option: {
    flex: 1,
    gap: 8,
  },

  optionTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },

  optionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textPrimary,
  },

  optionPrice: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.deepForest,
  },

  optionDesc: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 19,
  },

  optionBtn: {
    alignSelf: "flex-start",
    marginTop: 4,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.deepForest + "60",
  },

  optionBtnText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.deepForest,
  },

  upgradeBtn: {
    alignSelf: "flex-start",
    marginTop: 4,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: colors.deepForest,
  },

  upgradeBtnText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#fff",
  },

  divider: {
    width: 1,
    backgroundColor: "rgba(0,0,0,0.07)",
    marginVertical: 4,
  },

  dividerMobile: {
    width: "auto",
    height: 1,
    marginHorizontal: 0,
  },
});
