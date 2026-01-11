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

import AmendmentsTab from "./tabs/AmendmentsTab";
import FertilizerTab from "./tabs/FertilizerTab";
import GrassTab from "./tabs/GrassTab";
import MaintenanceTab from "./tabs/MaintenanceTab";
import NutrientsTab from "./tabs/NutrientsTab";
import OverviewTab from "./tabs/OverviewTab";
import SeasonalTab from "./tabs/SeasonalTab";
import SoilHealthTab from "./tabs/SoilHealthTab";
import WateringTab from "./tabs/WateringTab";

export default function RecommendationTabs({ data }) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const [active, setActive] = useState("Overview");

  const isPro = data?.metadata?.inference?.tier === "pro";
  const hasNearbySoilProfile = Boolean(
    data?.pedonAvailability?.available?.available
  );

  const recommendations = data?.recommendations ?? {};

  const tabs = useMemo(
    () => [
      {
        key: "Overview",
        label: "Overview",
        render: () => (
          <OverviewTab
            data={data}
            isPro={isPro}
            hasNearbySoilProfile={hasNearbySoilProfile}
          />
        ),
      },
      {
        key: "Soil",
        label: "Soil",
        render: () => (
          <SoilHealthTab
            data={data}
            isPro={isPro}
            hasNearbySoilProfile={hasNearbySoilProfile}
          />
        ),
      },
      {
        key: "Grass & Turf",
        label: "Grass & Turf",
        render: () => (
          <GrassTab
            data={data}
            isPro={isPro}
            hasNearbySoilProfile={hasNearbySoilProfile}
          />
        ),
      },
      {
        key: "Watering",
        label: "Watering",
        render: () => (
          <WateringTab
            data={data}
            isPro={isPro}
            hasNearbySoilProfile={hasNearbySoilProfile}
          />
        ),
      },
      {
        key: "Maintenance",
        label: "Maintenance",
        render: () => (
          <MaintenanceTab
            data={data}
            isPro={isPro}
            hasNearbySoilProfile={hasNearbySoilProfile}
          />
        ),
      },
      {
        key: "Seasonal Timing",
        label: "Seasonal Timing",
        render: () => (
          <SeasonalTab
            data={data}
            isPro={isPro}
            hasNearbySoilProfile={hasNearbySoilProfile}
          />
        ),
      },
      {
        key: "Nutrients",
        label: "Nutrients",
        render: () => (
          <NutrientsTab
            data={data}
            isPro={isPro}
            hasNearbySoilProfile={hasNearbySoilProfile}
          />
        ),
      },
      {
        key: "Fertilizer",
        label: "Fertilizer",
        locked: !isPro,
        render: () =>
          isPro && recommendations.fertilizer ? (
            <FertilizerTab data={data} />
          ) : null,
      },
      {
        key: "Amendments",
        label: "Amendments",
        locked: !isPro,
        render: () =>
          isPro && recommendations.amendments ? (
            <AmendmentsTab data={data} />
          ) : null,
      },
    ],
    [data, isPro, hasNearbySoilProfile]
  );

  const activeTab =
    tabs.find((t) => t.key === active && !t.locked) ??
    tabs.find((t) => !t.locked)!;

  return (
    <View style={styles.wrapper}>
      {/* MOBILE TAB BAR */}
      {isMobile && (
        <View style={styles.mobileTabsWrapper}>
          {/* Swipe affordance */}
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
              const isLocked = Boolean(tab.locked);

              return (
                <Pressable
                  key={tab.key}
                  disabled={isLocked}
                  onPress={() => !isLocked && setActive(tab.key)}
                  style={[
                    styles.mobileTab,
                    isActive && styles.mobileTabActive,
                    isLocked && { opacity: 0.4 },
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
        )}

        {/* CONTENT */}
        <View
          style={[
            styles.content,
            isMobile && styles.contentMobile,
          ]}
        >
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
    borderRadius: 2,
    marginRight: theme.spacing.sm,
  },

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

  swipeHint: {
    position: "absolute",
    right: 8,
    top: 0,
    bottom: 0,
    justifyContent: "center",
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
