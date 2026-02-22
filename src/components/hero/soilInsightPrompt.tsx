import { router } from "expo-router";
import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Button } from "../UI/Button";
import { Text } from "../UI/Text";

export default function SoilInsightPrompt() {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  return (
    <View style={styles.shadowTopWrapper}>
      <View style={styles.shadowBottomWrapper}>
        <View style={[styles.outer, isMobile && styles.outerMobile]}>
          <View style={[styles.inner, isMobile && styles.innerMobile]}>
            {/* LEFT — TEXT */}
            <View style={styles.textCol}>
              <Text variant="h2" style={styles.title}>
                Curious what your soil looks like?
              </Text>

              <Text muted style={styles.subtitle}>
                YardWise uses real soil data beneath your home to reveal what
                your lawn actually needs.
              </Text>
            </View>

            {/* RIGHT — ACTION */}
            <View
              style={[styles.actionCol, isMobile && styles.actionColMobile]}
            >
              <Button
                title="See My Soil Profile"
                onPress={() => router.push("/recommend")}
                fullWidth={isMobile}
              />

              <Text muted style={styles.micro}>
                Takes less than 60 seconds
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

/* ───────────────────────────────────────────────
   Styles
─────────────────────────────────────────────── */

const styles = StyleSheet.create({
  /* Top shadow */
  shadowTopWrapper: {
    width: "100%",
    backgroundColor: "transparent",
    shadowColor: theme.colors.deepForest,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    zIndex: 2,
  },

  /* Bottom shadow */
  shadowBottomWrapper: {
    width: "100%",
    backgroundColor: "transparent",
    shadowColor: theme.colors.deepForest,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
    zIndex: 1,
  },

  /* Content band */
  outer: {
    width: "100%",
    backgroundColor: theme.colors.soilDark + "10",
    paddingVertical: 70,
    paddingHorizontal: theme.spacing.xl,
  },

  outerMobile: {
    paddingVertical: 48,
    paddingHorizontal: theme.spacing.lg,
  },

  inner: {
    maxWidth: 1100,
    width: "100%",
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 60,
  },

  innerMobile: {
    flexDirection: "column",
    alignItems: "center",
    gap: 24,
  },

  textCol: {
    flex: 1,
    maxWidth: 520,
  },

  title: {
    marginBottom: 10,
    color: theme.colors.deepForest,
  },

  subtitle: {
    lineHeight: 22,
  },

  actionCol: {
    alignItems: "center",
  },

  actionColMobile: {
    alignItems: "center",
  },

  micro: {
    marginTop: 10,
    fontSize: 15,
    // opacity: 0.7,
    textAlign: "center",
    color: theme.colors.textSecondary,
  },
});
