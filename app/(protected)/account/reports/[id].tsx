import { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  Alert,
  ScrollView,
  Pressable,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

import Screen from "../../../../src/components/Layout/Screen";
import { getAccountReportById } from "../../../../src/services/accountApi";

// Adjust this type to match your stored report shape
type ReportDoc = {
  _id: string;
  createdAt?: string;
  isPro?: boolean;
  data: any; // full report payload
};

function Header({ report }: { report: ReportDoc }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Lawn Report</Text>

      <Text style={styles.meta}>
        {report.createdAt
          ? new Date(report.createdAt).toLocaleDateString()
          : ""}
        {report.isPro ? " · Pro Report" : " · Free Report"}
      </Text>
    </View>
  );
}

function ExportSection({
  isPro,
  reportId,
}: {
  isPro?: boolean;
  reportId: string;
}) {
  const handleExport = () => {
    Alert.alert(
      "Upgrade required",
      "Exporting reports is available for Pro users."
    );
  };

  return (
    <View style={styles.exportBox}>
      <Pressable
        style={[
          styles.exportBtn,
          !isPro && styles.exportBtnDisabled,
        ]}
        onPress={handleExport}
      >
        <Text style={styles.exportBtnText}>
          Export PDF
        </Text>
      </Pressable>
    </View>
  );
}



export default function ReportDetailPage() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [report, setReport] = useState<ReportDoc | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    async function load() {
      try {
        const res = await getAccountReportById(id);
        setReport(res.report);
      } catch (err) {
        console.error("[account/reports/:id] load failed", err);
        Alert.alert("Error", "Unable to load report.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  if (loading) {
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
    <Screen>
      <ScrollView contentContainerStyle={styles.container}>
        <Header report={report} />

        {/* 
          IMPORTANT:
          Reuse your existing recommendation / report renderer here.
          Do NOT re-run analysis.
        */}
        <ReportRenderer data={report.data} />

        <ExportSection isPro={report.isPro} reportId={report._id} />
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

  reportBox: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    backgroundColor: "#FFFFFF",
  },

  reportPlaceholder: {
    fontSize: 14,
    color: "#374151",
  },

  exportBox: {
    alignItems: "center",
  },

  exportBtn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: "#166534",
  },

  exportBtnDisabled: {
    backgroundColor: "#9CA3AF",
  },

  exportBtnText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },

  errorText: {
    fontSize: 14,
    color: "#B91C1C",
  },
});
