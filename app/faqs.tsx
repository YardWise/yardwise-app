import Head from 'expo-router/head';
import React from "react";
import { ScrollView } from "react-native";
import FAQContent from "../src/components/faqs/FAQContent";
import FAQHero from "../src/components/faqs/FAQHero";
import Footer from '../src/components/Layout/Footer';
import Screen from "../src/components/Layout/Screen";

export default function FAQS() {
  return (
    <>
      <Head>
        <title>YardWise — FAQs</title>
        <meta name="description" content="Find answers to common questions about soil testing, lawn recommendations, and how to get the most out of your YardWise report." />
      </Head>
      <Screen>
        <ScrollView contentContainerStyle={styles.page}>
          <FAQHero />
          <FAQContent />
        </ScrollView>
      </Screen>
      <Footer />
    </>
  );
}

const styles = {
  page: {
    // paddingVertical: 80,
  },
};
