import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { theme } from "../../theme";
import { Text } from "./Text";

/* ─────────────────────────────────────────────────
   Data
───────────────────────────────────────────────── */

const STAGES = ["Soil Data", "Climate", "Turf Matching", "Water Profile"];

// Each message maps to the stage that should be highlighted
const MESSAGES: { text: string; stage: number }[] = [
  { text: "Analyzing soil structure beneath your address…", stage: 0 },
  { text: "Reviewing regional climate and drainage patterns…", stage: 1 },
  { text: "Matching turf performance data for your area…", stage: 2 },
  { text: "Calculating your personalized water profile…", stage: 3 },
  { text: "Almost ready — this takes about 30–60 seconds.", stage: 3 },
];

const INTERVAL_MS = 3500;
const FADE_OUT_MS = 350;
const FADE_IN_MS  = 450;

/* ─────────────────────────────────────────────────
   Component
───────────────────────────────────────────────── */

export default function RecommendationLoader() {
  const { height } = useWindowDimensions();
  const [msgIdx, setMsgIdx] = useState(0);
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const id = setInterval(() => {
      // Fade out → swap text → fade in
      Animated.timing(opacity, {
        toValue: 0,
        duration: FADE_OUT_MS,
        useNativeDriver: true,
      }).start(() => {
        setMsgIdx((prev) => (prev + 1) % MESSAGES.length);
        Animated.timing(opacity, {
          toValue: 1,
          duration: FADE_IN_MS,
          useNativeDriver: true,
        }).start();
      });
    }, INTERVAL_MS);

    return () => clearInterval(id);
  }, []);

  const { text, stage } = MESSAGES[msgIdx];

  return (
    <View style={[styles.container, { minHeight: height }]}>
      <ActivityIndicator size="large" color={theme.colors.moss} />

      {/* Rotating message — fixed height prevents layout jump on text swap */}
      <Animated.View style={[styles.messageWrap, { opacity }]}>
        <Text style={styles.message}>{text}</Text>
      </Animated.View>

      {/* Stage pill track */}
      <View style={styles.stages}>
        {STAGES.map((label, i) => {
          const isDone = i < stage;
          const isActive = i === stage;
          return (
            <View
              key={label}
              style={[
                styles.pill,
                isDone && styles.pillDone,
                isActive && styles.pillActive,
              ]}
            >
              <Text
                style={[
                  styles.pillText,
                  isDone && styles.pillTextDone,
                  isActive && styles.pillTextActive,
                ]}
              >
                {isDone ? "✓  " : ""}{label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

/* ─────────────────────────────────────────────────
   Styles
───────────────────────────────────────────────── */

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    transform: [{ translateY: -32 }],
  },

  // Fixed height so the layout doesn't shift when shorter/longer messages swap in
  messageWrap: {
    marginTop: 24,
    minHeight: 56,
    maxWidth: 340,
    alignItems: "center",
    justifyContent: "center",
  },

  message: {
    textAlign: "center",
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.textSecondary,
  },

  stages: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginTop: 36,
    maxWidth: 400,
  },

  pill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: "transparent",
  },

  pillDone: {
    borderColor: theme.colors.deepForest + "55",
    backgroundColor: theme.colors.deepForest + "12",
  },

  pillActive: {
    borderColor: theme.colors.deepForest,
    backgroundColor: theme.colors.deepForest,
  },

  pillText: {
    fontSize: 12,
    fontWeight: "500",
    color: theme.colors.textSecondary,
  },

  pillTextDone: {
    color: theme.colors.deepForest,
    fontWeight: "600",
  },

  pillTextActive: {
    color: "#fff",
    fontWeight: "600",
  },
});
