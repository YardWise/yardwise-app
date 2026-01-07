import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import ArticleGrid from "./ArticleGrid";
import ArticleHero from "./ArticleHero";
import ArticlePagination from "./ArticlePagination";
import ArticleToolbar from "./ArticleToolbar";

export default function ArticlesLayout() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.innerWrapper,
          {
            maxWidth: 1100,
            paddingHorizontal: isMobile ? 16 : 0,
          },
        ]}
      >
        <ArticleHero />
        <ArticleToolbar />
        <ArticleGrid />
        <ArticlePagination />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
  },
  innerWrapper: {
    width: "100%",
    alignItems: "flex-start",
  },
});
