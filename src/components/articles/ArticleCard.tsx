import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

interface ArticleItem {
  id: string;
  title: string;
  excerpt: string;
  href: string;
  date?: string;
}

interface Props {
  item: ArticleItem;
}

export default function ArticleCard({ item }: Props) {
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
        <Text variant="h3" style={styles.title}>
          {title}
        </Text>

        <Text variant="body" style={styles.subtitle}>
          {excerpt}
        </Text>

        {date && (
          <Text variant="caption" style={styles.meta}>
            {date}
          </Text>
        )}
      </View>

      <Text style={styles.arrow}>→</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    transitionDuration: "150ms",
  },
  hovered: {
    borderColor: theme.colors.deepForest,
    backgroundColor: theme.colors.surfaceHover,
    transform: [{ translateY: -1 }],
  },
  pressed: {
    opacity: 0.92,
  },
  content: {
    flex: 1,
    gap: 8,
    paddingRight: 12,
  },
  title: {
    color: theme.colors.deepForest,
  },
  subtitle: {
    color: theme.colors.text,
    opacity: 0.85,
    lineHeight: 22,
  },
  meta: {
    marginTop: 4,
    color: theme.colors.muted,
  },
  arrow: {
    color: theme.colors.deepForest,
    fontSize: 18,
    opacity: 0.6,
  },
});
