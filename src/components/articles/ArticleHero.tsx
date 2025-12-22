import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "../UI/Text"; // ← your existing Text component

export default function ArticleHero() {
  return (
    <View style={styles.wrapper}>
      <Text variant="h1">Articles</Text>
      <Text variant="body" style={styles.subtitle}>
        Clear explanations about soil, lawns, and the data behind YardWise.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 80,
    marginBottom: 48,
    maxWidth: 720,
  },
  subtitle: {
    marginTop: 12,
  },
});
