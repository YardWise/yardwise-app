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
  deleteAccountReport,
  getAccountReports,
} from "../../../src/services/accountApi";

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
        : word[0].toUpperCase() + word.slice(1).toLowerCase()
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

  const [reports, setReports] = useState<ReportDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadReports = useCallback(async () => {
    try {
      const res = await getAccountReports();
      setReports(res.reports ?? []);
    } catch (err) {
      console.error("[account/reports] load failed", err);
      Alert.alert("Error", "Unable to load saved reports.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const handleDelete = (report: ReportDoc) => {
    Alert.alert(
      "Delete report?",
      "This report will be permanently removed.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              setDeletingId(report._id);
              await deleteAccountReport(report._id);
              setReports((prev) =>
                prev.filter((r) => r._id !== report._id)
              );
            } catch (err) {
              console.error("[account/reports] delete failed", err);
              Alert.alert("Error", "Failed to delete report.");
            } finally {
              setDeletingId(null);
            }
          },
        },
      ]
    );
  };

  const handleView = (report: ReportDoc) => {
    router.push(`/account/reports/${report._id}`);
  };

  const proReports = reports.filter((r) => r.isPro);
  const freeReports = reports.filter((r) => !r.isPro);

  return (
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
                  onDelete={handleDelete}
                />
              )}

              {freeReports.length > 0 && (
                <Section
                  title="Free Reports"
                  reports={freeReports}
                  deletingId={deletingId}
                  onView={handleView}
                  onDelete={handleDelete}
                />
              )}
            </>
          )}
        </View>
      </View>
    </Screen>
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
        <Pressable onPress={onView}>
          <Text style={styles.actionPrimary}>View</Text>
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

/* ---------------------------------------------------
 * Empty
 * --------------------------------------------------- */
function EmptyState({ onAnalyze }: { onAnalyze: () => void }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyText}>
        You haven’t saved any reports yet.
      </Text>

      <Pressable onPress={onAnalyze}>
        <Text style={styles.actionPrimary}>
          Analyze your lawn
        </Text>
      </Pressable>
    </View>
  );
}

/* ---------------------------------------------------
 * Styles (MOBILE SAFE)
 * --------------------------------------------------- */
const styles = StyleSheet.create({
  page: {
    flex: 1,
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
    color: "#166534",
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
  },

  section: {
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },

  listContainer: {
    maxHeight: 360,
  },

  list: {
    paddingBottom: 8,
  },

  center: {
    paddingVertical: 40,
    alignItems: "center",
  },

  card: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
  },

  reportTitle: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 4,
  },

  meta: {
    fontSize: 13,
    color: "#6B7280",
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
