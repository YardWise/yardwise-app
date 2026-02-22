import { Link } from "expo-router";
import Head from "expo-router/head";
import React from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import Screen from "../src/components/Layout/Screen";
import { Text } from "../src/components/UI/Text";
import { theme } from "../src/theme";

export default function NotFoundScreen() {
  const { height } = useWindowDimensions();

  return (
    <>
      <Head>
        <title>Page Not Found — YardWise</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <Screen>
        <View style={[styles.wrapper, { minHeight: height }]}>
          {/* Illustration */}
          <Image
            source={require("../assets/images/404/confused-yardwise-owl.png")}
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
    </>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center", // 🔑 vertical centering
    paddingHorizontal: 32,
    paddingVertical: 40,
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
    fontWeight: "500",
  },
});
