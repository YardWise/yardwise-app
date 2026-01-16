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

import Footer from "../../../../src/components/Layout/Footer";
import Screen from "../../../../src/components/Layout/Screen";
import RecommendationTabs from "../../../../src/components/recommendation/RecommendationTabs";
import {
  consumeProCredit,
  exportAccountReport,
  getAccountReportById,
  getAccountSummary,
} from "../../../../src/services/accountApi";

/* ---------------------------------------------------
 * Types
 * -------------------------------------------------- */
export type ReportDoc = {
  _id: string;
  userId: string;
  createdAt?: string;
  reportType: "free" | "pro";
  proUnlocked: boolean;
  addressKey?: string;
  data: {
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
 * Export handler (pure helper)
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
   * Resolve reportId
   * ---------------------------------- */
  const reportId = useMemo(() => {
    if (typeof params.id === "string") return params.id;
    if (Array.isArray(params.id)) return params.id[0];
    return null;
  }, [params.id]);

  const [report, setReport] = useState<ReportDoc | null>(null);
  const [accountSummary, setAccountSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  /* ------------------------------------
   * Load report
   * ---------------------------------- */
  useEffect(() => {
    if (!reportId) return;

    let mounted = true;
    setLoading(true);

    (async () => {
      try {
        const res = await getAccountReportById(reportId);
        if (mounted) setReport(res);
      } catch {
        Alert.alert("Error", "Unable to load report.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [reportId]);

  /* ------------------------------------
   * Load account entitlement
   * ---------------------------------- */
  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const summary = await getAccountSummary();
        if (mounted) setAccountSummary(summary);
      } catch {
        // fail closed
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  /* ------------------------------------
   * Upgrade handler (MUST live here)
   * ---------------------------------- */
  async function handleUpgrade(reportId: string) {
    try {
      await consumeProCredit(reportId);

      // Reload report so UI flips to Pro
      const updated = await getAccountReportById(reportId);
      setReport(updated);
    } catch (err: any) {
      Alert.alert(
        "Upgrade failed",
        err.message ?? "Unable to upgrade report."
      );
    }
  }

  /* ------------------------------------
   * Derived state
   * ---------------------------------- */
  const isPro = report?.proUnlocked === true;

  const hasProCredits =
    (accountSummary?.entitlement?.proCredits ?? 0) > 0;

  const canUpgrade = !isPro && hasProCredits;

  const patchedData = useMemo(() => {
    if (!report?.data) return report?.data;

    return {
      ...report.data,
      metadata: {
        ...report.data.metadata,
        inference: {
          ...report.data.metadata?.inference,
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
    <>
    <Screen>
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.container}>
          <Pressable
            onPress={() => router.push("/account/reports")}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>← Back to reports</Text>
          </Pressable>

          <View style={styles.header}>
            <Text style={styles.title}>Lawn Report</Text>
            <Text style={styles.meta}>
              {report.createdAt
                ? new Date(report.createdAt).toLocaleDateString()
                : ""}
              {isPro ? " · Pro" : " · Free"}
            </Text>
          </View>

          <RecommendationTabs data={patchedData} />

          <View style={styles.exportContainer}>
            <View style={styles.exportRow}>
              <Pressable
                onPress={() => handleExport(report._id)}
                disabled={!isPro}
                style={[
                  styles.exportButton,
                  !isPro && styles.exportButtonDisabled,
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
                <Pressable
                  disabled={!canUpgrade}
                  onPress={() => handleUpgrade(report._id)}
                  style={[
                    styles.upgradeButton,
                    !canUpgrade && styles.upgradeButtonDisabled,
                  ]}
                >
                  <Text
                    style={[
                      styles.upgradeText,
                      !canUpgrade && styles.upgradeTextDisabled,
                    ]}
                  >
                    Upgrade to Pro
                  </Text>
                </Pressable>
              )}
            </View>

            {!isPro && !hasProCredits && (
              <Text style={styles.exportHint}>
                Purchase a Pro report to unlock upgrades.
              </Text>
            )}
          </View>
        </View>
      </ScrollView>
    </Screen>
    <Footer />
    </>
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
  },
  meta: {
    fontSize: 13,
    color: "#6B7280",
  },
  exportContainer: {
    marginTop: 24,
    alignItems: "center",
  },
  exportRow: {
    flexDirection: "row",
    gap: 12,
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
  upgradeButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: "#0F766E",
  },
  upgradeButtonDisabled: {
    backgroundColor: "#D1D5DB",
  },
  upgradeText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },
  upgradeTextDisabled: {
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
