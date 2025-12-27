import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

type Report = {
  id: string;
  title: string;
  createdAt?: string;
};

type ProSavedReportsProps = {
  reports?: Report[];
  onViewReports?: () => void;
};

export function ProSavedReports({
  reports = [],
  onViewReports,
}: ProSavedReportsProps) {
  const hasReports = reports.length > 0;

  return (
    <View style={styles.card}>
      {/* Section header */}
      <View style={styles.header}>
        <Text variant="h3">Saved Pro Reports</Text>
        <Text muted>
          {hasReports
            ? `${reports.length} report saved`
            : "No reports saved yet"}
        </Text>
      </View>

      {/* Report list (only if present) */}
      {hasReports && (
        <View style={styles.list}>
          {reports.map((report) => (
            <View key={report.id} style={styles.reportRow}>
              <Text>{report.title}</Text>

              {report.createdAt && (
                <Text muted>
                  Generated {report.createdAt}
                </Text>
              )}
            </View>
          ))}
        </View>
      )}

      {/* Action */}
      <Pressable onPress={onViewReports} style={styles.button}>
        <Text variant="button">View reports</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    maxWidth: 1100,
    width: "100%",
    backgroundColor: theme.colors.subtleOnDark,
    borderRadius: 16,
    padding: 24,
    gap: 16,

    shadowColor: theme.colors.neutralGrey,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  header: {
    gap: 4,
  },

  list: {
    gap: 12,
  },

  reportRow: {
    gap: 2,
  },

  button: {
    alignSelf: "flex-start",
    marginTop: 4,
    backgroundColor: theme.colors.deepForest,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },
});
