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
import { theme } from "../../../../src/theme";

/* --------------------------------------------------- */
/* Types */
/* --------------------------------------------------- */
export type ReportDoc = {
  _id: string;
  createdAt?: string;
  reportType: "free" | "pro";
  proUnlocked: boolean;
  addressKey?: string;
  data: any;
};

/* --------------------------------------------------- */
/* Page */
/* --------------------------------------------------- */
export default function ReportDetailPage() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const reportId = useMemo(() => {
    if (typeof params.id === "string") return params.id;
    if (Array.isArray(params.id)) return params.id[0];
    return null;
  }, [params.id]);

  const [report, setReport] = useState<ReportDoc | null>(null);
  const [accountSummary, setAccountSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  /* ---------------------------------- */
  /* Load Report */
  /* ---------------------------------- */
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

  /* ---------------------------------- */
  /* Load Entitlement */
  /* ---------------------------------- */
  useEffect(() => {
    (async () => {
      try {
        const summary = await getAccountSummary();
        setAccountSummary(summary);
      } catch {}
    })();
  }, []);

  async function handleUpgrade(reportId: string) {
    try {
      await consumeProCredit(reportId);
      const updated = await getAccountReportById(reportId);
      setReport(updated);
    } catch (err: any) {
      Alert.alert("Upgrade failed", err.message ?? "Unable to upgrade report.");
    }
  }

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
      }
    } catch {
      Alert.alert("Error", "Failed to export report.");
    }
  }

  const isPro = report?.proUnlocked === true;
  const hasProCredits = (accountSummary?.entitlement?.proCredits ?? 0) > 0;
  const canUpgrade = !isPro && hasProCredits;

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

  return (
    <>
      <Screen>
        <ScrollView contentContainerStyle={styles.page}>
          <View style={styles.container}>
            {/* Back */}
            <Pressable
              onPress={() => router.push("/account/reports")}
              style={({ pressed }) => [
                styles.backLink,
                pressed && { opacity: 0.6 },
              ]}
            >
              <Text style={styles.backText}>← Back to reports</Text>
            </Pressable>

            {/* Header */}
            <View style={styles.headerRow}>
              <View style={styles.headerLeft}>
                <Text style={styles.pageTitle}>Lawn Report</Text>
                <Text style={styles.subMeta}>
                  {report.createdAt
                    ? `Created ${new Date(report.createdAt).toLocaleDateString()}`
                    : ""}
                </Text>
              </View>

              <View style={styles.tierBadge}>
                <Text style={styles.tierText}>{isPro ? "Pro" : "Free"}</Text>
              </View>
            </View>

            {/* Tabs */}
            <RecommendationTabs data={report.data} />

            {/* Actions */}
            <View style={styles.actionsBlock}>
              <View style={styles.actionsRow}>
                <Pressable
                  onPress={() => handleExport(report._id)}
                  disabled={!isPro}
                  style={({ hovered }) => [
                    styles.primaryBtn,
                    !isPro && styles.disabledBtn,
                    Platform.OS === "web" &&
                      hovered &&
                      isPro && { opacity: 0.9 },
                  ]}
                >
                  <Text style={styles.primaryText}>Export PDF</Text>
                </Pressable>

                {!isPro && (
                  <Pressable
                    disabled={!canUpgrade}
                    onPress={() => handleUpgrade(report._id)}
                    style={({ hovered }) => [
                      styles.secondaryBtn,
                      !canUpgrade && styles.disabledBtn,
                      Platform.OS === "web" &&
                        hovered &&
                        canUpgrade && { opacity: 0.9 },
                    ]}
                  >
                    <Text style={styles.secondaryText}>Upgrade to Pro</Text>
                  </Pressable>
                )}
              </View>

              {!isPro && !hasProCredits && (
                <Text style={styles.hint}>
                  Purchase a Pro credit to unlock upgrades.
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

/* --------------------------------------------------- */
/* Styles */
/* --------------------------------------------------- */
const styles = StyleSheet.create({
  page: {
    paddingTop: 100,
    paddingBottom: 48,
  },

  container: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: 28,
    borderLeftWidth: 2,
    borderLeftColor: "rgba(46,89,57,0.12)",
  },

  backLink: {
    marginBottom: 16,
  },

  backText: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.colors.deepForest,
  },

  headerBlock: {
    marginBottom: 24,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
    color: theme.colors.deepForest,
  },

  meta: {
    marginTop: 6,
    fontSize: 13,
    opacity: 0.6,
  },

  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },

  badgePro: {
    backgroundColor: "rgba(46,89,57,0.1)",
  },

  badgeFree: {
    backgroundColor: "rgba(0,0,0,0.06)",
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },

  badgeTextPro: {
    color: theme.colors.deepForest,
  },

  badgeTextFree: {
    opacity: 0.7,
  },

  actionsBlock: {
    marginTop: 32,
    alignItems: "center",
  },

  actionsRow: {
    flexDirection: "row",
    gap: 16,
  },

  primaryBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: theme.colors.deepForest,
  },

  secondaryBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: "#0F766E",
  },

  disabledBtn: {
    backgroundColor: "#D1D5DB",
  },

  primaryText: {
    color: "#fff",
    fontWeight: "600",
  },

  secondaryText: {
    color: "#fff",
    fontWeight: "600",
  },

  hint: {
    marginTop: 10,
    fontSize: 12,
    opacity: 0.6,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  errorText: {
    color: "#B91C1C",
  },

  backLink: {
    marginBottom: 16,
  },

  backText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#166534",
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
  },

  headerLeft: {
    gap: 6,
  },

  pageTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: "#1F2937",
  },

  subMeta: {
    fontSize: 13,
    color: "#6B7280",
  },

  tierBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.06)",
  },

  tierText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#374151",
  },
});
