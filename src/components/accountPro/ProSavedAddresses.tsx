import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

type Address = {
  id: string;
  label: string;
  city?: string;
  state?: string;
};

type ProSavedAddressesProps = {
  addresses?: Address[];
  onManageAddresses?: () => void;
};

export function ProSavedAddresses({
  addresses = [],
  onManageAddresses,
}: ProSavedAddressesProps) {
  const hasAddresses = addresses.length > 0;

  return (
    <View style={styles.card}>
      {/* Section header */}
      <View style={styles.header}>
        <Text variant="h3">Saved addresses</Text>
        <Text muted>
          {hasAddresses
            ? `${addresses.length} address saved`
            : "No addresses saved yet"}
        </Text>
      </View>

      {/* Address list (only if present) */}
      {hasAddresses && (
        <View style={styles.list}>
          {addresses.map((addr) => (
            <View key={addr.id} style={styles.addressRow}>
              <Text>{addr.label}</Text>

              {(addr.city || addr.state) && (
                <Text muted>
                  {[addr.city, addr.state].filter(Boolean).join(", ")}
                </Text>
              )}
            </View>
          ))}
        </View>
      )}

      {/* Action */}
      <Pressable onPress={onManageAddresses} style={styles.button}>
        <Text variant="button">Manage addresses</Text>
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

    shadowColor: theme.colors.neutralGrey,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  header: {
    gap: 4,
  },

  list: {
    gap: 12,
  },

  addressRow: {
    gap: 2,
  },

  button: {
    alignSelf: "flex-start",
    marginTop: 4,
    backgroundColor: theme.colors.deepForest,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },
});
