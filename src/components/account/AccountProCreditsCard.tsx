import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export interface AccountProCreditsCardProps {
  proCredits?: number | null;
}

export function AccountProCreditsCard({
  proCredits,
}: AccountProCreditsCardProps) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  if (!proCredits || proCredits <= 0) return null;

  return (
    <View style={styles.card}>
      {/* Row that collapses on mobile */}
      <View style={[styles.row, isMobile && styles.rowMobile]}>
        <View style={styles.left}>
          <View style={styles.headerRow}>
            <Text variant="h3">Pro Report Credits</Text>
          </View>

          <Text variant="body" style={styles.description}>
            You have{" "}
            <Text style={styles.strong}>
              {proCredits} Pro Report Credit{proCredits !== 1 && "s"}
            </Text>{" "}
            available.
          </Text>

          <Text variant="caption" style={styles.helper}>
            Each credit unlocks one advanced soil report with seasonal guidance
            and exportable recommendations.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",          // mobile-safe
    maxWidth: 1100,         // matches other cards
    padding: 16,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.55)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
  },

  /* --- Row logic --- */
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
  },

  rowMobile: {
    flexDirection: "column",
  },

  left: {
    flex: 1,
  },

  headerRow: {
    marginBottom: 6,
  },

  description: {
    marginTop: 6,
    opacity: 0.9,
    lineHeight: 20,
  },

  strong: {
    fontWeight: "600",
    color: theme.colors.deepForest,
  },

  helper: {
    marginTop: 8,
    opacity: 0.7,
    maxWidth: 720,
  },
});
