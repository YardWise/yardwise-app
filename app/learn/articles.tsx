import Head from "expo-router/head";
import React from "react";
import { ScrollView, useWindowDimensions, View } from "react-native";
import Footer from "../../src/components/Layout/Footer";
import NavBar from "../../src/components/Layout/Navbar";
import Screen from "../../src/components/Layout/Screen";
import ArticleHeroBanner from "../../src/components/articles/ArticleHeroBanner";
import ArticlesLayout from "../../src/components/articles/ArticlesLayout";

export default function ArticlesScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <>
      <Head>
        <title>Yardwise — Articles</title>
        <meta
          name="description"
          content="In-depth guides, best practices, and expert insights to help you get the most out of YardWise."
        />
      </Head>
      <NavBar />
      <ArticleHeroBanner
        title="Articles"
        subtitle="In-depth guides, best practices, and expert insights to help you get the most out of YardWise."
      />
      <Screen>
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: isMobile ? 16 : 64,
            paddingVertical: isMobile ? 85 : 80,
            alignItems: "center",
          }}
        >
          <View style={{ width: "100%", maxWidth: 1100 }}>
            <ArticlesLayout />
          </View>
        </ScrollView>
      </Screen>

      <Footer />
    </>
  );
}
