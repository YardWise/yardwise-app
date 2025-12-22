import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "../UI/Text";

export default function NewsHero() {
  return (
    <View style={styles.wrapper}>
      <Text variant="h1">News</Text>
      <Text variant="body" style={styles.subtitle}>
        Product updates, platform announcements, and important YardWise news.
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
