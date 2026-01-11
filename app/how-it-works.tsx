import React from "react";
import { ScrollView } from "react-native";
import DataTransparencySection from "../src/components/howItWorks/DataTransparency";
import HowItWorksHero from "../src/components/howItWorks/Hero";
import HowItWorksCTA from "../src/components/howItWorks/HowItWorksCTA";
import Screen from "../src/components/Layout/Screen";

export default function AboutScreen() {
  return (
    <>
      <Screen noPadding>
        <ScrollView>
          <HowItWorksHero />
          <DataTransparencySection />
          <HowItWorksCTA />
        </ScrollView>
      </Screen>
      
    </>
  );
}
