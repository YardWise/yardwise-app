import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import Footer from "../../../src/components/Layout/Footer";
import Screen from "../../../src/components/Layout/Screen";
import {
  deleteAccountReport,
  getAccountReports,
} from "../../../src/services/accountApi";

import { ConfirmModal } from "../../../src/components/UI/ConfirmModal";
import { Text } from "../../../src/components/UI/Text";
import { theme } from "../../../src/theme";

/* --------------------------------------------------- */
/* Helpers */
/* --------------------------------------------------- */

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

/* --------------------------------------------------- */
/* Types */
/* --------------------------------------------------- */

type ReportDoc = {
  _id: string;
  createdAt?: string;
  addressKey?: string;
  isPro?: boolean;
};

/* --------------------------------------------------- */
/* Page */
/* --------------------------------------------------- */

export default function ReportsPage() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const firstLogin = params.firstLogin === "1";

  const [reports, setReports] = useState<ReportDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [targetReport, setTargetReport] = useState<ReportDoc | null>(null);

  const loadReports = useCallback(async () => {
    try {
      const res = await getAccountReports();
      setReports(res.reports ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  /* First login redirect */
  useEffect(() => {
    if (!firstLogin || loading || reports.length === 0) return;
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

              <Text style={styles.pageTitle}>Saved Reports</Text>
            </View>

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

/* --------------------------------------------------- */
/* Section */
/* --------------------------------------------------- */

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

      {reports.map((item) => (
        <ReportRow
          key={item._id}
          report={item}
          deleting={deletingId === item._id}
          onView={() => onView(item)}
          onDelete={() => onDelete(item)}
        />
      ))}
    </View>
  );
}

/* --------------------------------------------------- */
/* Row */
/* --------------------------------------------------- */

function ReportRow({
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
  return (
    <View style={styles.row}>
      <View>
        <Text style={styles.address}>
          {normalizeAddress(report.addressKey)}
        </Text>

        <Text style={styles.meta}>
          {report.createdAt
            ? new Date(report.createdAt).toLocaleDateString()
            : "—"}{" "}
          • {report.isPro ? "Pro" : "Free"}
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={onView}
          style={({ hovered }) => [
            Platform.OS === "web" && hovered && styles.hover,
          ]}
        >
          <Text style={styles.link}>View report →</Text>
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
      <Text style={styles.emptyText}>You haven’t saved any reports yet.</Text>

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

  backButton: {
    marginBottom: 16,
  },

  backText: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.colors.deepForest,
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 24,
    color: theme.colors.deepForest,
  },

  section: {
    marginBottom: 36,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    color: theme.colors.deepForest,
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
});
