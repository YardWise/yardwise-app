import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform
} from "react-native";

import { HowItWorks } from "@/src/components/hero/howItWorks";
import AboutSection from "../src/components/hero/aboutSection";
import HeroSection from "../src/components/hero/heroSection";
import SectionDivider from "../src/components/hero/sectionDivider";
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
    <Screen style={{ backgroundColor: theme.colors.bg }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{
          flex: 1,
          paddingTop: 80, // move hero down like mockup
        }}
      >
        {/* HERO CONTAINER */}
        <HeroSection 
          address={address}
          setAddress={setAddress}
          onSubmit={onSubmit}
        />
        <HowItWorks />
        <SectionDivider />
        <AboutSection />
      
      </KeyboardAvoidingView>
    </Screen>
  </>
  );
}
