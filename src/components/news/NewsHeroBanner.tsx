// src/components/news/NewsHeroBanner.tsx

import { ImageBackground, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

interface Props {
  title: string;
  subtitle?: string;
}

export default function NewsHeroBanner({ title, subtitle }: Props) {
  return (
    <View style={styles.wrapper}>
      <ImageBackground
        source={require("../../../assets/images/articles/articles-hero@3.png")}
        resizeMode="cover"
        style={styles.background}
      >
        <View style={styles.gradient} />

        <View style={styles.overlay}>
          <Text variant="h1" style={styles.title}>
            {title}
          </Text>

          {subtitle && (
            <Text variant="body" style={styles.subtitle}>
              {subtitle}
            </Text>
          )}
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
  },

  background: {
    width: "100%",
    minHeight: 200,
    justifyContent: "center",
    backgroundPosition: "bottom",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
  },

  overlay: {
    paddingHorizontal: 24,
    paddingVertical: 48,
    maxWidth: 1100,
    alignSelf: "center",
    width: "100%",
    paddingTop: 230,
  },

  gradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },

  content: {
    position: "relative",
    paddingHorizontal: 24,
    paddingVertical: 48,
    maxWidth: 1100,
    alignSelf: "center",
    width: "100%",
  },

  title: {
    color: theme.colors.deepForest,
  },

  subtitle: {
    marginTop: 12,
    maxWidth: 640,
    color: theme.colors.deepForest,
    opacity: 0.85,
  },
});
