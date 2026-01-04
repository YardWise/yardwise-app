import React, { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

import CarePlanTab from "./tabs/CarePlan";
import GrassTab from "./tabs/GrassTab";
import OverviewTab from "./tabs/OverviewTab";
import SeasonalTab from "./tabs/SeasonalTab";
import SoilHealthTab from "./tabs/SoilHealthTab";
import WateringTab from "./tabs/WateringTab";

const tabs = ["Overview", "Soil", "Grass & Turf", "Watering", "Care Plan", "Seasonal Timing"];

export default function RecommendationTabs({ data }) {
  const [active, setActive] = useState("Overview");

  const isPro = data?.metadata?.inference?.tier === "pro";

  const isHighDataAvailable =
  Boolean(data?.pedonAvailability?.available?.available);


  const renderTab = () => {
    switch (active) {
      case "Grass & Turf": return <GrassTab data={data} isPro={isPro} hasNearbySoilProfile={isHighDataAvailable} />;
      case "Soil" : return  <SoilHealthTab data={data} isPro={isPro} hasNearbySoilProfile={isHighDataAvailable} />;
      case "Watering" : return <WateringTab data={data} isPro={isPro} hasNearbySoilProfile={isHighDataAvailable} />;
      case "Care Plan": return <CarePlanTab data={data} isPro={isPro} hasNearbySoilProfile={isHighDataAvailable} />;
      case "Seasonal Timing": return <SeasonalTab data={data} isPro={isPro} hasNearbySoilProfile={isHighDataAvailable} />;
      default: return <OverviewTab data={data} isPro={isPro} hasNearbySoilProfile={isHighDataAvailable} />;
    }
  };

  return (
    <View style={styles.wrapper}>
      
      {/* LEFT TAB COLUMN */}
      <View style={styles.tabColumn}>
        {tabs.map((tab) => {
          const isActive = active === tab;

          return (
            <Pressable
              key={tab}
              onPress={() => setActive(tab)}
              style={[
                styles.tabButton,
                isActive && styles.activeTabButton,
              ]}
            >
              {isActive && <View style={styles.activeIndicator} />}

              <Text
                style={[
                  styles.tabText,
                  isActive ? styles.activeTabText : styles.inactiveTabText,
                ]}
              >
                {tab}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* RIGHT CONTENT */}
      <View style={styles.content}>
        {renderTab()}
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    marginTop: theme.spacing.xl,
    flexDirection: "row",
    backgroundColor: theme.colors.bg,
    paddingHorizontal: 24,
  },

  /* LEFT NAV */
  tabColumn: {
    width: 160,
    paddingTop: theme.spacing.lg,
    paddingLeft: theme.spacing.xl,
    paddingRight: theme.spacing.lg,
  },

  tabButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: theme.spacing.sm,
    marginBottom: theme.spacing.xs,
  },

  activeTabButton: {
    opacity: 1,
  },

  tabText: {
    fontSize: theme.typography.body.fontSize,
  },

  activeTabText: {
    color: theme.colors.textPrimary,
    fontWeight: "600",
  },

  inactiveTabText: {
    color: theme.colors.textSecondary,
  },

  activeIndicator: {
    width: 3,
    height: "100%",
    backgroundColor: theme.colors.moss,
    opacity: 0.6,
    borderRadius: 2,
    marginRight: theme.spacing.sm,
  },

  /* CONTENT */
  content: {
    flex: 1,
    paddingRight: theme.spacing.xl,
    paddingLeft: theme.spacing.xl,
    paddingTop: theme.spacing.lg,
    minHeight: 480,
  },
});
