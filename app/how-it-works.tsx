import React from "react";
import { ScrollView } from "react-native";

import NavBar from "../src/components/Layout/Navbar";
import Screen from "../src/components/Layout/Screen";
import { theme } from "../src/theme";

const { spacing, colors, typography } = theme;

export default function AboutScreen() {
  return (
    <>
      <NavBar />
      <Screen>
        <ScrollView contentContainerStyle={styles.page}>
         

        </ScrollView>
      </Screen>
    </>
  );
}

const styles = {
  page: {
    paddingBottom: spacing.xl,
  },
  container: {
    maxWidth: 1100,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: spacing.lg,
  },
  section: {
    marginBottom: spacing.xl,
  },
  eyebrow: {
    fontSize: typography.caption,
    color: colors.muted,
    marginBottom: spacing.sm,
  },
  h1: {
    fontSize: typography.h1,
    fontWeight: "600",
    color: colors.text,
  },
  h2: {
    fontSize: typography.h3,
    fontWeight: "500",
    marginBottom: spacing.md,
    color: colors.text,
  },
  body: {
    fontSize: typography.body,
    lineHeight: 24,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  emphasis: {
    fontSize: typography.body,
    lineHeight: 24,
    color: colors.text,
    marginTop: spacing.md,
  },
  list: {
    marginVertical: spacing.sm,
  },
  listItem: {
    fontSize: typography.body,
    lineHeight: 24,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  twoCol: {
    gap: spacing.lg,
  },
};
