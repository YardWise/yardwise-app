import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, TextInput, View } from "react-native";

import NavBar from "../../src/components/Layout/Navbar";
import Screen from "../../src/components/Layout/Screen";
import { Text } from "../../src/components/UI/Text";
import { theme } from "../../src/theme";

/**
 * Temporary article type
 * Replace with real data later (API / CMS / MDX)
 */
type Article = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
};

/**
 * Placeholder data
 */
const ARTICLES: Article[] = [
  {
    id: "1",
    title: "Why Soil Matters More Than You Think",
    excerpt:
      "Understanding soil health is the foundation of a resilient, low-maintenance lawn.",
    date: "March 12, 2025",
  },
  {
    id: "2",
    title: "How YardWise Analyzes Your Property",
    excerpt:
      "A look at how environmental and soil signals are translated into actionable guidance.",
    date: "March 5, 2025",
  },
  {
    id: "3",
    title: "Drainage, Compaction, and Root Health",
    excerpt:
      "Why drainage issues often start below the surface — and how to recognize them.",
    date: "February 27, 2025",
  },
  {
    id: "4",
    title: "What ‘Healthy Soil’ Actually Means",
    excerpt:
      "Breaking down common soil terms into practical, homeowner-friendly language.",
    date: "February 18, 2025",
  },
];

/**
 * Pagination config
 */
const ARTICLES_PER_PAGE = 12;

export default function ArticlesScreen() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return ARTICLES.filter((article) =>
      article.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / ARTICLES_PER_PAGE)
  );

  const paginated = filtered.slice(
    (page - 1) * ARTICLES_PER_PAGE,
    page * ARTICLES_PER_PAGE
  );

  return (
    <>
      <NavBar />

      <Screen>
        <ScrollView contentContainerStyle={{ padding: 80 }}>
          {/* ---- HERO ---- */}
          <View style={{ maxWidth: 1100 }}>
            <Text variant="h1">Articles</Text>

            <Text style={{ marginTop: 16, maxWidth: 640 }}>
              Clear explanations about soil, lawns, and the data behind YardWise.
            </Text>

            {/* ---- SEARCH ---- */}
            <View style={{ marginTop: 32, maxWidth: 420 }}>
              <TextInput
                placeholder="Search articles"
                value={query}
                onChangeText={setQuery}
                style={{
                  borderWidth: 1,
                  borderColor: theme.colors.border,
                  borderRadius: 10,
                  paddingHorizontal: 14,
                  paddingVertical: 12,
                  backgroundColor: theme.colors.canvasIvory,
                }}
              />
            </View>
          </View>

          {/* ---- DIVIDER ---- */}
          <View
            style={{
              width: "100%",
              alignItems: "center",
              marginVertical: 64,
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

          {/* ---- ARTICLE GRID ---- */}
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 24,
              maxWidth: 1100,
            }}
          >
            {paginated.map((article) => (
              <Pressable
                key={article.id}
                style={{
                  flexBasis: "25%",
                  flexGrow: 1,
                  minWidth: 240,
                  backgroundColor: theme.colors.bg,
                  borderRadius: 16,
                  padding: 20,
                  borderWidth: 1,
                  borderColor: theme.colors.border,
                }}
              >

                <Text variant="h3">{article.title}</Text>

                <Text style={{ marginTop: 8, opacity: 0.75 }}>
                  {article.excerpt}
                </Text>

                <Text
                  style={{
                    marginTop: 16,
                    fontSize: 12,
                    opacity: 0.6,
                  }}
                >
                  {article.date}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* ---- PAGINATION ---- */}
          <View
            style={{
              marginTop: 64,
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
            }}
          >
            <Pressable
              disabled={page === 1}
              onPress={() => setPage((p) => Math.max(1, p - 1))}
            >
              <Text style={{ opacity: page === 1 ? 0.3 : 1 }}>
                ← Previous
              </Text>
            </Pressable>

            <Text>
              Page {page} of {totalPages}
            </Text>

            <Pressable
              disabled={page === totalPages}
              onPress={() =>
                setPage((p) => Math.min(totalPages, p + 1))
              }
            >
              <Text style={{ opacity: page === totalPages ? 0.3 : 1 }}>
                Next →
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </Screen>
    </>
  );
}
