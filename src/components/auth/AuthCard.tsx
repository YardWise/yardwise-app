import React from "react";
import { Platform, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";
import AuthEmail from "./AuthEmail";
import AuthLegal from "./AuthLegal";
import AuthProviders from "./AuthProviders";

export default function AuthCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>
        Sign in or create your account to continue.
      </Text>

      <AuthProviders />
      <AuthEmail />
      <AuthLegal />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 400,
    maxWidth: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 36,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...(Platform.OS === "web" && ({
      boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
    } as any)),
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.textPrimary,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    lineHeight: 22,
    marginBottom: 28,
  },
});
