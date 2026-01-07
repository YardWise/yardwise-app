import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import ArticleCard from "./ArticleCard";

const MOCK_ARTICLES = Array.from({ length: 12 }).map((_, i) => ({
  id: i,
  title: `Article Title ${i + 1}`,
  excerpt: "A short explanation about soil, lawns, or environmental data.",
}));

export default function ArticleGrid() {
  const { width } = useWindowDimensions();

  const columns =
    width < 640 ? 1 :
    width < 1024 ? 2 :
    4;

  return (
    <View style={styles.grid}>
      {MOCK_ARTICLES.map(article => (
        <View
          key={article.id}
          style={{ width: `${100 / columns}%` }}
        >
          <ArticleCard article={article} />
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
    gap: 24,
  },
});
