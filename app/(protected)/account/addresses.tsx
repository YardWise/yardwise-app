import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Screen from "../../../src/components/Layout/Screen";
import {
  deleteAccountAddress,
  getAccountAddresses,
} from "../../../src/services/accountApi";

type AddressDoc = {
  _id: string;
  address: string;
  zip?: string;
  createdAt?: string;
};

export default function AddressesPage() {
  const router = useRouter();

  const [addresses, setAddresses] = useState<AddressDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadAddresses = useCallback(async () => {
    try {
      const res = await getAccountAddresses();
      setAddresses(res.addresses ?? []);
    } catch (err) {
      console.error("[addresses] load failed", err);
      Alert.alert("Error", "Unable to load saved addresses.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAddresses();
  }, [loadAddresses]);

  const handleDelete = (addr: AddressDoc) => {
    Alert.alert(
      "Delete address?",
      "This will remove the address from your account.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              setDeletingId(addr._id);
              await deleteAccountAddress(addr._id);
              setAddresses((prev) =>
                prev.filter((a) => a._id !== addr._id)
              );
            } catch (err) {
              console.error("[addresses] delete failed", err);
              Alert.alert("Error", "Failed to delete address.");
            } finally {
              setDeletingId(null);
            }
          },
        },
      ]
    );
  };

  const handleAnalyzeAgain = (addr: AddressDoc) => {
    router.push(`/?address=${encodeURIComponent(addr.address)}`);
  };

  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.title}>Saved Addresses</Text>

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator />
          </View>
        ) : addresses.length === 0 ? (
          <EmptyState onAnalyze={() => router.push("/")} />
        ) : (
          <FlatList
            data={addresses}
            keyExtractor={(item) => item._id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <AddressCard
                address={item}
                deleting={deletingId === item._id}
                onDelete={() => handleDelete(item)}
                onAnalyze={() => handleAnalyzeAgain(item)}
              />
            )}
          />
        )}
      </View>
    </Screen>
  );
}

function AddressCard({
  address,
  deleting,
  onDelete,
  onAnalyze,
}: {
  address: AddressDoc;
  deleting: boolean;
  onDelete: () => void;
  onAnalyze: () => void;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.addressText}>{address.address}</Text>

      <View style={styles.actions}>
        <Pressable onPress={onAnalyze}>
          <Text style={styles.actionPrimary}>Analyze again</Text>
        </Pressable>

        <Pressable onPress={onDelete} disabled={deleting}>
          <Text style={styles.actionDanger}>
            {deleting ? "Deleting…" : "Delete"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

function EmptyState({ onAnalyze }: { onAnalyze: () => void }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyText}>
        You haven’t saved any addresses yet.
      </Text>

      <Pressable onPress={onAnalyze}>
        <Text style={styles.actionPrimary}>
          Analyze your first lawn
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
  },

  center: {
    paddingVertical: 40,
    alignItems: "center",
  },

  list: {
    paddingBottom: 24,
  },

  card: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
  },

  addressText: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 10,
  },

  actions: {
    flexDirection: "row",
    gap: 16,
  },

  actionPrimary: {
    fontSize: 14,
    fontWeight: "500",
    color: "#166534",
  },

  actionDanger: {
    fontSize: 14,
    fontWeight: "500",
    color: "#B91C1C",
  },

  empty: {
    marginTop: 48,
    alignItems: "center",
    paddingHorizontal: 24,
  },

  emptyText: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 16,
    textAlign: "center",
  },
});
