import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

const STEPS = [
  {
    icon: "location-outline" as const,
    title: "Enter your address",
    description: "We pull location-specific soil data tied to your property.",
  },
  {
    icon: "flask-outline" as const,
    title: "We analyze your soil",
    description: "Texture, drainage, nutrients, pH, and growth constraints.",
  },
  {
    icon: "leaf-outline" as const,
    title: "Get your recommendation",
    description: "Clear, actionable steps tailored to your exact property.",
  },
];

export default function WhatHappensNext() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>How it works</Text>

      {STEPS.map((step, i) => (
        <View key={i} style={styles.step}>
          <View style={styles.iconWrap}>
            <Ionicons name={step.icon} size={18} color={theme.colors.green} />
          </View>
          <View style={styles.textBlock}>
            <Text style={styles.title}>{step.title}</Text>
            <Text style={styles.description}>{step.description}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    width: "100%",
  },

  heading: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    color: theme.colors.moss,
    marginBottom: 20,
  },

  step: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 18,
  },

  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: theme.colors.greenLight,
    alignItems: "center",
    justifyContent: "center",
    opacity: 0.85,
  },

  textBlock: {
    marginLeft: 14,
    flex: 1,
  },

  title: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.colors.textPrimary,
    marginBottom: 2,
  },

  description: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },
});
