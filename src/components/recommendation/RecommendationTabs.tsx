import React, { useRef, useMemo, useState } from "react";
import {
  Animated,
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

  desktopTabText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: "500",
  },

  desktopTabTextActive: {
    color: "#fff",
    fontWeight: "600",
  },

  desktopTabHovered: {
    backgroundColor: theme.colors.deepForest + "0D",
    borderColor: theme.colors.deepForest,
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
    backgroundColor: theme.colors.deepForest,
    borderColor: theme.colors.deepForest,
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
