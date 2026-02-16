import React, { useEffect, useState } from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { fetchArticles } from "../../services/api";
import { theme } from "../../theme";
import { Text } from "../UI/Text";
import ArticleCard from "./ArticleCard";

export default function ArticleGrid() {
  const { width } = useWindowDimensions();
  const columns = width < 640 ? 1 : width < 1024 ? 2 : 4;

  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticles()
      .then((data) => {
        setArticles(data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load articles:", err);
        setLoading(false);
      });
  }, []);

  /* ---------------- Loading State ---------------- */
  if (loading) {
    return (
      <View style={styles.emptyState}>
        <Text variant="body" style={styles.emptyDescription}>
          Loading articles...
        </Text>
      </View>
    );
  }

  /* ---------------- Empty State ---------------- */
  if (!articles || articles.length === 0) {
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
      {articles.map((item) => (
        <View key={item._id} style={{ width: `${100 / columns}%` }}>
          <ArticleCard
            item={{
              id: item.slug,
              title: item.title,
              excerpt: item.excerpt,
              href: `/learn/articles/${item.slug}`,
              coverImage: item.coverImage,
              date: new Date(item.publishedAt).toLocaleDateString(),
            }}
          />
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
