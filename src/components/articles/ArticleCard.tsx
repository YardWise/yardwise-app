import { router } from "expo-router";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

interface ArticleItem {
  id: string;
  title: string;
  excerpt: string;
  href: string;
  date?: string;
  coverImage?: string;
}

interface Props {
  item: ArticleItem;
}

export default function ArticleCard({ item }: Props) {
  const { title, excerpt, href, date, coverImage } = item;

  return (
    <Pressable
      onPress={() => router.push(href)}
      style={({ hovered, pressed }) => [
        styles.card,
        hovered && styles.hovered,
        pressed && styles.pressed,
      ]}
    >
      {coverImage && (
        <Image
          source={{ uri: coverImage }}
          style={styles.image}
          resizeMode="cover"
        />
      )}

      <View style={styles.content}>
        <Text variant="h3" style={styles.title}>
          {title}
        </Text>

        <Text variant="body" style={styles.subtitle}>
          {excerpt}
        </Text>

        <View style={styles.footerRow}>
          {date && (
            <Text variant="caption" style={styles.meta}>
              {date}
            </Text>
          )}

          <Text style={styles.arrow}>→</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    overflow: "hidden",
    flexDirection: "column",
    transitionDuration: "150ms",
  },

  hovered: {
    borderColor: theme.colors.deepForest,
    backgroundColor: theme.colors.surfaceHover,
    transform: [{ translateY: -2 }],
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  pressed: {
    opacity: 0.96,
  },

  image: {
    width: "100%",
    height: 180,
  },

  content: {
    padding: 20,
    gap: 12,
  },

  title: {
    color: theme.colors.deepForest,
    lineHeight: 24,
  },

  subtitle: {
    color: theme.colors.text,
    opacity: 0.85,
    lineHeight: 22,
  },

  footerRow: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  meta: {
    color: theme.colors.muted,
  },

  arrow: {
    color: theme.colors.deepForest,
    fontSize: 18,
    opacity: 0.5,
    transitionDuration: "150ms",
  },
});
