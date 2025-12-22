import React from "react";
import { StyleSheet, View } from "react-native";
import ArticleGrid from "./ArticleGrid";
import ArticleHero from "./ArticleHero";
import ArticlePagination from "./ArticlePagination";
import ArticleToolbar from "./ArticleToolbar";

export default function ArticlesLayout() {
  return (
    <View style={styles.container}>
      <View style={styles.innerWrapper}>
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
    width: 1100,
    alignItems: "flex-start",
  },
});
