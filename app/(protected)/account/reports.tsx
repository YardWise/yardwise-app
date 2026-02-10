import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Footer from "../../../src/components/Layout/Footer";
import Screen from "../../../src/components/Layout/Screen";
import {
  deleteAccountReport,
  getAccountReports,
} from "../../../src/services/accountApi";

import { ConfirmModal } from "../../../src/components/UI/ConfirmModal";
import { theme } from "../../../src/theme";

/* ---------------------------------------------------
 * Helpers
 * --------------------------------------------------- */
function normalizeAddress(raw?: string) {
  if (!raw) return "Unknown address";

  const stripped = raw.replace(/^\d{5}\|/, "").trim();

  return stripped
    .split(" ")
    .map((word) =>
      word.length === 0
        ? word
        : word[0].toUpperCase() + word.slice(1).toLowerCase(),
    )
    .join(" ");
}

/* ---------------------------------------------------
 * Types
 * --------------------------------------------------- */
type ReportDoc = {
  _id: string;
  createdAt?: string;
  addressKey?: string;
  isPro?: boolean;
};

export default function ReportsPage() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const firstLogin = params.firstLogin === "1";

  const [reports, setReports] = useState<ReportDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // 🔴 Confirm modal state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [targetReport, setTargetReport] = useState<ReportDoc | null>(null);

  const loadReports = useCallback(async () => {
    try {
      const res = await getAccountReports();
      setReports(res.reports ?? []);
    } catch {
      // silent fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  /**
   * ✅ FIRST LOGIN AUTO-REDIRECT
   * Only runs when explicitly requested via ?firstLogin=1
   */
  useEffect(() => {
    if (!firstLogin) return;
    if (loading) return;
    if (reports.length === 0) return;

    // Backend already returns newest first
    const latest = reports[0];

    router.replace(`/account/reports/${latest._id}`);
  }, [firstLogin, loading, reports, router]);

  function requestDelete(report: ReportDoc) {
    setTargetReport(report);
    setConfirmOpen(true);
  }

  async function confirmDelete() {
    if (!targetReport) return;

    setDeletingId(targetReport._id);

    try {
      await deleteAccountReport(targetReport._id);
      setReports((prev) => prev.filter((r) => r._id !== targetReport._id));
    } finally {
      setDeletingId(null);
      setConfirmOpen(false);
      setTargetReport(null);
    }
  }

  function handleView(report: ReportDoc) {
    router.push(`/account/reports/${report._id}`);
  }

  const proReports = reports.filter((r) => r.isPro);
  const freeReports = reports.filter((r) => !r.isPro);

  return (
    <>
      <Screen>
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
              <Text style={styles.backButtonText}>← Back to account</Text>
            </Pressable>

            <Text style={styles.title}>Saved Reports</Text>

            {loading ? (
              <View style={styles.center}>
                <ActivityIndicator />
              </View>
            ) : reports.length === 0 ? (
              <EmptyState onAnalyze={() => router.push("/")} />
            ) : (
              <>
                {proReports.length > 0 && (
                  <Section
                    title="Pro Reports"
                    reports={proReports}
                    deletingId={deletingId}
                    onView={handleView}
                    onDelete={requestDelete}
                  />
                )}

                {freeReports.length > 0 && (
                  <Section
                    title="Free Reports"
                    reports={freeReports}
                    deletingId={deletingId}
                    onView={handleView}
                    onDelete={requestDelete}
                  />
                )}
              </>
            )}
          </View>
        </View>

        {/* 🔴 CONFIRM DELETE MODAL */}
        <ConfirmModal
          visible={confirmOpen}
          title="Delete report?"
          message="This report will be permanently removed."
          confirmLabel="Delete"
          destructive
          loading={!!deletingId}
          onCancel={() => {
            setConfirmOpen(false);
            setTargetReport(null);
          }}
          onConfirm={confirmDelete}
        />
      </Screen>
      <Footer />
    </>
  );
}

/* ---------------------------------------------------
 * Section
 * --------------------------------------------------- */
function Section({
  title,
  reports,
  deletingId,
  onView,
  onDelete,
}: {
  title: string;
  reports: ReportDoc[];
  deletingId: string | null;
  onView: (report: ReportDoc) => void;
  onDelete: (report: ReportDoc) => void;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      <View style={styles.listContainer}>
        <FlatList
          data={reports}
          keyExtractor={(item) => item._id}
          showsVerticalScrollIndicator
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <ReportCard
              report={item}
              deleting={deletingId === item._id}
              onView={() => onView(item)}
              onDelete={() => onDelete(item)}
            />
          )}
        />
      </View>
    </View>
  );
}

/* ---------------------------------------------------
 * Card
 * --------------------------------------------------- */
function ReportCard({
  report,
  deleting,
  onView,
  onDelete,
}: {
  report: ReportDoc;
  deleting: boolean;
  onView: () => void;
  onDelete: () => void;
}) {
  const titlePrefix = report.isPro
    ? "Pro Report for Address:"
    : "Free Report for Address:";

  return (
    <View style={styles.card}>
      <Text style={styles.reportTitle}>
        {titlePrefix} {normalizeAddress(report.addressKey)}
      </Text>

      <Text style={styles.meta}>
        {report.createdAt
          ? new Date(report.createdAt).toLocaleDateString()
          : "—"}
        {report.isPro ? " · Pro" : " · Free"}
      </Text>

      <View style={styles.actions}>
        <Pressable
          onPress={onView}
          style={({ pressed }) => [
            styles.buttonPrimary,
            pressed && { opacity: 0.8 },
          ]}
        >
          <Text style={styles.buttonText}>View</Text>
        </Pressable>

        <Pressable
          onPress={onDelete}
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
}

/* ---------------------------------------------------
 * Empty
 * --------------------------------------------------- */
function EmptyState({ onAnalyze }: { onAnalyze: () => void }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyText}>You haven’t saved any reports yet.</Text>

      <Pressable onPress={onAnalyze}>
        <Text style={styles.actionPrimary}>Analyze your lawn</Text>
      </Pressable>
    </View>
  );
}

/* ---------------------------------------------------
 * Styles
 * --------------------------------------------------- */
const styles = StyleSheet.create({
  page: {
    flex: 1,
    paddingTop: 10,
  },

  container: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 40,
  },

  backButton: {
    marginBottom: 12,
    alignSelf: "flex-start",
  },

  backButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.colors.deepForest,
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
  },

  section: { marginBottom: 24 },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },

  listContainer: { maxHeight: 360 },

  list: { paddingBottom: 8 },

  center: {
    paddingVertical: 40,
    alignItems: "center",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 12,
  },

  reportTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 4,
  },

  meta: {
    fontSize: 13,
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

  empty: {
    marginTop: 48,
    alignItems: "center",
    paddingHorizontal: 24,
  },

  emptyText: {
    fontSize: 14,
    color: theme.colors.muted,
    marginBottom: 16,
    textAlign: "center",
  },

  actionPrimary: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.colors.deepForest,
  },
});
