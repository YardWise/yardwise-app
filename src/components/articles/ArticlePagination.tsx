import React from "react";
import { Pressable, StyleSheet, View, useWindowDimensions } from "react-native";
import { Text } from "../UI/Text";

export default function ArticlePagination() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View
      style={[
        styles.wrapper,
        { flexDirection: isMobile ? "column" : "row", gap: 16 },
      ]}
    >
      <Pressable style={styles.button}>
        <Text variant="body">Previous</Text>
      </Pressable>
      <Pressable style={styles.button}>
        <Text variant="body">Next</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    justifyContent: "space-between",
    marginTop: 64,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
});
