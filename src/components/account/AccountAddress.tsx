import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export interface AccountAddressesProps {
  count: number;
  onManage: () => void;
}

export function AccountAddresses({ count, onManage }: AccountAddressesProps) {
  const hasAddresses = count > 0;

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text variant="h3">Saved addresses</Text>

        <Pressable onPress={onManage}>
          <Text variant="caption" style={styles.manageText}>
            Manage
          </Text>
        </Pressable>
      </View>

      <Text variant="body" style={styles.description}>
        {hasAddresses
          ? `You have ${count} saved address${count > 1 ? "es" : ""}.`
          : "Save an address to generate faster, more accurate reports."}
      </Text>

      {!hasAddresses && (
        <Pressable onPress={onManage} style={styles.addBtn}>
          <Text variant="body" style={styles.addText}>
            Add address
          </Text>
        </Pressable>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    marginTop: 14,
    padding: 16,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.55)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  manageText: {
    color: theme.colors.deepForest,
    fontWeight: "600",
  },

  description: {
    marginTop: 10,
    opacity: 0.85,
  },

  addBtn: {
    marginTop: 14,
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: theme.colors.deepForest,
  },

  addText: {
    color: "white",
    fontWeight: "600",
  },
});
