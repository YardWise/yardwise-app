// src/components/news/NewsHeroBanner.tsx

import { ImageBackground, StyleSheet, useWindowDimensions, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

interface Props {
  title: string;
  subtitle?: string;
}

export default function NewsHeroBanner({ title, subtitle }: Props) {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={styles.wrapper}>
      <ImageBackground
        source={require("../../../assets/images/articles/articles-hero@3.png")}
        resizeMode="cover"
        style={styles.background}
      >
        <View style={styles.gradient} />

        <View style={[styles.overlay, { paddingTop: isMobile ? 88 : 160 }]}>
          <Text
            variant="h1"
            style={[styles.title, isMobile && styles.titleMobile]}
          >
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
    overflow: "hidden",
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
    paddingBottom: 48,
    maxWidth: 1100,
    alignSelf: "center",
    width: "100%",
  },

  gradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },

  title: {
    color: theme.colors.deepForest,
    flexShrink: 1,
  },

  titleMobile: {
    fontSize: 24,
    lineHeight: 32,
  },

  subtitle: {
    marginTop: 12,
    maxWidth: 640,
    color: theme.colors.deepForest,
    opacity: 0.85,
  },
});
