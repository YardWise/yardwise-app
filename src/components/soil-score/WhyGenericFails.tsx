import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

const GENERIC = [
  '"Water deeply, twice a week" — regardless of your drainage class',
  '"Aerate every fall" — whether your soil is compacted or not',
  '"Add fertilizer in spring" — without knowing your soil\'s baseline OM',
  '"Overseed thin areas" — without knowing why the grass is thin',
];

const PRECISE = [
  "Drainage-adjusted watering based on your soil's hydraulic conductivity",
  "Aeration recommendations informed by bulk density and compaction indicators",
  "Nutrient timing calibrated to your soil's organic matter and CEC profile",
  "Root-cause identification before intervention recommendations",
];

export default function WhyGenericFails() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={[styles.section, isMobile && styles.sectionMobile]}>
      <View style={styles.inner}>
        <Text variant="h2" style={styles.heading}>
          The problem with general lawn care
        </Text>
        <Text style={styles.subheading}>
          Most advice is written for an average that doesn't describe your lawn.
        </Text>

        <View style={[styles.columns, isMobile && styles.columnsMobile]}>
          {/* Left — generic */}
          <View style={[styles.col, styles.colLeft]}>
            <Text style={styles.colLabel}>Generic lawn blog advice</Text>
            {GENERIC.map((item) => (
              <View key={item} style={styles.row}>
                <Text style={styles.xIcon}>✕</Text>
                <Text style={styles.rowText}>{item}</Text>
              </View>
            ))}
          </View>

          {/* Divider */}
          {!isMobile && <View style={styles.divider} />}

          {/* Right — precise */}
          <View style={[styles.col, styles.colRight]}>
            <Text style={[styles.colLabel, styles.colLabelRight]}>
              Address-level soil analysis
            </Text>
            {PRECISE.map((item) => (
              <View key={item} style={styles.row}>
                <Text style={styles.checkIcon}>✓</Text>
                <Text style={styles.rowText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    paddingVertical: 80,
    paddingHorizontal: theme.spacing.xl,
    backgroundColor: theme.colors.bg,
  },
  sectionMobile: {
    paddingVertical: 56,
    paddingHorizontal: theme.spacing.lg,
  },
  inner: {
    maxWidth: 1100,
    width: "100%",
    alignSelf: "center",
  },
  heading: {
    color: theme.colors.textPrimary,
    marginBottom: 12,
    textAlign: "center",
  },
  subheading: {
    fontSize: 16,
    color: theme.colors.muted,
    textAlign: "center",
    marginBottom: 48,
    lineHeight: 24,
  },
  columns: {
    flexDirection: "row",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: "hidden",
  },
  columnsMobile: {
    flexDirection: "column",
  },
  col: {
    flex: 1,
    padding: 28,
    gap: 16,
  },
  colLeft: {
    backgroundColor: "rgba(192,57,43,0.03)",
  },
  colRight: {
    backgroundColor: "rgba(36,69,46,0.04)",
  },
  divider: {
    width: 1,
    backgroundColor: theme.colors.border,
  },
  colLabel: {
    fontSize: 10,
    letterSpacing: 1,
    textTransform: "uppercase",
    color: theme.colors.muted,
    marginBottom: 8,
    fontWeight: "600",
  },
  colLabelRight: {
    color: theme.colors.deepForest,
  },
  row: {
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
  },
  xIcon: {
    fontSize: 13,
    color: "#C0392B",
    marginTop: 2,
    fontWeight: "700",
  },
  checkIcon: {
    fontSize: 13,
    color: "#3E7A52",
    marginTop: 2,
    fontWeight: "700",
  },
  rowText: {
    flex: 1,
    fontSize: 14,
    color: theme.colors.textPrimary,
    lineHeight: 21,
  },
});
