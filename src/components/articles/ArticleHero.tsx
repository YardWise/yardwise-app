import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { Text } from "../UI/Text";

export default function ArticleHero() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View
      style={[
        styles.wrapper,
        {
          marginTop: isMobile ? 40 : 80,
          marginBottom: isMobile ? 32 : 48,
        },
      ]}
    >
      <Text variant="h1">Articles</Text>
      <Text variant="body" style={styles.subtitle}>
        Clear explanations about soil, lawns, and the data behind YardWise.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    maxWidth: 720,
  },
  subtitle: {
    marginTop: 12,
  },
});
