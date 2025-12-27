import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

type ProSubscriptionManagementProps = {
  onManageSubscription?: () => void;
};

export function ProSubscriptionManagement({
  onManageSubscription,
}: ProSubscriptionManagementProps) {
  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="h3">Subscription</Text>
        <Text muted>Pro plan active</Text>
      </View>

      {/* Benefits */}
      <View style={styles.benefits}>
        <Text>Unlimited soil reports</Text>
        <Text>Full report history</Text>
        <Text>Priority processing</Text>
      </View>

      {/* Action */}
      <Pressable
        onPress={onManageSubscription}
        style={styles.button}
      >
        <Text variant="button">Manage subscription</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    maxWidth: 1100,
    width: "100%",
    backgroundColor: theme.colors.subtleOnDark,
    borderRadius: 16,
    padding: 24,
    gap: 16,

    // Elevation / shadow
    shadowColor: theme.colors.neutralGrey,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  header: {
    gap: 4,
  },

  benefits: {
    gap: 8,
  },

  button: {
    alignSelf: "flex-start",
    marginTop: 8,
    backgroundColor: theme.colors.deepForest,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },
});
