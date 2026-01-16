import Footer from '@/src/components/Layout/Footer';
import Head from 'expo-router/head';
import React from "react";
import { ScrollView } from "react-native";
import DataTransparencySection from "../src/components/howItWorks/DataTransparency";
import HowItWorksHero from "../src/components/howItWorks/Hero";
import HowItWorksCTA from "../src/components/howItWorks/HowItWorksCTA";
import Screen from "../src/components/Layout/Screen";

export default function AboutScreen() {
  return (
    <>
      <Head>
        <title>Yardwise - How It Works</title>
        <meta name="description" content="Discover how YardWise uses advanced environmental data to analyze the soil beneath your home and deliver a personalized plan for your best lawn yet." />
      </Head>
      <Screen noPadding>
        <ScrollView>
          <HowItWorksHero />
          <DataTransparencySection />
          <HowItWorksCTA />
        </ScrollView>
      </Screen>
      <Footer />
    </>
  );
}
