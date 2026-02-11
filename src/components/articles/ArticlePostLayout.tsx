import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";

import { theme } from "../../theme";
import Footer from "../Layout/Footer";
import NavBar from "../Layout/Navbar";
import Screen from "../Layout/Screen";
import { Text } from "../UI/Text";
import ArticleHeroBanner from "./ArticleHeroBanner";

/* ---------------------------------------------
 * MAIN SECTIONS (true H2s)
 * --------------------------------------------- */
const MAIN_SECTIONS = new Set([
  "What Is Compacted Soil?",
  "Why Compacted Soil Prevents Root Growth",
  "How To Fix Compacted Soil",
  "What Not To Do",
]);

/* ---------------------------------------------
 * SUBHEADING DETECTOR
 * --------------------------------------------- */
function isSubheading(line: string) {
  if (MAIN_SECTIONS.has(line)) return false;
  if (line.startsWith("- ")) return false;
  if (line.length > 50) return false;
  if (/[.!?]$/.test(line)) return false;
  return /^[A-Z]/.test(line);
}

interface Props {
  title: string;
  date: string;
  summary?: string;
  author?: string;
  content: string[];
}

export default function ArticlePostLayout({
  title,
  date,
  summary,
  author,
  content,
}: Props) {
  return (
    <>
      <NavBar />
      <ArticleHeroBanner title={title} subtitle={summary} />

      <Screen>
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.articleWrapper}>
            {/* BODY */}
            <View style={styles.body}>
              {content.map((line, i) => {
                // Bullets
                if (line.startsWith("- ")) {
                  return (
                    <View key={i} style={styles.bulletRow}>
                      <Text style={styles.bulletDot}>•</Text>
                      <Text variant="body" style={styles.bulletText}>
                        {line.replace("- ", "")}
                      </Text>
                    </View>
                  );
                }

                // Main section titles (H2)
                if (MAIN_SECTIONS.has(line)) {
                  return (
                    <Text key={i} style={styles.sectionTitle}>
                      {line}
                    </Text>
                  );
                }

                // Inline subheadings (H3-like, bold)
                if (isSubheading(line)) {
                  return (
                    <Text key={i} style={styles.subheading}>
                      {line}
                    </Text>
                  );
                }

                // Normal paragraph
                return (
                  <Text key={i} variant="body" style={styles.paragraph}>
                    {line}
                  </Text>
                );
              })}
            </View>

            {/* BACK BUTTON */}
            <Pressable
              onPress={() => router.push("/learn/articles")}
              style={styles.backButton}
            >
              <Text style={styles.backText}>← Back to Articles</Text>
            </Pressable>
            {/* META BLOCK AT BOTTOM */}
            <View style={styles.metaFooter}>
              <Text variant="caption" style={styles.metaText}>
                {date}
              </Text>

              {author && (
                <Text variant="caption" style={styles.metaText}>
                  By {author}
                </Text>
              )}
            </View>
          </View>
        </ScrollView>
      </Screen>

      <Footer />
    </>
  );
}

/* ---------------------------------------------
 * STYLES
 * Clean Medium-style spacing (normal font sizes)
 * --------------------------------------------- */
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingVertical: 60,
    alignItems: "center",
  },

  articleWrapper: {
    width: "100%",
    maxWidth: 760,
  },

  /* ------- META (BOTTOM) ------- */
  metaFooter: {
    marginTop: 32,
    gap: 2,
  },

  metaText: {
    color: theme.colors.muted,
    fontSize: 15,
  },

  /* ------- BODY ------- */
  body: {
    width: "100%",
    gap: 10, // much tighter, natural reading flow
  },

  paragraph: {
    lineHeight: 20, // FIX: no more overly tall lines
    marginBottom: 2,
    color: theme.colors.text,
  },

  /* ------- MAIN SECTION TITLES (H2) ------- */
  sectionTitle: {
    marginTop: 32, // clean but not oversized
    marginBottom: 4,
    fontSize: 20,
    fontWeight: "700",
    color: theme.colors.deepForest,
  },

  /* ------- INLINE SUBHEADINGS (H3) ------- */
  subheading: {
    marginTop: 20,
    marginBottom: 2,
    fontSize: 17,
    fontWeight: "600",
    color: theme.colors.deepForest,
  },

  /* ------- BULLETS ------- */
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
    marginLeft: 14,
    marginBottom: 2,
  },

  bulletDot: {
    // marginTop: 4,
    fontSize: 14,
    color: theme.colors.deepForest,
  },

  bulletText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 18, // FIX: compact bullets
  },

  /* ------- BACK BUTTON ------- */
  backButton: {
    marginTop: 48,
  },

  backText: {
    fontSize: 16,
    color: theme.colors.deepForest,
    fontWeight: "600",
  },
});
