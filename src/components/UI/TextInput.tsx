import React from "react";
import { TextInput as RNTextInput, StyleSheet, TextInputProps, View } from "react-native";
import { theme } from "../../theme";

export const TextInput: React.FC<TextInputProps> = (props) => {
  return (
    <View style={styles.wrapper}>
      <RNTextInput
        placeholderTextColor={theme.colors.neutralGrey}
        style={styles.input}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 16,
    backgroundColor: theme.colors.bg,
    borderWidth: 1,
    borderColor: theme.colors.neutralGrey,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  input: {
    color: theme.colors.textPrimary,
    fontSize: 16,
  },
});
