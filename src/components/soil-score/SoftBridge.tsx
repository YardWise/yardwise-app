import { router } from "expo-router";
import { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, View, useWindowDimensions } from "react-native";
import { trackEvent } from "../../services/analytics";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function SoftBridge({ revealed }: { revealed: boolean }) {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (revealed) {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        delay: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [revealed]);

  if (!revealed) return null;

  return (
    <Animated.View style={[styles.section, isMobile && styles.sectionMobile, { opacity }]}>
      <View style={styles.inner}>
        <Text style={styles.label}>If your score reveals stress patterns</Text>

        <Text variant="h2" style={styles.heading}>
          Knowing your score is the first step.
        </Text>

        <Text style={styles.body}>
          For soil profiles that show compaction, drainage stress, or low
          organic matter, YardWise offers a Fix-It report — a $9 step-by-step
          plan built around your specific conditions, grass type, and seasonal
          window.
        </Text>

        <Text style={styles.body}>
          It reads like a prescription, not a blog post.
        </Text>

        <Pressable
          onPress={() => {
            trackEvent("soil_score_upgrade_clicked", {
              from: "soil_score_bridge",
              price: 9,
              currency: "USD",
            });
            router.push("/buy/pro-credit");
          }}
          style={({ pressed, hovered }: any) => [
            styles.cta,
            hovered && styles.ctaHovered,
            pressed && { opacity: 0.9 },
          ]}
        >
          {({ hovered }: any) => (
            <Text style={[styles.ctaText, hovered && styles.ctaTextHovered]}>
              Unlock Fix-It Plan — $9
            </Text>
          )}
        </Pressable>

        <Text style={styles.footnote}>
          Only shown to users whose soil score indicates a correctable pattern.
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    paddingVertical: 80,
    paddingHorizontal: theme.spacing.xl,
    backgroundColor: "rgba(36,69,46,0.03)",
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  sectionMobile: {
    paddingVertical: 56,
    paddingHorizontal: theme.spacing.lg,
  },
  inner: {
    maxWidth: 640,
    width: "100%",
    alignSelf: "center",
    alignItems: "center",
  },
  label: {
    fontSize: 10,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: theme.colors.deepForest,
    opacity: 0.6,
    marginBottom: 20,
    fontWeight: "600",
  },
  heading: {
    color: theme.colors.textPrimary,
    textAlign: "center",
    marginBottom: 20,
  },
  body: {
    fontSize: 16,
    color: theme.colors.muted,
    textAlign: "center",
    lineHeight: 26,
    marginBottom: 12,
    maxWidth: 560,
  },
  cta: {
    marginTop: 28,
    height: 52,
    paddingHorizontal: 32,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: theme.colors.deepForest,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaHovered: {
    backgroundColor: theme.colors.deepForest,
  },
  ctaText: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.colors.deepForest,
  },
  ctaTextHovered: {
    color: "#fff",
  },
  footnote: {
    marginTop: 14,
    fontSize: 11,
    color: theme.colors.muted,
    textAlign: "center",
  },
});
