import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";
import ArticleCard from "./ArticleCard";

/**
 * TODO:
 * Replace with real articles once backend / CMS is live
 */
const ARTICLES = [
  {
    id: "understanding-soil-ph",
    title: "Understanding Soil pH and Why It Matters",
    excerpt:
      "Learn how soil pH affects nutrient availability and the health of your lawn.",
    href: "/learn/articles/understanding-soil-ph",
  },
  {
    id: "watering-smart",
    title: "Watering Smart: How to Keep Your Lawn Healthy",
    excerpt:
      "Practical tips on watering schedules and soil moisture for a thriving lawn.",
    href: "/learn/articles/watering-smart",
  },
];

export default function ArticleGrid() {
  const { width } = useWindowDimensions();
  const columns = width < 640 ? 1 : width < 1024 ? 2 : 4;

  /* ---------------- Empty State ---------------- */
  if (!ARTICLES || ARTICLES.length === 0) {
    return (
      <View style={styles.emptyState}>
        <Text variant="h3" style={styles.emptyTitle}>
          Articles coming soon
        </Text>

        <Text variant="body" style={styles.emptyDescription}>
          We’re just getting started. Soon you’ll find practical lawn care
          guides, soil science explainers, and YardWise insights here.
        </Text>
      </View>
    );
  }

  /* ---------------- Grid ---------------- */
  return (
    <View style={styles.grid}>
      {ARTICLES.map((item) => (
        <View key={item.id} style={{ width: `${100 / columns}%` }}>
          <ArticleCard item={item} />
        </View>
      ))}
    </View>
  );
}

/* --------------------------------------------------- */

const styles = StyleSheet.create({
  grid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 24,
  },
  emptyState: {
    width: "100%",
    paddingVertical: 120,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  emptyTitle: {
    textAlign: "center",
    marginBottom: 12,
  },
  emptyDescription: {
    textAlign: "center",
    maxWidth: 520,
    color: theme.colors.muted,
  },
});
