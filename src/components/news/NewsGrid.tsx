import React from "react";
import { StyleSheet, View } from "react-native";
import NewsCard from "./NewsCard";

const MOCK_NEWS = Array.from({ length: 12 }).map((_, i) => ({
  id: i,
  title: `YardWise Update ${i + 1}`,
  excerpt:
    "An update about new features, improvements, or platform changes.",
}));

export default function NewsGrid() {
  return (
    <View style={styles.grid}>
      {MOCK_NEWS.map(item => (
        <NewsCard key={item.id} item={item} />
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
