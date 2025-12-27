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

type ReportDoc = {
  _id: string;
  createdAt?: string;
  address?: string;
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

  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.title}>Saved Reports</Text>

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator />
          </View>
        ) : reports.length === 0 ? (
          <EmptyState onAnalyze={() => router.push("/")} />
        ) : (
          <FlatList
            data={reports}
            keyExtractor={(item) => item._id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <ReportCard
                report={item}
                deleting={deletingId === item._id}
                onView={() => handleView(item)}
                onDelete={() => handleDelete(item)}
              />
            )}
          />
        )}
      </View>
    </Screen>
  );
}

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
  return (
    <View style={styles.card}>
      <Text style={styles.reportTitle}>
        {report.address || "Lawn analysis"}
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

  reportTitle: {
    fontSize: 16,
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
