import React, { useMemo, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { colors } from "../../theme/colors";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

// Pro-exclusive tabs
import ProAmendmentsTab from "./pro/ProAmendmentsTab";
import ProDiagnosisTab from "./pro/ProDiagnosisTab";
import ProFertilizerTab from "./pro/ProFertilizerTab";
import ProGrassTab from "./pro/ProGrassTab";
import ProMaintenanceTab from "./pro/ProMaintenanceTab";
import ProNutrientsTab from "./pro/ProNutrientsTab";
import ProOverviewTab from "./pro/ProOverviewTab";
import ProPlantsTab from "./pro/ProPlantsTab";
import ProSeasonalTab from "./pro/ProSeasonalTab";
import ProSoilTab from "./pro/ProSoilTab";
import ProWateringTab from "./pro/ProWateringTab";

function TabPill({
  label,
  isActive,
  onPress,
  desktop = false,
}: {
  label: string;
  isActive: boolean;
  onPress: () => void;
  desktop?: boolean;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const [hovered, setHovered] = useState(false);

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.93,
      useNativeDriver: true,
      speed: 60,
      bounciness: 0,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 24,
      bounciness: 5,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      accessibilityRole="tab"
      accessibilityState={{ selected: isActive }}
    >
      <Animated.View
        style={[
          desktop ? styles.desktopTab : styles.mobileTab,
          isActive && (desktop ? styles.desktopTabActive : styles.mobileTabActive),
          desktop && hovered && !isActive && styles.desktopTabHovered,
          { transform: [{ scale }] },
        ]}
      >
        <Text
          style={[
            desktop ? styles.desktopTabText : styles.mobileTabText,
            isActive && (desktop ? styles.desktopTabTextActive : styles.mobileTabTextActive),
            desktop && hovered && !isActive && styles.desktopTabTextHovered,
          ]}
        >
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

export default function ProReportTabs({ data }) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;
  const [active, setActive] = useState("Overview");

  const tabs = useMemo(
    () => [
      {
        key: "Overview",
        label: "Overview",
        render: () => <ProOverviewTab data={data} />,
      },
      {
        key: "Diagnosis",
        label: "Diagnosis",
        render: () => <ProDiagnosisTab data={data} />,
      },
      {
        key: "Soil",
        label: "Soil",
        render: () => <ProSoilTab data={data} />,
      },
      {
        key: "Grass & Turf",
        label: "Grass & Turf",
        render: () => <ProGrassTab data={data} />,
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
        render: () => <ProFertilizerTab data={data} />,
      },
      {
        key: "Amendments",
        label: "Amendments",
        render: () => <ProAmendmentsTab data={data} />,
      },
      {
        key: "Seasonal",
        label: "Seasonal",
        render: () => <ProSeasonalTab data={data} />,
      },
      {
        key: "Maintenance",
        label: "Maintenance",
        render: () => <ProMaintenanceTab data={data} />,
      },
      {
        key: "Plants",
        label: "Plants",
        render: () => <ProPlantsTab data={data} />,
      },
    ],
    [data],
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
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.mobileTabRow}
        >
          {tabs.map((tab) => (
            <TabPill
              key={tab.key}
              label={tab.label}
              isActive={tab.key === activeTab.key}
              onPress={() => setActive(tab.key)}
            />
          ))}
        </ScrollView>
      )}

      <View style={[styles.body, isMobile && styles.bodyMobile]}>
        {/* DESKTOP LEFT NAV */}
        {!isMobile && (
          <View style={styles.tabColumn}>
            {tabs.map((tab) => (
              <TabPill
                key={tab.key}
                label={tab.label}
                isActive={tab.key === activeTab.key}
                onPress={() => setActive(tab.key)}
                desktop
              />
            ))}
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

  /* Desktop nav */
  tabColumn: {
    width: 170,
    paddingTop: theme.spacing.lg,
    paddingRight: theme.spacing.lg,
    gap: 10,
  },

  desktopTab: {
    width: "100%",
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: theme.colors.canvasIvory,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    minHeight: 44,
    justifyContent: "center",
  },

  desktopTabActive: {
    backgroundColor: theme.colors.deepForest,
    borderColor: theme.colors.deepForest,
  },

  desktopTabHovered: {
    backgroundColor: theme.colors.deepForest + "0D",
    borderColor: theme.colors.deepForest,
  },

  desktopTabText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: "500",
  },

  desktopTabTextActive: {
    color: "#fff",
    fontWeight: "600",
  },

  desktopTabTextHovered: {
    color: theme.colors.deepForest,
    fontWeight: "600",
  },

  /* Mobile tabs */
  mobileTabRow: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 14,
    gap: 8,
  },

  mobileTab: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: theme.colors.canvasIvory,
    borderWidth: 1,
    borderColor: theme.colors.border,
    minHeight: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  mobileTabActive: {
    backgroundColor: colors.deepForest,
    borderColor: colors.deepForest,
  },

  mobileTabText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    lineHeight: 18,
  },

  mobileTabTextActive: {
    color: "#fff",
    fontWeight: "600",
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
