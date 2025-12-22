import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "../UI/Text";

export default function AuthLegal() {
  return (
    <View style={styles.wrapper}>
      <Text variant="caption" style={styles.text}>
        By continuing, you agree to YardWise’s Terms of Service and Privacy Policy.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 24,
    alignItems: "center",
  },
  text: {
    textAlign: "center",
    opacity: 0.7,
  },
});
