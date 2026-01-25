import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";
import NewsCard from "./NewsCard";

/**
 * TODO:
 * Replace with real updates once release notes / announcements are live
 */
const NEWS = [
  {
    id: "yardwise-1-5",
    title: "YardWise 1.5 Is Live",
    excerpt:
      "Improved recommendations and the first iteration of YardWise’s product matching engine are now live.",
    href: "/learn/news/yardwise-1-5-release",
  },
  {
    id: "yardwise-launch",
    title: "YardWise Is Live",
    excerpt:
      "Personalized lawn insights, based on real soil data, are now available nationwide.",
    href: "/learn/news/yardwise-launch",
  },
];

export default function NewsGrid() {
  const { width } = useWindowDimensions();

  const columns = width < 640 ? 1 : width < 1024 ? 2 : 4;

  /* ---------------- Empty State ---------------- */

  if (!NEWS || NEWS.length === 0) {
    return (
      <View style={styles.emptyState}>
        <Text variant="h3" style={styles.emptyTitle}>
          Updates coming soon
        </Text>

        <Text variant="body" style={styles.emptyDescription}>
          We’ll post product updates, improvements, and platform announcements
          here as YardWise evolves.
        </Text>
      </View>
    );
  }

  /* ---------------- Grid ---------------- */

  return (
    <View style={styles.grid}>
      {NEWS.map((item) => (
        <View key={item.id} style={{ width: `${100 / columns}%` }}>
          <NewsCard item={item} />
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
