import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import NewsCard from "./NewsCard";

const MOCK_NEWS = Array.from({ length: 12 }).map((_, i) => ({
  id: i,
  title: `YardWise Update ${i + 1}`,
  excerpt: "An update about new features, improvements, or platform changes.",
}));

export default function NewsGrid() {
  const { width } = useWindowDimensions();

  const columns =
    width < 640 ? 1 :
    width < 1024 ? 2 :
    4;

  return (
    <View style={styles.grid}>
      {MOCK_NEWS.map(item => (
        <View
          key={item.id}
          style={{ width: `${100 / columns}%` }}
        >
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
    gap: 24,
  },
});
