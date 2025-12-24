import { router } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";

import CTASection from "@/src/components/hero/ctaSection";
import { HowItWorks } from "@/src/components/hero/howItWorks";
import AboutSection from "../src/components/hero/aboutSection";
import HeroSection from "../src/components/hero/heroSection";
import SectionDivider from "../src/components/hero/sectionDivider";
import SoilReassuranceSection from "../src/components/hero/soilReassurance";
import ValueProps from "../src/components/hero/valueProps";

import Constants from "expo-constants";
import Screen from "../src/components/Layout/Screen";
import { theme } from "../src/theme";

const GOOGLE_API_KEY = Constants.expoConfig?.extra?.GOOGLE_API_KEY;


console.log(
  "EXTRA CONFIG:",
  Constants.expoConfig?.extra
);

console.log(Constants.expoConfig?.extra?.GOOGLE_API_KEY, GOOGLE_API_KEY);

export default function HomeScreen() {
  const [address, setAddress] = useState("");

  function onSubmit() {
    if (!address.trim()) return;
    router.push({
      pathname: "/recommendation",
      params: { address: address.trim() },
    });
  }

  return (
  
    <View>

      <Screen scrollable={false} style={{ backgroundColor: theme.colors.bg }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={{ flex: 1 }}
        >
          {/* Scrollable content wrapper (fixes scroll listener issues) */}
            <HeroSection
              address={address}
              setAddress={setAddress}
              onSubmit={onSubmit}
            />

            <HowItWorks />

            <SectionDivider />

            <ValueProps />

            <AboutSection />

            <SoilReassuranceSection />

            <CTASection onPress={onSubmit} />


          
        </KeyboardAvoidingView>
      </Screen>
    </View>
  );
}
