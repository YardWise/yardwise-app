import { Link } from "expo-router";
import React from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import Screen from "../src/components/Layout/Screen";
import { Text } from "../src/components/UI/Text";
import { theme } from "../src/theme";

// require("../assets/images/404/yardwise-owl-confused.png")
export default function NotFoundScreen() {
  return (
    <Screen>
      <View style={styles.wrapper}>
        <Image
          source={""}
          style={styles.image}
          resizeMode="contain"
        />

        <Text variant="h2" style={styles.title}>
          Oops. This page wandered off.
        </Text>

        <Text muted style={styles.subtitle}>
          Let’s get you back to solid ground.
        </Text>

        <Link href="/">
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Back to home</Text>
          </Pressable>
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },

  image: {
    width: 220,
    height: 220,
    marginBottom: 24,
  },

  title: {
    marginBottom: 8,
    textAlign: "center",
  },

  subtitle: {
    marginBottom: 24,
    textAlign: "center",
  },

  link: {
    marginTop: 8,
  },

  linkText: {
    color: theme.colors.moss,
    fontSize: 16,
  },
});
