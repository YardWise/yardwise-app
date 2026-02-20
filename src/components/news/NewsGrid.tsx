import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";
import NewsCard from "./NewsCard";

const GAP = 24;

const NEWS = [
  {
    id: "engine-3-0",
    title: "Recommendation Engine 3.0 Is Live",
    excerpt:
      "A faster, smarter, and more stable recommendation system — rebuilt from the ground up with contextual intelligence.",
    href: "/learn/news/engine-3-0",
    date: "February 20, 2026",
  },
  {
    id: "yardwise-1-5",
    title: "YardWise 1.5 Is Live",
    excerpt:
      "Improved recommendations and the first iteration of YardWise's product matching engine are now live.",
    href: "/learn/news/yardwise-1-5-release",
    date: "January 25, 2026",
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
  const columns = width < 640 ? 1 : width < 1024 ? 2 : 3;
  const itemWidth = `calc((100% - ${GAP * (columns - 1)}px) / ${columns})`;

  if (!NEWS || NEWS.length === 0) {
    return (
      <View style={styles.emptyState}>
        <Text variant="h3" style={styles.emptyTitle}>
          Updates coming soon
        </Text>
        <Text variant="body" style={styles.emptyDescription}>
          We'll post product updates, improvements, and platform announcements
          here as YardWise evolves.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.grid}>
      {NEWS.map((item) => (
        <View key={item.id} style={{ width: itemWidth as any }}>
          <NewsCard item={item} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: GAP,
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
