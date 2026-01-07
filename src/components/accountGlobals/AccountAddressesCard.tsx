import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export type AccountAddressProps = {
  count: number;
  onManage: () => void;
  plan?: "Free" | "Pro";
};

export function AccountAddresses({
  count,
  onManage,
  plan = "Free",
}: AccountAddressProps) {
  const hasAddresses = count > 0;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text variant="h3">Saved addresses</Text>
      </View>

      <Text muted>
        {hasAddresses
          ? `You have ${count} saved address${count === 1 ? "" : "es"}.`
          : plan === "Pro"
          ? "No saved addresses yet. Add one to generate reports."
          : "No saved addresses yet."}
      </Text>

      <Pressable
        onPress={onManage}
        style={[
          styles.button,
          !onManage && { opacity: 0.5 },
        ]}
        disabled={!onManage}
      >
        <Text variant="button">
          {hasAddresses ? "Manage addresses" : "Add address"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 1100,
    backgroundColor: theme.colors.subtleOnDark,
    borderRadius: 16,
    padding: 24,
    gap: 16,

    shadowColor: theme.colors.neutralGrey,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  header: {
    gap: 4,
  },

  button: {
    alignSelf: "flex-start",
    backgroundColor: theme.colors.deepForest,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },
});
