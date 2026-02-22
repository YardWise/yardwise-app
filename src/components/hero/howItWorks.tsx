import { StyleSheet, View, useWindowDimensions } from "react-native";
import { Text } from "../../components/UI/Text";
import { theme } from "../../theme";

export function HowItWorks() {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  return (
    <View style={[styles.wrapper, { paddingVertical: isMobile ? 30 : 80 }]}>
      {/* SECTION LABEL */}
      {/* <Text variant="caption" muted style={styles.sectionLabel}>
        01 — HOW IT WORKS
      </Text> */}

      {/* TITLE */}
      <Text variant="h2" style={[styles.title, isMobile && { textAlign: "center" }]}>
        A simple four-step process to understand your soil.
      </Text>

      {/* ROW OF CARDS */}
      <View style={[styles.row, isMobile && styles.rowMobile]}>
        {/* STEP 1 */}
        <View style={styles.card}>
          <Text variant="h3" style={styles.stepTitle}>
            1. Enter Your Address
          </Text>
          <Text muted style={styles.stepText}>
            We locate your lawn and gather the soil characteristics that matter.
            No testing kits or guesswork required.
          </Text>
        </View>

        {/* STEP 2 */}
        <View style={styles.card}>
          <Text variant="h3" style={styles.stepTitle}>
            2. Analyze Your Soil
          </Text>
          <Text muted style={styles.stepText}>
            YardWise evaluates texture, drainage, horizons, organic matter, and
            more in seconds.
          </Text>
        </View>

        {/* STEP 3 */}
        <View style={styles.card}>
          <Text variant="h3" style={styles.stepTitle}>
            3. Set Your Lawn Goals
          </Text>
          <Text muted style={styles.stepText}>
            Tell us about your lawn, grass type, priorities, and timeline so
            recommendations match your intent, not generic advice.
          </Text>
        </View>

        {/* STEP 4 */}
        <View style={styles.card}>
          <Text variant="h3" style={styles.stepTitle}>
            4. Get Your Lawn Plan
          </Text>
          <Text muted style={styles.stepText}>
            Receive a clear, prioritized lawn plan built from real soil science
            and tailored to your lawn, goals, and timeline.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    maxWidth: 1200,
    alignSelf: "center",
    // paddingVertical handled inline for mobile responsiveness
    paddingHorizontal: theme.spacing.xl,
    position: "relative",
    zIndex: "1",
  },

  sectionLabel: {
    marginBottom: 12,
    letterSpacing: 1.2,
  },

  title: {
    marginBottom: 50,
  },

  /* Row layout */
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 20,
    flexWrap: "wrap",
  },

  /* ✅ Mobile-only centering */
  rowMobile: {
    justifyContent: "center",
  },

  card: {
    backgroundColor: theme.colors.sageGreen,
    padding: 24,
    borderRadius: 16,
    width: "23%",
    minWidth: 250,
    maxWidth: 340, // keeps centered stack looking clean
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  stepTitle: {
    marginBottom: 8,
  },

  stepText: {
    lineHeight: 20,
  },
});
