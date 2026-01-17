import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  deleteAccountAddress,
  getAccountAddresses,
} from "../../../src/services/accountApi";

import Footer from "../../../src/components/Layout/Footer";

import { ConfirmModal } from "../../../src/components/UI/ConfirmModal";
import { theme } from "../../../src/theme";

type AddressDoc = {
  _id: string;
  address: string;
  zip?: string;
  label?: string | null;
  createdAt?: string;
};

export default function AddressesPage() {
  const router = useRouter();

  const [addresses, setAddresses] = useState<AddressDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // 🔴 Confirm modal state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [targetAddress, setTargetAddress] =
    useState<AddressDoc | null>(null);

  useEffect(() => {
    loadAddresses();
  }, []);

  async function loadAddresses() {
    try {
      const res = await getAccountAddresses();
      setAddresses(res.addresses || []);
    } catch (err) {
      console.error("Failed to load addresses", err);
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

  // 🔴 OPEN CONFIRM MODAL
  function requestDelete(address: AddressDoc) {
    setTargetAddress(address);
    setConfirmOpen(true);
  }

  // 🔴 CONFIRM DELETE
  async function confirmDelete() {
    if (!targetAddress) return;

    setDeletingId(targetAddress._id);

    try {
      await deleteAccountAddress(targetAddress._id);

      setAddresses((prev) =>
        prev.filter((a) => a._id !== targetAddress._id)
      );
    } catch (err) {
      console.error("Failed to delete address", err);
    } finally {
      setDeletingId(null);
      setConfirmOpen(false);
      setTargetAddress(null);
    }
  }

  return (
    <>
    <View style={styles.page}>
      <View style={styles.container}>
        {/* Back */}
        <Pressable
          onPress={() => router.push("/account")}
          style={({ pressed }) => [
            styles.backButton,
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={styles.backButtonText}>
            ← Back to account
          </Text>
        </Pressable>

        {/* Content */}
        {loading ? (
          <Text style={styles.muted}>Loading addresses…</Text>
        ) : addresses.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>
              No saved addresses
            </Text>
            <Text style={styles.emptyDescription}>
              Add an address to generate and save lawn reports.
            </Text>

            <Pressable
              onPress={() => router.push("/")}
              style={({ pressed }) => [
                styles.buttonPrimary,
                pressed && { opacity: 0.8 },
              ]}
            >
              <Text style={styles.buttonText}>
                Analyze your first lawn
              </Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.listContainer}>
            <ScrollView
              showsVerticalScrollIndicator
              contentContainerStyle={styles.listContent}
            >
              {addresses.map((address) => {
                const deleting = deletingId === address._id;

                return (
                  <View key={address._id} style={styles.card}>
                    <Text style={styles.cardTitle}>
                      {address.address}
                    </Text>

                    {address.zip && (
                      <Text style={styles.cardSubtitle}>
                        ZIP {address.zip}
                      </Text>
                    )}

                    <View style={styles.actions}>
                      <Pressable
                        onPress={() => handleAnalyze(address)}
                        style={({ pressed }) => [
                          styles.buttonPrimary,
                          pressed && { opacity: 0.8 },
                        ]}
                      >
                        <Text style={styles.buttonText}>
                          Analyze again
                        </Text>
                      </Pressable>

                      <Pressable
                        onPress={() => requestDelete(address)}
                        disabled={deleting}
                        style={({ pressed }) => [
                          styles.buttonDanger,
                          pressed && { opacity: 0.8 },
                          deleting && { opacity: 0.5 },
                        ]}
                      >
                        <Text style={styles.buttonDangerText}>
                          {deleting ? "Deleting…" : "Delete"}
                        </Text>
                      </Pressable>
                    </View>
                  </View>
                );
              })}
            </ScrollView>
          </View>
        )}
      </View>

      {/* 🔴 CONFIRM DELETE MODAL */}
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
    </View>
    <Footer />
    </>
  );
}

/* ---------------------------------------------------
 * Styles (UNCHANGED)
 * --------------------------------------------------- */
const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: theme.colors.canvasIvory,
  },

  container: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },

  backButton: {
    marginBottom: 16,
    alignSelf: "flex-start",
  },

  backButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.colors.deepForest,
  },

  muted: {
    color: theme.colors.muted,
  },

  emptyState: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },

  emptyDescription: {
    color: theme.colors.muted,
    marginBottom: 16,
  },

  listContainer: {
    maxHeight: 520,
  },

  listContent: {
    gap: 16,
    paddingBottom: 16,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 4,
  },

  cardSubtitle: {
    color: theme.colors.muted,
    marginBottom: 12,
  },

  actions: {
    flexDirection: "row",
    gap: 12,
  },

  buttonPrimary: {
    backgroundColor: theme.colors.deepForest,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },

  buttonDanger: {
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },

  buttonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },

  buttonDangerText: {
    color: "#7F1D1D",
    fontSize: 14,
    fontWeight: "500",
  },
});
