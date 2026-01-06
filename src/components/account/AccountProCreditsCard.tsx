import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export interface AccountProCreditsCardProps {
  proCredits: number;
}

export function AccountProCreditsCard({
  proCredits,
}: AccountProCreditsCardProps) {
  if (proCredits <= 0) return null;

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text variant="h3">Pro Report Credits</Text>
      </View>

      <Text variant="body" style={styles.description}>
        You have{" "}
        <Text style={styles.strong}>
          {proCredits} Pro Report Credit{proCredits !== 1 && "s"}
        </Text>{" "}
        available.
      </Text>

      <Text variant="caption" style={styles.helper}>
        Each credit unlocks one advanced report.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 1100,
    marginTop: 14,
    padding: 16,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.55)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
  },

  headerRow: {
    marginBottom: 8,
  },

  description: {
    opacity: 0.9,
    lineHeight: 20,
  },

  strong: {
    fontWeight: "600",
    color: theme.colors.deepForest,
  },

  helper: {
    marginTop: 6,
    opacity: 0.7,
  },
});
