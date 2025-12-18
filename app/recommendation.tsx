// app/recommendation.tsx
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, View } from "react-native";

import { Card } from "../src/components/Layout/Card";
import Footer from "../src/components/Layout/Footer";
import NavBar from "../src/components/Layout/Navbar";
import Screen from "../src/components/Layout/Screen";
import { Text } from "../src/components/UI/Text";

import SectionDivider from "@/src/components/recommendation/sectionDivider";
import Divider from "@/src/components/recommendation/seperator";
import FullReportCTA from "../src/components/recommendation/FullReportCTA";
import RecommendationHeader from "../src/components/recommendation/RecommendationHeader";
import RecommendationTabs from "../src/components/recommendation/RecommendationTabs";
import TrustSection from "../src/components/recommendation/TrustSection";

import { fetchRecommendation, RecommendationResponse } from "../src/services/api";
import { theme } from "../src/theme";

export default function RecommendationScreen() {
  // SAFELY READ PARAM (array or string)
  const params = useLocalSearchParams();
  const raw = Array.isArray(params.address) ? params.address[0] : params.address;

  const [data, setData] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // FETCH
  useEffect(() => {
    let active = true;

    async function load() {
      if (!raw) {
        setError("No address provided.");
        setLoading(false);
        return;
      }

      try {
        const res = await fetchRecommendation(raw);
        if (active) setData(res);
      } catch (err: any) {
        if (active) setError(err.message ?? "Failed to load data.");
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [raw]);

  // LOADING
  if (loading) {
    return (
      <Screen>

        <NavBar />

        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator color={theme.colors.moss} />
          <Text muted style={{ marginTop: theme.spacing.md }}>
            Analyzing soil data…
          </Text>
        </View>
      </Screen>
    );
  }

  // ERROR
  if (error || !data) {
    return (
      <Screen>
        <NavBar />
        <Card>
          <Text variant="h2">Error</Text>
          <Text muted>{error ?? "Unexpected error occurred."}</Text>
        </Card>
      </Screen>
    );
  }

  // DATA EXTRACT
  const { geocode, scores } = data;

  // -----------------------------------
  // UI
  // -----------------------------------
  return (
    <>
      <NavBar />
      <Screen>
        <ScrollView>
          
          <RecommendationHeader
            inputAddress={raw}
            geocode={geocode}
            scores={scores}
          />

          {/* <ProductCTA onPress={() => router.push("/products")} /> */}

          <RecommendationTabs data={data} />

          <Divider />
          
          <TrustSection data={data} />
          
          <SectionDivider />
          <Divider />
          <FullReportCTA onPress={() => router.push("/full-report")} />

          <Footer />
        </ScrollView>
      </Screen>
    </>
  );
}
