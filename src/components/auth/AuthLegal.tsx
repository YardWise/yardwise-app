import { Link } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function AuthLegal() {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.text}>
        By continuing, you agree to our{" "}
        <Link href="/terms-of-service" style={styles.link}>
          Terms of Service
        </Link>
        {" "}and{" "}
        <Link href="/privacy-policy" style={styles.link}>
          Privacy Policy
        </Link>
        .
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  text: {
    fontSize: 12,
    color: theme.colors.muted,
    textAlign: "center",
    lineHeight: 18,
  },
  link: {
    color: theme.colors.moss,
    fontWeight: "500",
    fontSize: 12,
  },
});
