import Head from "expo-router/head";
import React from "react";
import { ScrollView, useWindowDimensions, View } from "react-native";
import Footer from "../../src/components/Layout/Footer";
import NavBar from "../../src/components/Layout/Navbar";
import Screen from "../../src/components/Layout/Screen";
import NewsHeroBanner from "../../src/components/news/NewsHeroBanner";
import NewsLayout from "../../src/components/news/NewsLayout";

export default function NewsScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <>
      <Head>
        <title>Yardwise — News</title>
        <meta
          name="description"
          content="Product updates, platform announcements, and important YardWise news."
        />
      </Head>
      <NavBar />
      <NewsHeroBanner
        title="News"
        subtitle="Product updates, platform announcements, and important YardWise news."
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
            <NewsLayout />
          </View>
        </ScrollView>
      </Screen>

      <Footer />
    </>
  );
}
