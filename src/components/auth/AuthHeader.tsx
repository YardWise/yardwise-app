import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

interface AuthHeaderProps {
  onExit: () => void;
}

export default function AuthHeader({ onExit }: AuthHeaderProps) {
  return (
    <View style={styles.container}>
      <Pressable onPress={onExit} hitSlop={8}>
        <Text variant="h2" style={styles.logo}>
          YardWise
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 50,
  },
  logo: {
    color: theme.colors.deepForest,
  },
});
