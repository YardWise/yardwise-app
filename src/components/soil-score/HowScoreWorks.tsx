import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

const BLOCKS = [
  {
    icon: "layers-outline" as const,
    label: "Soil Texture",
    desc: "The ratio of sand, silt, and clay in your soil horizon. Determines water retention, root penetration, and compaction tendency.",
  },
  {
    icon: "water-outline" as const,
    label: "Drainage Profile",
    desc: "How quickly water moves through the soil column. Affects root oxygen levels, disease pressure, and nutrient leaching rates.",
  },
  {
    icon: "thermometer-outline" as const,
    label: "Climate Context",
    desc: "Historical precipitation, freeze cycles, and heat accumulation mapped to your local microclimate. Lawn stress is seasonal before it becomes visible.",
  },
  {
    icon: "chart-bar" as const,
    label: "Environmental Load",
    desc: "Slope gradient, runoff potential, and surface organic matter. These factors compound over time and are invisible to standard lawn care advice.",
  },
];

export default function HowScoreWorks() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const columns = width < 640 ? 1 : 2;

  return (
    <View style={[styles.section, isMobile && styles.sectionMobile]}>
      <View style={styles.inner}>
        <Text variant="h2" style={styles.heading}>
          What the score measures
        </Text>
        <Text style={styles.subheading}>
          Each score is derived from official soil horizon data and four
          environmental dimensions specific to your address.
        </Text>

        <View
          style={[
            styles.grid,
            columns === 1 && { flexDirection: "column" },
          ]}
        >
          {BLOCKS.map((b) => (
            <View
              key={b.label}
              style={[
                styles.block,
                columns === 1 && { width: "100%" },
                columns === 2 && { width: "48%" },
              ]}
            >
              <View style={styles.iconRow}>
                <MaterialCommunityIcons
                  name={b.icon}
                  size={24}
                  color={theme.colors.deepForest}
                />
              </View>
              <Text style={styles.label}>{b.label}</Text>
              <Text style={styles.desc}>{b.desc}</Text>
            </View>
          ))}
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
    maxWidth: 560,
    alignSelf: "center",
    lineHeight: 24,
    marginBottom: 48,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 24,
  },
  block: {
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    flex: 1,
    minWidth: 220,
  },
  iconRow: {
    marginBottom: 12,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.colors.textPrimary,
    marginBottom: 8,
  },
  desc: {
    fontSize: 14,
    color: theme.colors.muted,
    lineHeight: 21,
  },
});
