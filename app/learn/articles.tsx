import Head from "expo-router/head";
import React from "react";
import { View } from "react-native";
import Footer from "../../src/components/Layout/Footer";
import Screen from "../../src/components/Layout/Screen";
import ArticleHeroBanner from "../../src/components/articles/ArticleHeroBanner";
import ArticlesLayout from "../../src/components/articles/ArticlesLayout";

export default function ArticlesScreen() {
  return (
    <>
      <Head>
        <title>YardWise — Articles</title>
        <meta
          name="description"
          content="In-depth guides, best practices, and expert insights to help you get the most out of YardWise."
        />
      </Head>

      <ArticleHeroBanner
        title="Articles"
        subtitle="In-depth guides, best practices, and expert insights to help you get the most out of YardWise."
      />

      <Screen scrollable={false}>
        <View style={{ paddingHorizontal: 24, paddingVertical: 64, alignItems: "center" }}>
          <View style={{ width: "100%", maxWidth: 1100 }}>
            <ArticlesLayout />
          </View>
        </View>
      </Screen>

      <Footer />
    </>
  );
}
