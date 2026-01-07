import React, { useMemo, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

import AmendmentsTab from "./tabs/AmendmentsTab";
import FertilizerTab from "./tabs/FertilizerTab";
import GrassTab from "./tabs/GrassTab";
import MaintenanceTab from "./tabs/MaintenanceTab";
import NutrientsTab from "./tabs/NutrientsTab";
import OverviewTab from "./tabs/OverviewTab";
import SeasonalTab from "./tabs/SeasonalTab";
import SoilHealthTab from "./tabs/SoilHealthTab";
import WateringTab from "./tabs/WateringTab";

// Future Pro-only tabs
// import FertilizerTab from "./tabs/FertilizerTab";
// import AmendmentsTab from "./tabs/AmendmentsTab";

export default function RecommendationTabs({ data }) {

  console.log("From [id].tsx", data);

  const [active, setActive] = useState("Overview");

  const isPro = data?.metadata?.inference?.tier === "pro";
  const hasNearbySoilProfile = Boolean(
    data?.pedonAvailability?.available?.available
  );

  const recommendations = data?.recommendations ?? {};

  const tabs = useMemo(() => {
    return [
      {
        key: "Overview",
        label: "Overview",
        render: () => (
          <OverviewTab data={data} isPro={isPro} hasNearbySoilProfile={hasNearbySoilProfile} />
        ),
      },
      {
        key: "Soil",
        label: "Soil",
        render: () => (
          <SoilHealthTab data={data} isPro={isPro} hasNearbySoilProfile={hasNearbySoilProfile} />
        ),
      },
      {
        key: "Grass & Turf",
        label: "Grass & Turf",
        render: () => (
          <GrassTab data={data} isPro={isPro} hasNearbySoilProfile={hasNearbySoilProfile} />
        ),
      },
      {
        key: "Watering",
        label: "Watering",
        render: () => (
          <WateringTab data={data} isPro={isPro} hasNearbySoilProfile={hasNearbySoilProfile} />
        ),
      },
      {
        key: "Maintenance",
        label: "Maintenance",
        render: () => (
          <MaintenanceTab data={data} isPro={isPro} hasNearbySoilProfile={hasNearbySoilProfile} />
        ),
      },
      {
        key: "Seasonal Timing",
        label: "Seasonal Timing",
        render: () => (
          <SeasonalTab data={data} isPro={isPro} hasNearbySoilProfile={hasNearbySoilProfile} />
        ),
      },
      {
        key: "Nutrients",
        label: "Nutrients",
        render: () => (
          <NutrientsTab data={data} isPro={isPro} hasNearbySoilProfile={hasNearbySoilProfile} />
        ),
      },

      {
        key: "Fertilizer",
        label: "Fertilizer",
        locked: !isPro,
        render: () =>
          isPro && recommendations.fertilizer ? (
            <View>
              <FertilizerTab data={data}/>
            </View>
          ) : null,
      },
      {
        key: "Amendments",
        label: "Amendments",
        locked: !isPro,
        render: () =>
          isPro && recommendations.amendments ? (
            <View>
              <AmendmentsTab data={data} />
            </View>
          ) : null,
      },
    ];
  }, [data, isPro, hasNearbySoilProfile]);

  const activeTab =
    tabs.find((t) => t.key === active && !t.locked) ??
    tabs.find((t) => !t.locked) ??
    tabs[0];

  return (
    <View style={styles.wrapper}>
      {/* LEFT TAB COLUMN */}
      <View style={styles.tabColumn}>
        {tabs.map((tab) => {
          const isActive = activeTab.key === tab.key;
          const isLocked = Boolean(tab.locked);

          return (
            <Pressable
              key={tab.key}
              disabled={isLocked}
              onPress={() => !isLocked && setActive(tab.key)}
              style={[
                styles.tabButton,
                isActive && styles.activeTabButton,
                isLocked && styles.lockedTabButton,
              ]}
            >
              {isActive && !isLocked && (
                <View style={styles.activeIndicator} />
              )}

              <Text
                style={[
                  styles.tabText,
                  isLocked
                    ? styles.lockedTabText
                    : isActive
                    ? styles.activeTabText
                    : styles.inactiveTabText,
                ]}
              >
                {tab.label} {isLocked ? "🔒" : ""}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* RIGHT CONTENT */}
      <View style={styles.content}>{activeTab.render()}</View>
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
    width: 180,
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

  lockedTabButton: {
    opacity: 0.4,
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

  lockedTabText: {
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
