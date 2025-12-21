import React from "react";
import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function FAQHero() {
  return (
    <View style={styles.section}>
      {/* CONTAINER */}
      <View style={styles.container}>
        {/* CONTENT */}
        <View style={styles.content}>
          <Text variant="h2" style={styles.title}>
            Frequently Asked Questions
          </Text>

          <Text style={styles.description}>
            Clear answers to common questions about how YardWise works, the data
            we use, and what you can expect from your soil report.
          </Text>

          <Text style={styles.description}>
            If you’re looking for transparency, accuracy, and honest guidance,
            you’re in the right place.
          </Text>
        </View>

        {/* MINIMAL SEPARATOR */}
        <View style={styles.separatorWrapper}>
          <View style={styles.separator} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingTop: 120,
    paddingBottom: 60,
    backgroundColor: theme.colors.bg,
    width: "100%",
  },

  container: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: theme.spacing.xl,
  },

  content: {
    maxWidth: 560,
  },

  title: {
    marginBottom: theme.spacing.lg,
  },

  description: {
    lineHeight: 24,
    marginBottom: theme.spacing.sm,
    color: theme.colors.textSecondary,
  },

  separatorWrapper: {
    width: "100%",
    alignItems: "center",
    marginTop: 80,
  },

  separator: {
    width: 80,
    height: 2,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
  },
});
