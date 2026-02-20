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
import { colors } from "../../../src/theme/colors";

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

function formatDate(dateStr?: string) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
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

  useEffect(() => {
    if (!firstLogin || loading || reports.length === 0) return;
    router.replace(`/account/reports/${reports[0]._id}`);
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

  const proReports = reports.filter((r) => r.isPro);
  const freeReports = reports.filter((r) => !r.isPro);

  return (
    <>
      <Screen>
        <View style={styles.page}>
          <View style={styles.container}>
            <Pressable
              onPress={() => router.push("/account")}
              style={({ hovered }) => [
                styles.backButton,
                Platform.OS === "web" && hovered && { opacity: 0.6 },
              ]}
            >
              <Text style={styles.backText}>← Account</Text>
            </Pressable>

            <View style={styles.pageHeader}>
              <Text style={styles.pageTitle}>Reports</Text>
              <Text style={styles.pageSubtitle}>
                Your saved lawn analyses
              </Text>
            </View>

            {loading ? (
              <View style={styles.center}>
                <ActivityIndicator color={colors.deepForest} />
              </View>
            ) : reports.length === 0 ? (
              <EmptyState onAnalyze={() => router.push("/")} />
            ) : (
              <View style={styles.sections}>
                {proReports.length > 0 && (
                  <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                      <View style={styles.proSectionBadge}>
                        <Text style={styles.proSectionBadgeText}>PRO</Text>
                      </View>
                      <Text style={styles.sectionTitle}>Pro Reports</Text>
                      <View style={styles.sectionCount}>
                        <Text style={styles.sectionCountText}>
                          {proReports.length}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.cardList}>
                      {proReports.map((item) => (
                        <ReportCard
                          key={item._id}
                          report={item}
                          deleting={deletingId === item._id}
                          onView={() => router.push(`/account/reports/${item._id}`)}
                          onDelete={() => requestDelete(item)}
                        />
                      ))}
                    </View>
                  </View>
                )}

                {freeReports.length > 0 && (
                  <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                      <Text style={styles.sectionTitle}>Free Reports</Text>
                      <View style={styles.sectionCount}>
                        <Text style={styles.sectionCountText}>
                          {freeReports.length}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.cardList}>
                      {freeReports.map((item) => (
                        <ReportCard
                          key={item._id}
                          report={item}
                          deleting={deletingId === item._id}
                          onView={() => router.push(`/account/reports/${item._id}`)}
                          onDelete={() => requestDelete(item)}
                        />
                      ))}
                    </View>
                  </View>
                )}
              </View>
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
/* ReportCard */
/* --------------------------------------------------- */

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
  const isPro = !!report.isPro;

  return (
    <View style={[styles.card, isPro ? styles.cardPro : styles.cardFree]}>
      {isPro && <View style={styles.cardProAccent} />}

      <View style={styles.cardInner}>
        <View style={styles.cardTop}>
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={[styles.cardAddress, isPro && styles.cardAddressPro]}>
              {normalizeAddress(report.addressKey)}
            </Text>
            <Text style={styles.cardDate}>{formatDate(report.createdAt)}</Text>
          </View>

          <View
            style={[
              styles.tierPill,
              isPro ? styles.tierPillPro : styles.tierPillFree,
            ]}
          >
            <Text
              style={[
                styles.tierPillText,
                isPro ? styles.tierPillTextPro : styles.tierPillTextFree,
              ]}
            >
              {isPro ? "PRO" : "Free"}
            </Text>
          </View>
        </View>

        <View style={styles.cardFooter}>
          <Pressable
            onPress={onView}
            style={({ hovered }) => [
              styles.viewBtn,
              isPro ? styles.viewBtnPro : styles.viewBtnFree,
              Platform.OS === "web" && hovered && { opacity: 0.85 },
            ]}
          >
            <Text
              style={[
                styles.viewBtnText,
                isPro ? styles.viewBtnTextPro : styles.viewBtnTextFree,
              ]}
            >
              View report
            </Text>
          </Pressable>

          <Pressable
            onPress={onDelete}
            disabled={deleting}
            style={({ hovered }) => [
              Platform.OS === "web" && hovered && { opacity: 0.5 },
            ]}
          >
            <Text style={styles.deleteText}>
              {deleting ? "Deleting…" : "Delete"}
            </Text>
          </Pressable>
        </View>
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
      <Text style={styles.emptyTitle}>No reports saved yet</Text>
      <Text style={styles.emptyBody}>
        Run a soil analysis to generate your first report.
      </Text>
      <Pressable
        onPress={onAnalyze}
        style={({ hovered }) => [
          styles.emptyBtn,
          Platform.OS === "web" && hovered && { opacity: 0.85 },
        ]}
      >
        <Text style={styles.emptyBtnText}>Analyze my lawn →</Text>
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
    maxWidth: 860,
    alignSelf: "center",
    paddingHorizontal: 28,
    paddingTop: 32,
    paddingBottom: 80,
  },

  backButton: {
    alignSelf: "flex-start",
    marginBottom: 24,
  },

  backText: {
    fontSize: 13,
    fontWeight: "500",
    color: colors.deepForest,
    opacity: 0.7,
  },

  pageHeader: {
    marginBottom: 36,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  pageTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: colors.textPrimary,
    marginBottom: 4,
  },

  pageSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },

  sections: {
    gap: 40,
  },

  section: {
    gap: 0,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },

  proSectionBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: colors.deepForest,
  },

  proSectionBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 1,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.textPrimary,
    flex: 1,
  },

  sectionCount: {
    paddingHorizontal: 9,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.06)",
  },

  sectionCountText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.textSecondary,
  },

  cardList: {
    gap: 10,
  },

  /* Card base */
  card: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
    flexDirection: "row",
  },

  cardPro: {
    borderColor: colors.deepForest + "30",
    backgroundColor: colors.deepForest + "05",
  },

  cardFree: {
    borderColor: colors.border,
    backgroundColor: "#fff",
  },

  cardProAccent: {
    width: 3,
    backgroundColor: colors.deepForest,
    flexShrink: 0,
  },

  cardInner: {
    flex: 1,
    paddingHorizontal: 18,
    paddingVertical: 16,
    gap: 14,
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },

  cardAddress: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.textPrimary,
  },

  cardAddressPro: {
    color: colors.deepForest,
  },

  cardDate: {
    fontSize: 13,
    color: colors.textSecondary,
  },

  tierPill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    flexShrink: 0,
    marginTop: 2,
  },

  tierPillPro: {
    backgroundColor: colors.deepForest,
  },

  tierPillFree: {
    backgroundColor: "rgba(0,0,0,0.06)",
  },

  tierPillText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  tierPillTextPro: {
    color: "#fff",
  },

  tierPillTextFree: {
    color: colors.textSecondary,
  },

  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },

  viewBtn: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 8,
  },

  viewBtnPro: {
    backgroundColor: colors.deepForest,
  },

  viewBtnFree: {
    borderWidth: 1,
    borderColor: colors.deepForest + "60",
    backgroundColor: "transparent",
  },

  viewBtnText: {
    fontSize: 13,
    fontWeight: "600",
  },

  viewBtnTextPro: {
    color: "#fff",
  },

  viewBtnTextFree: {
    color: colors.deepForest,
  },

  deleteText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: "400",
  },

  center: {
    paddingVertical: 60,
    alignItems: "center",
  },

  empty: {
    paddingTop: 64,
    paddingBottom: 32,
    alignItems: "center",
    gap: 10,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.textPrimary,
  },

  emptyBody: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: "center",
    maxWidth: 320,
  },

  emptyBtn: {
    marginTop: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: colors.deepForest,
  },

  emptyBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
});
