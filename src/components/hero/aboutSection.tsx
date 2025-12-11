import React from "react";
import { View, useWindowDimensions } from "react-native";
import { Text } from "../UI/Text";
import { theme } from "../../theme";

export default function AboutSection() {
  const { width } = useWindowDimensions();
  const isMobile = width < 860;

  return (
    <View
      style={{
        paddingHorizontal: theme.spacing.xl,
        paddingVertical: theme.spacing.xxl,
      }}
    >
      <View
        style={{
          maxWidth: 1100,
          alignSelf: "center",
          flexDirection: isMobile ? "column" : "row",
          alignItems: isMobile ? "flex-start" : "center",
          justifyContent: "space-between",
          gap: isMobile ? theme.spacing.xl : theme.spacing.xxl,
        }}
      >
        {/* LEFT – REPORT MOCKUP CARD */}
        <View
          style={{
            flex: isMobile ? 0 : 1,
            width: isMobile ? "100%" : 360,
          }}
        >
          {/* Outer card */}
          <View
            style={{
              borderRadius: 20,
              backgroundColor: "#FFFFFF",
              shadowColor: "#000",
              shadowOpacity: 0.06,
              shadowRadius: 20,
              shadowOffset: { width: 0, height: 8 },
              elevation: 4,
              overflow: "hidden",
            }}
          >
            {/* Header area – fake map/visual */}
            <View
              style={{
                height: 140,
                backgroundColor: theme.colors.sageGreen,
              }}
            />

            {/* Content area – “PDF” lines */}
            <View
              style={{
                paddingHorizontal: theme.spacing.lg,
                paddingVertical: theme.spacing.lg,
                gap: theme.spacing.sm,
              }}
            >
              <Text
                variant="h3"
                style={{
                  marginBottom: theme.spacing.xs,
                  color: theme.colors.textPrimary,
                }}
              >
                YardWise Soil Report
              </Text>

              <View style={{ height: 4, width: "70%", backgroundColor: theme.colors.neutralGrey, opacity: 0.25, borderRadius: 999 }} />
              <View style={{ height: 4, width: "60%", backgroundColor: theme.colors.neutralGrey, opacity: 0.18, borderRadius: 999 }} />
              <View style={{ height: 4, width: "50%", backgroundColor: theme.colors.neutralGrey, opacity: 0.12, borderRadius: 999 }} />

              <View style={{ marginTop: theme.spacing.md }}>
                <Text variant="caption" muted>
                  Preview of the personalized lawn report homeowners receive
                  after entering their address.
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* RIGHT – TEXT CONTENT */}
        <View
          style={{
            flex: 1,
            paddingLeft: isMobile ? 0 : theme.spacing.xl,
          }}
        >
          <Text
            variant="caption"
            muted
            style={{
              letterSpacing: 1,
              marginBottom: theme.spacing.sm,
              fontSize: 12,
            }}
          >
            01 — ABOUT YARDWISE
          </Text>

          <Text
            variant="h2"
            style={{
              marginBottom: theme.spacing.md,
              color: theme.colors.textPrimary,
            }}
          >
            Smarter Lawn Decisions Start With Your Soil.
          </Text>

          <Text variant="body" muted style={{ marginBottom: theme.spacing.sm }}>
            YardWise helps homeowners understand their soil profile the way a
            soil scientist would — turning underground data into clear,
            step-by-step lawn care guidance.
          </Text>

          <Text variant="body" muted style={{ marginBottom: theme.spacing.lg }}>
            Instead of guessing which grass, fertilizer, or watering schedule
            might work, YardWise starts with the soil beneath your home and
            builds a plan around it.
          </Text>

          <Text
            variant="body"
            style={{
              color: theme.colors.deepForest,
            }}
          >
            Your soil is unique. Your lawn care plan should be too.
          </Text>
        </View>
      </View>
    </View>
  );
}
