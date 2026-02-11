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
    id: "understanding-soil-compaction",
    title: "Understanding Soil Compaction and How to Prevent It",
    excerpt:
      "Learn how soil compaction affects lawn health and what you can do to prevent it.",
    href: "/learn/articles/understanding-soil-compaction",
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
