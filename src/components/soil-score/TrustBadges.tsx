import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

const BADGES = [
  {
    icon: "database-outline" as const,
    text: "Built on USDA Web Soil Survey data",
  },
  {
    icon: "map-outline" as const,
    text: "Nationwide coverage across all 50 states",
  },
  {
    icon: "shield-outline" as const,
    text: "Environmental datasets updated quarterly",
  },
  {
    icon: "lock-outline" as const,
    text: "Your address is never stored or shared",
  },
];

export default function TrustBadges() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={[styles.section, isMobile && styles.sectionMobile]}>
      <View
        style={[styles.row, isMobile && styles.rowMobile]}
      >
        {BADGES.map((b) => (
          <View key={b.text} style={styles.badge}>
            <MaterialCommunityIcons
              name={b.icon}
              size={13}
              color={theme.colors.deepForest}
            />
            <Text style={styles.badgeText}>{b.text}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    paddingVertical: 40,
    paddingHorizontal: theme.spacing.xl,
    backgroundColor: theme.colors.bg,
  },
  sectionMobile: {
    paddingHorizontal: theme.spacing.lg,
  },
  row: {
    maxWidth: 1100,
    width: "100%",
    alignSelf: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 12,
  },
  rowMobile: {
    flexDirection: "column",
    alignItems: "center",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(36,69,46,0.07)",
    borderWidth: 1,
    borderColor: "rgba(36,69,46,0.15)",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.deepForest,
    opacity: 0.85,
  },
});
