import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function DataTransparencySection() {
  const { width } = useWindowDimensions();

  const isTablet = width <= 1100 && width > 700;
  const isMobile = width <= 700;

  return (
    <View style={styles.wrapper}>
      {/* Headline */}
      <Text variant="h2" style={styles.heading}>
        Built on real data. Not guesswork.
      </Text>

      {/* Body */}
      <Text style={styles.body}>
        YardWise doesn’t rely on assumptions or generic advice. {"\n"}
        Every recommendation begins with publicly available soil, land, and
        environmental data tied directly to your address. These are the same
        kinds of records used by universities and public agencies.
      </Text>

      {/* Pillars Section */}
      <View id="data" style={styles.dataSection}>
        <View style={styles.pillarsContainer}>
          <View
            style={[
              styles.pillarsRow,
              isTablet && styles.pillarsRowTablet,
              isMobile && styles.pillarsRowMobile,
            ]}
          >
            <Pillar
              title="Data Sources"
              type="positive"
              items={[
                "USDA SSURGO soil survey data",
                "USDA pedon and soil characterization datasets",
                "ISRIC SoilGrids global soil data",
                "NOAA and national climate datasets",
                "USGS geographic and land data",
              ]}
            />

            <Pillar
              title="How it’s used"
              type="process"
              items={[
                "Your address is matched to the soil beneath it",
                "Soil characteristics are evaluated in context",
                "Signals are translated into clear, practical guidance",
              ]}
            />

            <Pillar
              title="What it’s not"
              type="negative"
              items={[
                "No soil test kits",
                "No product upsells",
                "No paid recommendations",
              ]}
            />
          </View>
        </View>
      </View>

      {/* Closing */}
      <Text style={styles.closing}>
        We focus on helping you understand your lawn so you can make informed
        decisions with confidence.
      </Text>

      {/* Minimal separator */}
      <View style={styles.separatorWrapper}>
        <View style={styles.separator} />
      </View>
    </View>
  );
}

/* ───────────────────────────────────────────────
   Pillar Component
─────────────────────────────────────────────── */

function Pillar({
  title,
  items,
  type,
}: {
  title: string;
  items: string[];
  type: "positive" | "negative" | "process";
}) {
  const getIcon = () => {
    if (type === "positive") return "check-circle-outline";
    if (type === "negative") return "close-circle-outline";
    return "arrow-right-circle-outline";
  };

  const getIconColor = () => {
    if (type === "positive") return "#A8D5A2";
    if (type === "negative") return "#F2A6A6";
    return "#E3E8E0";
  };

  return (
    <View style={styles.pillar}>
      <Text variant="h3" style={styles.pillarTitle}>
        {title}
      </Text>
      <View style={styles.titleDivider} />

      {items.map((item) => (
        <View key={item} style={styles.itemRow}>
          <MaterialCommunityIcons
            name={getIcon()}
            size={18}
            color={getIconColor()}
            style={styles.icon}
          />
          <Text style={styles.item}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

/* ───────────────────────────────────────────────
   Styles
─────────────────────────────────────────────── */

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    alignSelf: "center",
    paddingTop: 120,
    paddingHorizontal: 24,
    backgroundColor: theme.colors.canvasIvory,
  },

  heading: {
    textAlign: "center",
    marginBottom: 28,
    color: theme.colors.textPrimary,
  },

  body: {
    textAlign: "center",
    maxWidth: 680,
    alignSelf: "center",
    marginBottom: 72,
    lineHeight: 24,
    color: theme.colors.textSecondary,
  },

  dataSection: {
    backgroundColor: theme.colors.deepForest,
    paddingVertical: 70,
    paddingHorizontal: 40,
    borderRadius: 16,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.08)",
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
  },

  pillarsContainer: {
    width: "100%",
    maxWidth: 1000,
    alignSelf: "center",
  },

  /* DESKTOP */
  pillarsRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-start",
    flexWrap: "wrap",
    gap: 80,
  },

  /* TABLET: two columns, left aligned */
  pillarsRowTablet: {
    justifyContent: "flex-start",
    gap: 60,
  },

  /* MOBILE: single column */
  pillarsRowMobile: {
    flexDirection: "column",
    gap: 50,
  },

  pillar: {
    width: 280,
  },

  pillarTitle: {
    marginBottom: 24,
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 20,
    letterSpacing: 0.3,
  },

  titleDivider: {
    width: 50,
    height: 2,
    backgroundColor: "rgba(255,255,255,0.18)",
    marginBottom: 20,
  },

  itemRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },

  icon: {
    marginRight: 10,
    marginTop: 2,
  },

  item: {
    flex: 1,
    lineHeight: 22,
    color: "#E3E8E0",
  },

  closing: {
    marginTop: 72,
    textAlign: "center",
    fontStyle: "italic",
    color: theme.colors.textSecondary,
  },

  separatorWrapper: {
    width: "100%",
    alignItems: "center",
    marginTop: 80,
  },

  separator: {
    width: 80,
    height: 3,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
  },
});
