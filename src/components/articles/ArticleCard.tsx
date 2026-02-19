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
      {/* Cover image — fixed height so all cards start content at the same Y */}
      <View style={styles.imageWrapper}>
        {coverImage ? (
          <Image
            source={{ uri: coverImage }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.imagePlaceholder} />
        )}
      </View>

      {/* Content fills remaining card height, footer pinned to bottom */}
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
    height: 380,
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

  imageWrapper: {
    width: "100%",
    height: 180,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  imagePlaceholder: {
    width: "100%",
    height: "100%",
    backgroundColor: theme.colors.border,
  },

  content: {
    flex: 1,
    padding: 20,
    justifyContent: "space-between",
  },

  body: {
    gap: 8,
    flex: 1,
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
