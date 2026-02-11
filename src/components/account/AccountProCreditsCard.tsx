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
    <View style={styles.section}>
      <View style={styles.row}>
        <View style={styles.left}>
          <Text variant="h3" style={styles.title}>
            Pro Report Credits
          </Text>

          <Text style={styles.description}>
            You have{" "}
            <Text style={styles.strong}>
              {proCredits} Pro Report Credit{proCredits !== 1 && "s"}
            </Text>{" "}
            available.
          </Text>

          <Text style={styles.helper}>
            Each credit unlocks one advanced soil report with seasonal guidance
            and exportable recommendations.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",

    paddingVertical: 24,
    paddingHorizontal: 28,

    borderLeftWidth: 2,
    borderLeftColor: "rgba(46,89,57,0.12)",

    marginBottom: 24,
  },

  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  left: {
    flex: 1,
    gap: 8,
  },

  title: {
    color: theme.colors.deepForest,
    fontWeight: "600",
  },

  description: {
    opacity: 0.9,
    lineHeight: 20,
    fontSize: 14,
  },

  strong: {
    fontWeight: "600",
    color: theme.colors.deepForest,
  },

  helper: {
    marginTop: 6,
    opacity: 0.7,
    fontSize: 13,
    lineHeight: 18,
    maxWidth: 720,
  },
});
