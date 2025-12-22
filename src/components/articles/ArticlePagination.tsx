import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "../UI/Text";

export default function ArticlePagination() {
  return (
    <View style={styles.wrapper}>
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
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 64,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
});
