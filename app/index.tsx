import { router } from "expo-router";
import Head from "expo-router/head";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";

import CTASection from "@/src/components/hero/ctaSection";
import FeaturedArticles from "@/src/components/hero/FeaturedArticles";
import { HowItWorks } from "@/src/components/hero/howItWorks";
import AboutSection from "../src/components/hero/aboutSection";
import HeroSection from "../src/components/hero/heroSection";
import SectionDivider from "../src/components/hero/sectionDivider";
import SoilInsightPrompt from "../src/components/hero/soilInsightPrompt";
import SoilReassuranceSection from "../src/components/hero/soilReassurance";
import ValueProps from "../src/components/hero/valueProps";
import Footer from "../src/components/Layout/Footer";
import Screen from "../src/components/Layout/Screen";
import { theme } from "../src/theme";

export default function HomeScreen() {
  const [address, setAddress] = useState("");

  useEffect(() => {
    // Disable Safari back-forward cache for this page
    window.addEventListener("pageshow", (e) => {
      if (e.persisted) {
        window.location.reload();
      }
    });
  }, []);

  const onSubmit = (manualAddress?: string) => {
    // 1. Prioritize the passed string, then fallback to state
    const currentAddress =
      typeof manualAddress === "string" ? manualAddress : address;
    // console.log("Submitting address:", currentAddress);
    const finalAddress = currentAddress?.trim();
    // console.log("Final address after trimming:", finalAddress);

    if (!finalAddress) {
      console.warn("Submit blocked: Address is empty");
      return;
    }

    router.push({
      pathname: "/recommendation",
      params: { address: finalAddress },
    });
  };

  return (
    <>
      <Head>
        <title>YardWise — Helping homeowners understand their soil</title>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "YardWise",
              url: "https://getyardwise.com",
              description:
                "YardWise helps homeowners understand their soil, grass, and lawn conditions using real environmental data and personalized recommendations.",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate:
                    "https://getyardwise.com/recommendation?address={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </Head>
      <View>
        <Screen scrollable={true} style={{ backgroundColor: theme.colors.bg }}>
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

            <SoilInsightPrompt />

            <SectionDivider />

            <ValueProps />

            <FeaturedArticles />

            <AboutSection />

            <SoilReassuranceSection />

            <CTASection onPress={onSubmit} />
          </KeyboardAvoidingView>
        </Screen>
        <Footer />
      </View>
    </>
  );
}
