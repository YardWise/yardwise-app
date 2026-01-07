import React from "react";
import { StyleSheet, TextInput, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";

export default function ArticleToolbar() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={styles.wrapper}>
      <TextInput
        placeholder="Search articles"
        placeholderTextColor={theme.colors.moss}
        style={[
          styles.input,
          { width: isMobile ? "100%" : 320 },
        ]}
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
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.colors.sageGreen,
    backgroundColor: theme.colors.canvasIvory,
  },
});
