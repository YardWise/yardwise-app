import { StyleSheet, View } from "react-native";
import { colors } from "../../theme/colors";
import { Text } from "../UI/Text";

export interface AccountProCreditsCardProps {
  proCredits?: number | null;
}

export function AccountProCreditsCard({
  proCredits,
}: AccountProCreditsCardProps) {
  if (!proCredits || proCredits <= 0) return null;

  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.count}>{proCredits}</Text>
        <Text style={styles.unit}>
          Pro Credit{proCredits !== 1 ? "s" : ""}
        </Text>
      </View>
      <Text style={styles.description}>
        Each credit unlocks one advanced soil report with seasonal guidance and
        personalized recommendations.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.deepForest + "08",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.deepForest + "25",
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },

  left: {
    alignItems: "center",
    minWidth: 56,
  },

  count: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.deepForest,
    lineHeight: 32,
  },

  unit: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.deepForest,
    textAlign: "center",
  },

  description: {
    flex: 1,
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 19,
  },
});
