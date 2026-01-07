import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { Text } from "../UI/Text";

export default function NewsHero() {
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
      <Text variant="h1">News</Text>
      <Text variant="body" style={styles.subtitle}>
        Product updates, platform announcements, and important YardWise news.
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
