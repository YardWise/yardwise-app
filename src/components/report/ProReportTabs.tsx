import React, { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { colors } from "../../theme/colors";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

// Reuse v2-compatible tabs from the recommendation flow
import AmendmentsTab from "../recommendation/tabs/AmendmentsTab";
import FertilizerTab from "../recommendation/tabs/FertilizerTab";
import GrassTab from "../recommendation/tabs/GrassTab";
import MaintenanceTab from "../recommendation/tabs/MaintenanceTab";
import SeasonalTab from "../recommendation/tabs/SeasonalTab";

// Pro-exclusive tabs
import ProNutrientsTab from "./pro/ProNutrientsTab";
import ProOverviewTab from "./pro/ProOverviewTab";
import ProPlantsTab from "./pro/ProPlantsTab";
import ProSoilTab from "./pro/ProSoilTab";
import ProWateringTab from "./pro/ProWateringTab";

export default function ProReportTabs({ data }) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;
  const [active, setActive] = useState("Overview");

  const hasNearbySoilProfile = Boolean(
    data?.pedonAvailability?.available?.available,
  );

  const tabs = useMemo(
    () => [
      {
        key: "Overview",
        label: "Overview",
        render: () => <ProOverviewTab data={data} />,
      },
      {
        key: "Soil",
        label: "Soil",
        render: () => <ProSoilTab data={data} />,
      },
      {
        key: "Grass & Turf",
        label: "Grass & Turf",
        render: () => (
          <GrassTab
            data={data}
            isPro
            hasNearbySoilProfile={hasNearbySoilProfile}
          />
        ),
      },
      {
        key: "Watering",
        label: "Watering",
        render: () => <ProWateringTab data={data} />,
      },
      {
        key: "Nutrients",
        label: "Nutrients",
        render: () => <ProNutrientsTab data={data} />,
      },
      {
        key: "Fertilizer",
        label: "Fertilizer",
        render: () => <FertilizerTab data={data} isPro />,
      },
      {
        key: "Amendments",
        label: "Amendments",
        render: () => <AmendmentsTab data={data} isPro />,
      },
      {
        key: "Seasonal",
        label: "Seasonal",
        render: () => <SeasonalTab data={data} isPro />,
      },
      {
        key: "Maintenance",
        label: "Maintenance",
        render: () => <MaintenanceTab data={data} isPro />,
      },
      {
        key: "Plants",
        label: "Plants",
        render: () => <ProPlantsTab data={data} />,
      },
    ],
    [data, hasNearbySoilProfile],
  );

  const activeTab = tabs.find((t) => t.key === active) ?? tabs[0];

  return (
    <View style={styles.wrapper}>
      {/* PRO HEADER STRIP */}
      <View style={styles.proStrip}>
        <View style={styles.proBadge}>
          <Text style={styles.proBadgeText}>PRO REPORT</Text>
        </View>
        <Text style={styles.proSubText}>All sections unlocked</Text>
      </View>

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

  proStrip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 24,
    marginBottom: 16,
  },

  proBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: colors.deepForest,
  },

  proBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 1,
  },

  proSubText: {
    fontSize: 13,
    color: colors.textSecondary,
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

  activeTabButton: {},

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
    backgroundColor: colors.deepForest,
    borderRadius: 2,
    marginRight: theme.spacing.sm,
  },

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
    backgroundColor: colors.deepForest,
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
