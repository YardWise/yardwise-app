import { router, usePathname } from "expo-router";
import Head from "expo-router/head";
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";

import { theme } from "../../theme";
import Footer from "../Layout/Footer";
import NavBar from "../Layout/Navbar";
import Screen from "../Layout/Screen";
import { Text } from "../UI/Text";
import NewsHeroBanner from "./NewsHeroBanner";

interface Props {
  title: string;
  date: string;
  summary?: string;
  author?: string;
  content: string[];
}

function isSectionTitle(line: string) {
  if (line.startsWith("- ")) return false;
  if (line.length > 60) return false;
  if (/[.!?]$/.test(line)) return false;

  // Basic signal: title-style capitalization
  return /^[A-Z]/.test(line);
}

export default function NewsPostLayout({
  title,
  date,
  summary,
  author,
  content,
}: Props) {
  const pathname = usePathname();
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const canonicalUrl = `https://getyardwise.com${pathname}`;
  const metaDescription = summary || title;

  return (
    <>
      <Head>
        <title>{title} — YardWise</title>
        <meta name="description" content={metaDescription} />

        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${title} — YardWise`} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta
          property="og:image"
          content="https://getyardwise.com/og/yardwise-launch@2.png"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${title} — YardWise`} />
        <meta name="twitter:description" content={metaDescription} />
        <meta
          name="twitter:image"
          content="https://getyardwise.com/og/yardwise-launch@2.png"
        />

        {/* JSON-LD: NewsArticle */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NewsArticle",
              headline: title,
              description: metaDescription,
              image: "https://getyardwise.com/og/yardwise-launch@2.png",
              author: author
                ? { "@type": "Person", name: author }
                : { "@type": "Organization", name: "YardWise" },
              publisher: {
                "@type": "Organization",
                name: "YardWise",
                logo: {
                  "@type": "ImageObject",
                  url: "https://getyardwise.com/favicon-96x96.png",
                },
              },
              datePublished: date,
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": canonicalUrl,
              },
            }),
          }}
        />
      </Head>

      <NavBar />
      <NewsHeroBanner title={title} subtitle={summary} />

      <Screen>
        <ScrollView
          contentContainerStyle={[
            styles.content,
            isMobile && styles.contentMobile,
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.article, isMobile && styles.articleMobile]}>
            <View style={styles.body}>
              {content.map((line, i) => {
                if (line.startsWith("- ")) {
                  return (
                    <View key={i} style={styles.bulletRow}>
                      <Text style={styles.bulletSymbol}>•</Text>
                      <Text variant="body" style={styles.bulletText}>
                        {line.replace("- ", "")}
                      </Text>
                    </View>
                  );
                }

                if (isSectionTitle(line)) {
                  return (
                    <Text
                      key={i}
                      style={[
                        styles.sectionTitle,
                        isMobile && styles.sectionTitleMobile,
                      ]}
                    >
                      {line}
                    </Text>
                  );
                }

                return (
                  <Text
                    key={i}
                    variant="body"
                    style={[styles.paragraph, isMobile && styles.paragraphMobile]}
                  >
                    {line}
                  </Text>
                );
              })}
            </View>

            <View style={styles.metaBlock}>
              <Text variant="caption" style={styles.meta}>
                {date}
              </Text>

              {author && (
                <Text variant="caption" style={styles.meta}>
                  Written by {author}
                </Text>
              )}
            </View>

            <Pressable
              onPress={() => router.push("/learn/news")}
              style={styles.back}
            >
              <Text style={styles.backText}>← Back to news</Text>
            </Pressable>
          </View>
        </ScrollView>
      </Screen>

      <Footer />
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 24,
    paddingVertical: 80,
    alignItems: "center",
  },

  contentMobile: {
    paddingHorizontal: 20,
    paddingVertical: 40,
  },

  article: {
    width: "100%",
    maxWidth: 760,
  },

  articleMobile: {
    maxWidth: "100%",
  },

  body: {
    gap: 20,
  },

  paragraph: {
    lineHeight: 26,
  },

  paragraphMobile: {
    fontSize: 15,
    lineHeight: 24,
  },

  /* ---------- SECTION TITLES ---------- */

  sectionTitle: {
    marginTop: 32,
    marginBottom: 4,
    fontSize: 20,
    fontWeight: "600",
    color: theme.colors.deepForest,
  },

  sectionTitleMobile: {
    fontSize: 18,
    marginTop: 24,
  },

  /* ---------- BULLETS ---------- */

  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginLeft: 16,
  },

  bulletSymbol: {
    lineHeight: 24,
    color: theme.colors.deepForest,
  },

  bulletText: {
    flex: 1,
    lineHeight: 24,
  },

  /* ---------- META ---------- */

  metaBlock: {
    marginTop: 50,
    gap: 4,
  },

  meta: {
    color: theme.colors.muted,
    fontWeight: 400,
    fontSize: 16,
  },

  back: {
    marginTop: 48,
  },

  backText: {
    color: theme.colors.deepForest,
    fontWeight: "500",
  },
});
