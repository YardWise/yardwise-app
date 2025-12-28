import { useLocalSearchParams } from "expo-router";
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

type ReportDoc = {
  _id: string;
  createdAt?: string;
  reportType?: "free" | "pro";
  data: any;
};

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
      Alert.alert(
        "Export ready",
        "PDF export is available on web for now."
      );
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

export default function ReportDetailPage() {
  const params = useLocalSearchParams();

  /**
   * Normalize reportId safely.
   * Expo Router params may be undefined or arrays on first render.
   */
  const reportId = useMemo(() => {
    if (typeof params.id === "string") return params.id;
    if (Array.isArray(params.id)) return params.id[0];
    return null;
  }, [params.id]);

  const hasReportId = reportId !== null;

  const [report, setReport] = useState<ReportDoc | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!reportId) return;

    let isMounted = true;
    setLoading(true);
    setReport(null);

    async function load() {
      try {
        const res = await getAccountReportById(reportId);
        if (isMounted) {
          setReport(res);
        }
      } catch (err) {
        console.error("[account/reports/:id] load failed", err);
        Alert.alert("Error", "Unable to load report.");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, [reportId]);

  /**
   * 1. Route param not ready yet
   */
  if (!hasReportId) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator />
        </View>
      </Screen>
    );
  }

  /**
   * 2. Actively loading
   */
  if (loading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator />
        </View>
      </Screen>
    );
  }

  /**
   * 3. Loaded but no report exists
   */
  if (!report) {
    return (
      <Screen>
        <View style={styles.center}>
          <Text style={styles.errorText}>Report not found.</Text>
        </View>
      </Screen>
    );
  }

  /**
   * 4. Loaded and ready — render report
   */
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Lawn Report</Text>
          <Text style={styles.meta}>
            {report.createdAt
              ? new Date(report.createdAt).toLocaleDateString()
              : ""}
            {report.reportType === "pro" ? " · Pro" : " · Free"}
          </Text>
        </View>
        

        {/* IMPORTANT: pass full persisted report data */}
        <RecommendationTabs data={report.data} />
        <View style={styles.exportContainer}>
          <Pressable
            style={styles.exportButton}
            onPress={() => handleExport(report._id)}
          >
            <Text style={styles.exportText}>Export PDF</Text>
          </Pressable>
        </View>

      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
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

  errorText: {
    fontSize: 14,
    color: "#B91C1C",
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

  exportText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },

});
