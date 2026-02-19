import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { fetchFeaturedArticles, type Article } from "../../services/api";
import { theme } from "../../theme";
import ArticleCard from "../articles/ArticleCard";
import { Text } from "../UI/Text";

const GAP = 24;

export default function FeaturedArticles() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const columns = width < 640 ? 1 : 3;

  const [articles, setArticles] = useState<Article[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetchFeaturedArticles()
      .then((data) => {
        setArticles((data || []).slice(0, 3));
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  if (!loaded || articles.length === 0) return null;

  const itemWidth = `calc((100% - ${GAP * (columns - 1)}px) / ${columns})`;

  return (
    <View style={[styles.section, isMobile && styles.sectionMobile]}>
      <View style={styles.inner}>
        <View style={styles.header}>
          <Text variant="h2" style={styles.title}>
            Featured Articles
          </Text>
          <Text
            style={styles.viewAll}
            onPress={() => router.push("/learn/articles")}
          >
            View all →
          </Text>
        </View>

        <View style={styles.grid}>
          {articles.map((item) => (
            <View key={item._id} style={{ width: itemWidth as any }}>
              <ArticleCard
                item={{
                  id: item.slug,
                  title: item.title,
                  excerpt: item.excerpt,
                  href: `/learn/articles/${item.slug}`,
                  coverImage: item.coverImage,
                  date: new Date(item.publishedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  }),
                }}
              />
            </View>
          ))}
        </View>
      </View>

      {/* SEPARATOR */}
      <View
        style={{
          width: "100%",
          alignItems: "center",
          marginTop: isMobile ? 48 : 100,
        }}
      >
        <View
          style={{
            width: 80,
            height: 2,
            backgroundColor: theme.colors.moss,
            opacity: 0.25,
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    paddingVertical: 80,
    paddingHorizontal: theme.spacing.xl,
    backgroundColor: theme.colors.bg,
  },

  sectionMobile: {
    paddingVertical: 56,
    paddingHorizontal: theme.spacing.lg,
  },

  inner: {
    maxWidth: 1100,
    width: "100%",
    alignSelf: "center",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 32,
  },

  title: {
    color: theme.colors.textPrimary,
  },

  viewAll: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.deepForest,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: GAP,
  },
});
