import { router } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";

import { HowItWorks } from "@/src/components/hero/howItWorks";
import AboutSection from "../src/components/hero/aboutSection";
import HeroSection from "../src/components/hero/heroSection";
import SectionDivider from "../src/components/hero/sectionDivider";
import ValueProps from "../src/components/hero/valueProps";

import NavBar from "../src/components/Layout/Navbar";
import Screen from "../src/components/Layout/Screen";
import { theme } from "../src/theme";

export default function HomeScreen() {
  const [address, setAddress] = useState("");

  function onSubmit() {
    if (!address.trim()) return;
    router.push({
      pathname: "/results",
      params: { address: address.trim() },
    });
  }

  return (
    <>
      <NavBar />

      {/* Screen already handles safe areas + base padding */}
      <Screen style={{ backgroundColor: theme.colors.bg }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={{ flex: 1 }}
        >
          {/* Scrollable content wrapper (fixes scroll listener issues) */}
          <ScrollView
            contentContainerStyle={{
              paddingTop: 40, // Hero spacing but NOT global padding
              paddingBottom: 80,
            }}
            scrollEventThrottle={16}
          >
            <HeroSection
              address={address}
              setAddress={setAddress}
              onSubmit={onSubmit}
            />

            <HowItWorks />

            <SectionDivider />

            <AboutSection />

            <ValueProps />
          </ScrollView>
        </KeyboardAvoidingView>
      </Screen>
    </>
  );
}
