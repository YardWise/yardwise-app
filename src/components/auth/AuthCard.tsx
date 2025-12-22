import React from "react";
import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";
import AuthEmail from "./AuthEmail";
import AuthLegal from "./AuthLegal";
import AuthProviders from "./AuthProviders";

export default function AuthCard() {
  return (
    <View style={styles.card}>
      <Text variant="h2" style={styles.title}>
        Log in or sign up
      </Text>

      <Text variant="body" style={styles.subtitle}>
        Access your YardWise reports and personalized recommendations.
      </Text>

      <AuthProviders />
      <AuthEmail />
      <AuthLegal />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 420,
    backgroundColor: theme.colors.canvasIvory,
    borderRadius: 16,
    padding: 32,
    // borderWidth: 1,
    borderColor: theme.colors.sageGreen,
  },
  title: {
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    marginTop: 8,
    marginBottom: 24,
  },
});
