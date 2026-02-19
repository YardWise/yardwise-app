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
