import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Screen from "../../../../src/components/Layout/Screen";
import RecommendationTabs from "../../../../src/components/recommendation/RecommendationTabs";
import {
  exportAccountReport,
  getAccountReportById,
} from "../../../../src/services/accountApi";

/* ---------------------------------------------------
 * Types
 * -------------------------------------------------- */
export type ReportDoc = {
  _id: string;
  userId: string;
  createdAt?: string;

  // How the report was generated
  reportType: "free" | "pro";

  // Entitlement (authoritative)
  proUnlocked: boolean;

  addressKey?: string;

  // Engine output
  data: {
    query?: any;
    geocode?: any;
    scores?: any;
    recommendations?: any;
    metadata?: {
      inference?: {
        tier?: "free" | "pro";
        [key: string]: any;
      };
      [key: string]: any;
    };
    [key: string]: any;
  };
};

/* ---------------------------------------------------
 * Export handler
 * -------------------------------------------------- */
async function handleExport(reportId: string) {
  try {
    const blob = await exportAccountReport(reportId);

    if (Platform.OS === "web") {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `yardwise-report-${reportId}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } else {
      Alert.alert("Export ready", "PDF export is available on web for now.");
    }
  } catch (err: any) {
    if (err.response?.status === 403) {
      Alert.alert(
        "Upgrade required",
        "Exporting reports is available for Pro users."
      );
      return;
    }

    Alert.alert("Error", "Failed to export report.");
  }
}

/* ---------------------------------------------------
 * Page
 * -------------------------------------------------- */
export default function ReportDetailPage() {
  const router = useRouter();
  const params = useLocalSearchParams();

  /* ------------------------------------
   * Resolve reportId safely
   * ---------------------------------- */
  const reportId = useMemo(() => {
    if (typeof params.id === "string") return params.id;
    if (Array.isArray(params.id)) return params.id[0];
    return null;
  }, [params.id]);

  const [report, setReport] = useState<ReportDoc | null>(null);
  const [loading, setLoading] = useState(true);

  /* ------------------------------------
   * Load report
   * ---------------------------------- */
  useEffect(() => {
    if (typeof reportId !== "string") return;

    let isMounted = true;
    setLoading(true);
    setReport(null);

    async function load() {
      try {
        const res = await getAccountReportById(reportId);
        if (isMounted) setReport(res);
      } catch (err) {
        console.error("[account/reports/:id] load failed", err);
        Alert.alert("Error", "Unable to load report.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    load();
    return () => {
      isMounted = false;
    };
  }, [reportId]);

  /* ------------------------------------
   * Entitlement + inference normalization
   * ---------------------------------- */
  const isPro = report?.proUnlocked === true;

  const patchedData = useMemo(() => {
    if (!report?.data) return report?.data;

    const existingMetadata = report.data.metadata ?? {};
    const existingInference = existingMetadata.inference ?? {};

    return {
      ...report.data,
      metadata: {
        ...existingMetadata,
        inference: {
          ...existingInference,
          tier: isPro ? "pro" : "free",
        },
      },
    };
  }, [report, isPro]);

  /* ------------------------------------
   * Guard states
   * ---------------------------------- */
  if (!reportId || loading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator />
        </View>
      </Screen>
    );
  }

  if (!report) {
    return (
      <Screen>
        <View style={styles.center}>
          <Text style={styles.errorText}>Report not found.</Text>
        </View>
      </Screen>
    );
  }

  /* ------------------------------------
   * Render
   * ---------------------------------- */
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.container}>
          {/* Back */}
          <Pressable
            onPress={() => router.push("/account/reports")}
            style={({ pressed }) => [
              styles.backButton,
              pressed && { opacity: 0.7 },
            ]}
          >
            <Text style={styles.backButtonText}>← Back to reports</Text>
          </Pressable>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Lawn Report</Text>
            <Text style={styles.meta}>
              {report.createdAt
                ? new Date(report.createdAt).toLocaleDateString()
                : ""}
              {isPro ? " · Pro" : " · Free"}
            </Text>
          </View>

          {/* Report content */}
          <RecommendationTabs data={patchedData} />

          {/* Export */}
          <View style={styles.exportContainer}>
            <Pressable
              onPress={() => handleExport(report._id)}
              disabled={!isPro}
              style={({ pressed }) => [
                styles.exportButton,
                !isPro && styles.exportButtonDisabled,
                pressed && isPro && { opacity: 0.85 },
              ]}
            >
              <Text
                style={[
                  styles.exportText,
                  !isPro && styles.exportTextDisabled,
                ]}
              >
                Export PDF
              </Text>
            </Pressable>

            {!isPro && (
              <Text style={styles.exportHint}>
                PDF export is available for Pro reports.
              </Text>
            )}
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

/* ---------------------------------------------------
 * Styles
 * -------------------------------------------------- */
const styles = StyleSheet.create({
  page: {
    paddingBottom: 32,
  },

  container: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: 16,
    paddingTop: 20,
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

  header: {
    marginBottom: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 4,
  },

  meta: {
    fontSize: 13,
    color: "#6B7280",
  },

  exportContainer: {
    marginTop: 24,
    alignItems: "center",
  },

  exportButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: "#166534",
  },

  exportButtonDisabled: {
    backgroundColor: "#D1D5DB",
  },

  exportText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },

  exportTextDisabled: {
    color: "#6B7280",
  },

  exportHint: {
    marginTop: 8,
    fontSize: 12,
    color: "#6B7280",
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  errorText: {
    fontSize: 14,
    color: "#B91C1C",
  },
});
