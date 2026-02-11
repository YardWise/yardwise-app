import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Platform, Pressable, StyleSheet, View } from "react-native";

import {
  deleteAccountAddress,
  getAccountAddresses,
} from "../../../src/services/accountApi";

import Footer from "../../../src/components/Layout/Footer";
import Screen from "../../../src/components/Layout/Screen";
import { ConfirmModal } from "../../../src/components/UI/ConfirmModal";
import { Text } from "../../../src/components/UI/Text";
import { theme } from "../../../src/theme";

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

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [targetAddress, setTargetAddress] = useState<AddressDoc | null>(null);

  useEffect(() => {
    loadAddresses();
  }, []);

  async function loadAddresses() {
    try {
      const res = await getAccountAddresses();
      setAddresses(res.addresses || []);
    } finally {
      setLoading(false);
    }
  }

  function handleAnalyze(address: AddressDoc) {
    router.push({
      pathname: "/recommendation",
      params: { address: address.address },
    });
  }

  function requestDelete(address: AddressDoc) {
    setTargetAddress(address);
    setConfirmOpen(true);
  }

  async function confirmDelete() {
    if (!targetAddress) return;

    setDeletingId(targetAddress._id);

    try {
      await deleteAccountAddress(targetAddress._id);
      setAddresses((prev) => prev.filter((a) => a._id !== targetAddress._id));
    } finally {
      setDeletingId(null);
      setConfirmOpen(false);
      setTargetAddress(null);
    }
  }

  return (
    <>
      <Screen>
        <View style={styles.page}>
          <View style={styles.container}>
            {/* Header */}
            <View style={styles.headerBlock}>
              <Pressable
                onPress={() => router.push("/account")}
                style={({ hovered }) => [
                  styles.backButton,
                  Platform.OS === "web" && hovered && styles.backHover,
                ]}
              >
                <Text style={styles.backText}>← Back to account</Text>
              </Pressable>

              <Text style={styles.pageTitle}>Saved Addresses</Text>
            </View>

            {loading ? (
              <View style={styles.center}>
                <Text muted>Loading addresses…</Text>
              </View>
            ) : addresses.length === 0 ? (
              <EmptyState onAnalyze={() => router.push("/")} />
            ) : (
              <View style={styles.section}>
                {addresses.map((address) => {
                  const deleting = deletingId === address._id;

                  return (
                    <AddressRow
                      key={address._id}
                      address={address}
                      deleting={deleting}
                      onAnalyze={() => handleAnalyze(address)}
                      onDelete={() => requestDelete(address)}
                    />
                  );
                })}
              </View>
            )}
          </View>
        </View>

        <ConfirmModal
          visible={confirmOpen}
          title="Delete address?"
          message="This address and its saved reports will be permanently removed."
          confirmLabel="Delete"
          destructive
          loading={!!deletingId}
          onCancel={() => {
            setConfirmOpen(false);
            setTargetAddress(null);
          }}
          onConfirm={confirmDelete}
        />
      </Screen>

      <Footer />
    </>
  );
}

/* --------------------------------------------------- */
/* Row */
/* --------------------------------------------------- */

function AddressRow({
  address,
  deleting,
  onAnalyze,
  onDelete,
}: {
  address: AddressDoc;
  deleting: boolean;
  onAnalyze: () => void;
  onDelete: () => void;
}) {
  return (
    <View style={styles.row}>
      <View>
        <Text style={styles.address}>{address.address}</Text>

        {address.zip && <Text style={styles.meta}>ZIP {address.zip}</Text>}
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={onAnalyze}
          style={({ hovered }) => [
            Platform.OS === "web" && hovered && styles.hover,
          ]}
        >
          <Text style={styles.link}>Analyze again →</Text>
        </Pressable>

        <Pressable
          onPress={onDelete}
          disabled={deleting}
          style={({ hovered }) => [
            Platform.OS === "web" && hovered && styles.hover,
          ]}
        >
          <Text style={styles.delete}>{deleting ? "Deleting…" : "Delete"}</Text>
        </Pressable>
      </View>
    </View>
  );
}

/* --------------------------------------------------- */
/* Empty */
/* --------------------------------------------------- */

function EmptyState({ onAnalyze }: { onAnalyze: () => void }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyText}>You haven’t saved any addresses yet.</Text>

      <Pressable onPress={onAnalyze}>
        <Text style={styles.link}>Analyze your lawn →</Text>
      </Pressable>
    </View>
  );
}

/* --------------------------------------------------- */
/* Styles */
/* --------------------------------------------------- */

const styles = StyleSheet.create({
  page: {
    flex: 1,
    marginTop: 80,
  },

  container: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: 28,
    paddingTop: 24,
    paddingBottom: 60,
  },

  headerBlock: {
    marginBottom: 28,
    borderLeftWidth: 2,
    borderLeftColor: "rgba(46,89,57,0.12)",
    paddingLeft: 20,
    paddingVertical: 8,
  },

  backButton: {
    alignSelf: "flex-start",
    marginBottom: 8,
  },

  backText: {
    fontSize: 13,
    color: theme.colors.deepForest,
    opacity: 0.7,
    fontWeight: "500",
  },

  backHover: {
    opacity: 0.5,
  },

  pageTitle: {
    fontSize: 24,
    fontWeight: "600",
    color: theme.colors.deepForest,
  },

  section: {
    marginBottom: 36,
  },

  row: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(46,89,57,0.08)",
  },

  address: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.colors.deepForest,
    marginBottom: 4,
  },

  meta: {
    fontSize: 13,
    opacity: 0.7,
  },

  actions: {
    flexDirection: "row",
    gap: 24,
    marginTop: 10,
  },

  link: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.deepForest,
  },

  delete: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.colors.error ?? "#B42318",
  },

  hover: {
    opacity: 0.7,
  },

  center: {
    paddingVertical: 60,
    alignItems: "center",
  },

  empty: {
    marginTop: 48,
    alignItems: "center",
  },

  emptyText: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 16,
    textAlign: "center",
  },
});
