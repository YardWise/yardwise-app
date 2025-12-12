import React, { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

import GrassTab from "./tabs/GrassTab";
import OverviewTab from "./tabs/OverviewTab";
import PlanTab from "./tabs/PlanTab";
import SoilTab from "./tabs/SoilTab";

const tabs = ["Overview", "Soil", "Grass", "Water", "Plan"];

export default function RecommendationTabs({ data }) {
  const [active, setActive] = useState("Overview");

  const renderTab = () => {
    switch (active) {
      case "Soil": return <SoilTab data={data} />;
      case "Grass": return <GrassTab data={data} />;
      case "Plan": return <PlanTab data={data} />;
      default: return <OverviewTab data={data} />;
    }
  };

  return (
    <View style={styles.wrapper}>

      {/* TAB HEADERS */}
      <View style={styles.tabRow}>
        {tabs.map((tab) => {
          const isActive = active === tab;

          return (
            <Pressable key={tab} onPress={() => setActive(tab)} style={styles.tabButton}>
              <Text
                style={[
                  styles.tabText,
                  isActive ? styles.activeTabText : styles.inactiveTabText,
                ]}
              >
                {tab}
              </Text>

              {isActive && <View style={styles.activeIndicator} />}
            </Pressable>
          );
        })}
      </View>

      {/* CONTENT */}
      <View style={styles.content}>
        {renderTab()}
      </View>

      {/* DIVIDER */}
      {/* <View style={styles.bottomDivider} /> */}

      <View style={styles.separatorWrapper}>
        <View style={styles.separator} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
   wrapper: {
    width: "100%",
    marginTop: theme.spacing.xl,
    backgroundColor: theme.colors.bg,
  },

  tabRow: {
    flexDirection: "row",
    justifyContent: "space-between",     // ⬅ even spacing across entire width
    alignItems: "center",
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.sm,
    width: "100%",
  },

  tabButton: {
    alignItems: "center",                // ⬅ ensures text + indicator center
    justifyContent: "center",
    flex: 1,                              // ⬅ each tab gets equal width
  },

  tabText: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    textAlign: "center",                 // ⬅ centers the label
  },

  activeTabText: {
    color: theme.colors.textPrimary,
    fontWeight: "600",
  },

  inactiveTabText: {
    color: theme.colors.textSecondary,
  },

  activeIndicator: {
    marginTop: theme.spacing.xs,
    height: 2,
    width: 24,
    backgroundColor: theme.colors.moss,
    opacity: 0.6,
    borderRadius: 2,
    alignSelf: "center",                 // ⬅ centers the indicator
  },

  content: {
    marginTop: theme.spacing.xl,
    minHeight: 480,
    paddingBottom: theme.spacing.xxl,
  },

  bottomDivider: {
    width: "100%",
    height: 1,
    backgroundColor: theme.colors.border,
    opacity: 0.6,
    marginTop: theme.spacing.md,
  },

  separatorWrapper: {
    width: "100%",
    alignItems: "center",
    marginTop: 80,
  },

  separator: {
    width: 80,
    height: 2,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
  },
});
