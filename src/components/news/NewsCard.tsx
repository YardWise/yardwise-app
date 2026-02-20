import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  href: string;
  date?: string;
}

interface Props {
  item: NewsItem;
}

export default function NewsCard({ item }: Props) {
  const { title, excerpt, href, date } = item;

  return (
    <Pressable
      onPress={() => router.push(href)}
      style={({ hovered, pressed }) => [
        styles.card,
        hovered && styles.hovered,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.content}>
        <View style={styles.body}>
          <Text variant="h3" style={styles.title} numberOfLines={2}>
            {title}
          </Text>
          <Text variant="body" style={styles.subtitle} numberOfLines={3}>
            {excerpt}
          </Text>
        </View>

        <View style={styles.footerRow}>
          {date && (
            <Text variant="caption" style={styles.meta}>
              {date}
            </Text>
          )}
          <Text style={styles.readMore}>Read article →</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 200,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    overflow: "hidden",
    flexDirection: "column",
    transitionDuration: "180ms",
  },

  hovered: {
    borderColor: theme.colors.deepForest,
    backgroundColor: theme.colors.surfaceHover,
    transform: [{ translateY: -3 }],
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
  },

  pressed: {
    opacity: 0.94,
  },

  content: {
    flex: 1,
    padding: 20,
    justifyContent: "space-between",
  },

  body: {
    flex: 1,
    gap: 8,
  },

  title: {
    color: theme.colors.deepForest,
    lineHeight: 24,
    marginBottom: 4,
  },

  subtitle: {
    color: theme.colors.text,
    opacity: 0.75,
    lineHeight: 21,
  },

  footerRow: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  meta: {
    color: theme.colors.muted,
  },

  readMore: {
    color: theme.colors.deepForest,
    fontSize: 13,
    fontWeight: "600",
  },
});
