import Head from "expo-router/head";
import { useState } from "react";
import { View } from "react-native";
import FAQSection from "../src/components/soil-score/FAQSection";
import HowScoreWorks from "../src/components/soil-score/HowScoreWorks";
import SoftBridge from "../src/components/soil-score/SoftBridge";
import SoilScoreHero from "../src/components/soil-score/SoilScoreHero";
import TrustBadges from "../src/components/soil-score/TrustBadges";
import WhatYouReceive from "../src/components/soil-score/WhatYouReceive";
import WhyGenericFails from "../src/components/soil-score/WhyGenericFails";
import Footer from "../src/components/Layout/Footer";
import Screen from "../src/components/Layout/Screen";
import { theme } from "../src/theme";

export default function SoilScorePage() {
  const [revealed, setRevealed] = useState(false);

  return (
    <>
      <Head>
        <title>Soil Health Score — YardWise</title>
        <meta
          name="description"
          content="Get a free diagnostic score for the soil beneath your address. YardWise analyzes USDA soil survey data to explain why your lawn behaves the way it does."
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Soil Health Score — YardWise" />
        <meta
          property="og:description"
          content="Get a free diagnostic score for the soil beneath your address. YardWise analyzes USDA soil survey data to explain why your lawn behaves the way it does."
        />
        <meta
          property="og:url"
          content="https://getyardwise.com/soil-score"
        />
        <meta
          property="og:image"
          content="https://getyardwise.com/og/yardwise-launch@2.png"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Soil Health Score — YardWise" />
        <meta
          name="twitter:description"
          content="Get a free soil diagnostic score for your address — no kit required."
        />
        <meta
          name="twitter:image"
          content="https://getyardwise.com/og/yardwise-launch@2.png"
        />
      </Head>
      <View>
        <Screen scrollable={true} style={{ backgroundColor: theme.colors.bg }}>
          <SoilScoreHero onReveal={() => setRevealed(true)} />

          <HowScoreWorks />

          <WhyGenericFails />

          <WhatYouReceive />

          <TrustBadges />

          <SoftBridge revealed={revealed} />

          <FAQSection />
        </Screen>
        <Footer />
      </View>
    </>
  );
}
