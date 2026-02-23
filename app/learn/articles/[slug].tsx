import { useLocalSearchParams } from "expo-router";
import Head from "expo-router/head";
import React, { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";

import ArticleHeroBanner from "../../../src/components/articles/ArticleHeroBanner";
import Footer from "../../../src/components/Layout/Footer";
import NavBar from "../../../src/components/Layout/Navbar";
import Screen from "../../../src/components/Layout/Screen";
import { fetchArticleBySlug } from "../../../src/services/api";
import "../../global.css";

export default function ArticlePage() {
  const { slug } = useLocalSearchParams();
  const [article, setArticle] = useState<any>(null);

  useEffect(() => {
    if (!slug) return;

    fetchArticleBySlug(String(slug))
      .then((data) => {
        setArticle(data);
        console.log("Loaded article:", data);
      })
      .catch((err) => console.error("Failed to load article", err));
  }, [slug]);

  if (!article) return null;

  return (
    <>
      <Head>
        <title>{article.seo?.metaTitle || article.title}</title>
        <meta
          name="description"
          content={article.seo?.metaDescription || article.excerpt}
        />

        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.excerpt} />
        <meta property="og:image" content={article.coverImage} />
        <meta
          property="og:url"
          content={`https://getyardwise.com/learn/articles/${article.slug}`}
        />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: article.title,
              description: article.excerpt,
              image: article.coverImage,
              author: {
                "@type": "Organization",
                name: "YardWise",
              },
              publisher: {
                "@type": "Organization",
                name: "YardWise",
                logo: {
                  "@type": "ImageObject",
                  url: "https://getyardwise.com/favicon-96x96.png",
                },
              },
              datePublished: article.publishedAt,
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": `https://getyardwise.com/learn/articles/${article.slug}`,
              },
            }),
          }}
        />
      </Head>

      <NavBar />

      <ArticleHeroBanner title={article.title} subtitle={article.excerpt} />

      <Screen>
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingVertical: 60,
            alignItems: "center",
          }}
        >
          <View style={{ width: "100%", maxWidth: 760, overflow: "hidden" }}>
            {typeof document !== "undefined" && (
              <div
                className="article-content"
                dangerouslySetInnerHTML={{
                  __html: article.contentHtml,
                }}
              />
            )}
          </View>
        </ScrollView>
      </Screen>

      <Footer />
    </>
  );
}
