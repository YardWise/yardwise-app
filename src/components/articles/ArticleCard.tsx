import React from "react";
import { Pressable, StyleSheet } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

interface Props {
  article: {
    title: string;
    excerpt: string;
  };
}

export default function ArticleCard({ article }: Props) {
  return (
    <Pressable style={styles.card}>
      <Text variant="h3">{article.title}</Text>
      <Text variant="body" style={styles.excerpt}>
        {article.excerpt}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexBasis: "23%",
    minWidth: 240,
    backgroundColor: theme.colors.canvasIvory,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.sageGreen,
  },
  excerpt: {
    marginTop: 8,
  },
});
