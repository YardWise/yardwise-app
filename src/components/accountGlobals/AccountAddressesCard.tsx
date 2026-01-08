import { Pressable, StyleSheet, View, useWindowDimensions } from "react-native";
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
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const hasAddresses = count > 0;

  return (
    <View style={styles.card}>
      {/* Row that can collapse */}
      <View style={[styles.row, isMobile && styles.rowMobile]}>
        {/* Left content */}
        <View style={styles.left}>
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
        </View>

        {/* Action */}
        <View style={styles.action}>
          <Pressable
            onPress={onManage}
            style={[
              styles.button,
              isMobile && styles.buttonMobile,
              !onManage && { opacity: 0.5 },
            ]}
            disabled={!onManage}
          >
            <Text variant="button">
              {hasAddresses ? "Manage addresses" : "Add address"}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",            // ✅ mobile-safe
    maxWidth: 1100,           // ✅ consistent with other cards
    backgroundColor: theme.colors.subtleOnDark,
    borderRadius: 16,
    padding: 24,

    shadowColor: theme.colors.neutralGrey,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  /* --- Row logic --- */
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },

  rowMobile: {
    flexDirection: "column",
    alignItems: "flex-start",
  },

  left: {
    flex: 1,
    gap: 8,
  },

  header: {
    gap: 4,
  },

  action: {
    justifyContent: "center",
  },

  button: {
    alignSelf: "flex-start",
    backgroundColor: theme.colors.deepForest,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },

  buttonMobile: {
    alignSelf: "stretch",     // ✅ full-width button on mobile
    alignItems: "center",
    marginTop: 8,
  },
});
