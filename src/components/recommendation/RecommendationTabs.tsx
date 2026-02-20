import React, { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

import BehaviorTab from "./tabs/BehaviorTab";
import GrowthTab from "./tabs/GrowthTab";
import NutrientsTab from "./tabs/NutrientsTab";
import OverviewTab from "./tabs/OverviewTab";
import SoilHealthTab from "./tabs/SoilHealthTab";
import WateringTab from "./tabs/WateringTab";

export default function RecommendationTabs({ data }) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const [active, setActive] = useState("Overview");

  const tabs = useMemo(
    () => [
      {
        key: "Overview",
        label: "Overview",
        render: () => <OverviewTab data={data} />,
      },
      {
        key: "Soil",
        label: "Soil",
        render: () => <SoilHealthTab data={data} />,
      },
      {
        key: "Behavior",
        label: "Behavior",
        render: () => <BehaviorTab data={data} />,
      },
      {
        key: "Watering",
        label: "Watering",
        render: () => <WateringTab data={data} />,
      },
      {
        key: "Nutrients",
        label: "Nutrients",
        render: () => <NutrientsTab data={data} />,
      },
      {
        key: "Growth",
        label: "Growth",
        render: () => <GrowthTab data={data} />,
      },
    ],
    [data],
  );

  const activeTab = tabs.find((t) => t.key === active) ?? tabs[0];

  return (
    <View style={styles.wrapper}>
      {/* MOBILE TAB BAR */}
      {isMobile && (
        <View style={styles.mobileTabsWrapper}>
          <View style={styles.swipeHintRow}>
            <Text style={styles.swipeHintText}>‹ Swipe tabs ›</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.mobileTabRow}
          >
            {tabs.map((tab) => {
              const isActive = tab.key === activeTab.key;

              return (
                <Pressable
                  key={tab.key}
                  onPress={() => setActive(tab.key)}
                  style={[
                    styles.mobileTab,
                    isActive && styles.mobileTabActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.mobileTabText,
                      isActive && styles.mobileTabTextActive,
                    ]}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      )}

      <View style={[styles.body, isMobile && styles.bodyMobile]}>
        {/* DESKTOP LEFT NAV */}
        {!isMobile && (
          <View style={styles.tabColumn}>
            {tabs.map((tab) => {
              const isActive = activeTab.key === tab.key;

              return (
                <Pressable
                  key={tab.key}
                  onPress={() => setActive(tab.key)}
                  style={[styles.tabButton, isActive && styles.activeTabButton]}
                >
                  {isActive && <View style={styles.activeIndicator} />}

                  <Text
                    style={[
                      styles.tabText,
                      isActive ? styles.activeTabText : styles.inactiveTabText,
                    ]}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}

        {/* CONTENT */}
        <View style={[styles.content, isMobile && styles.contentMobile]}>
          {activeTab.render()}
        </View>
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
  },

  body: {
    flexDirection: "row",
    backgroundColor: theme.colors.bg,
    paddingHorizontal: 24,
  },

  bodyMobile: {
    flexDirection: "column",
    paddingHorizontal: 16,
  },

  /* Desktop nav */
  tabColumn: {
    width: 180,
    paddingTop: theme.spacing.lg,
    paddingRight: theme.spacing.lg,
  },

  tabButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: theme.spacing.sm,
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
    borderRadius: 2,
    marginRight: theme.spacing.sm,
  },

  activeTabButton: {},

  /* Mobile tabs */
  mobileTabsWrapper: {
    position: "relative",
  },

  mobileTabRow: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 8,
  },

  mobileTab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: theme.colors.canvasIvory,
  },

  mobileTabActive: {
    backgroundColor: theme.colors.deepForest,
  },

  mobileTabText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },

  mobileTabTextActive: {
    color: "#fff",
    fontWeight: "600",
  },

  swipeHintText: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    opacity: 0.75,
    letterSpacing: 0.3,
  },

  swipeHintRow: {
    alignItems: "center",
    marginBottom: 6,
  },

  /* Content */
  content: {
    flex: 1,
    paddingTop: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    minHeight: 480,
  },

  contentMobile: {
    paddingTop: theme.spacing.sm,
    paddingHorizontal: 8,
  },
});
