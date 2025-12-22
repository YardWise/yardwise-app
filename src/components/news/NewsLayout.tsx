import React from "react";
import { StyleSheet, View } from "react-native";
import NewsGrid from "./NewsGrid";
import NewsHero from "./NewsHero";
import NewsPagination from "./NewsPagination";
import NewsToolbar from "./NewsToolbar";

export default function NewsLayout() {
  return (
    <View style={styles.container}>
      <View style={styles.innerWrapper}>
        <NewsHero />
        <NewsToolbar />
        <NewsGrid />
        <NewsPagination />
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
