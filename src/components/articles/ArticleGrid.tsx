import React from "react";
import { StyleSheet, View } from "react-native";
import ArticleCard from "./ArticleCard";

const MOCK_ARTICLES = Array.from({ length: 12 }).map((_, i) => ({
  id: i,
  title: `Article Title ${i + 1}`,
  excerpt:
    "A short explanation about soil, lawns, or environmental data.",
}));

export default function ArticleGrid() {
  return (
    <View style={styles.grid}>
      {MOCK_ARTICLES.map(article => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 24,
  },
});
