import React from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { theme } from "../../theme";

export default function ArticleToolbar() {
  return (
    <View style={styles.wrapper}>
      <TextInput
        placeholder="Search articles"
        placeholderTextColor={theme.colors.moss}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    marginBottom: 40,
  },
  input: {
    width: 320,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.colors.sageGreen,
    backgroundColor: theme.colors.canvasIvory,
  },
});
