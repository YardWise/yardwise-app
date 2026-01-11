import React from "react";
import {
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";
import AuthEmail from "./AuthEmail";
import AuthLegal from "./AuthLegal";
import AuthProviders from "./AuthProviders";

export default function AuthCard() {
  const { height, width } = useWindowDimensions();
  const isMobile = width < 900;

  return (
    <View
      style={[
        styles.page,
        !isMobile && { minHeight: height },
      ]}
    >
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
    </View>
  );
}

const styles = StyleSheet.create({
  /* PAGE WRAPPER */
  page: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 48,      // mobile-safe spacing
    paddingBottom: 48,
  },

  /* AUTH CARD */
  card: {
    width: 420,
    maxWidth: "100%",
    backgroundColor: theme.colors.canvasIvory,
    borderRadius: 16,
    padding: 32,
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
