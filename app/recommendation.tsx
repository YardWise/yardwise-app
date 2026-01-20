// app/recommendation.tsx
import { router, useLocalSearchParams } from "expo-router";
import Head from "expo-router/head";
import React, { useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { useAuth } from "../src/auth/AuthContext";

import { Card } from "../src/components/Layout/Card";
import Footer from "../src/components/Layout/Footer";
import Screen from "../src/components/Layout/Screen";
import { Text } from "../src/components/UI/Text";

import SectionDivider from "@/src/components/recommendation/sectionDivider";
import Divider from "@/src/components/recommendation/seperator";
import FullReportCTA from "../src/components/recommendation/FullReportCTA";
import RecommendationHeader from "../src/components/recommendation/RecommendationHeader";
import RecommendationTabs from "../src/components/recommendation/RecommendationTabs";
import TrustSection from "../src/components/recommendation/TrustSection";
import AppLoader from "../src/components/UI/AppLoader";

import {
  saveAccountAddress,
  saveAccountReport,
} from "../src/services/accountApi";
import {
  fetchRecommendation,
  RecommendationResponse,
} from "../src/services/api";

export default function RecommendationScreen() {
  const { user } = useAuth();

  // SAFELY READ PARAM (array or string)
  const params = useLocalSearchParams();
  const raw = Array.isArray(params.address)
    ? params.address[0]
    : params.address;

  const [data, setData] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function extractUSZip(formatted: string): string | null {
    // Matches 78729 or 78729-1234
    const match = formatted.match(/\b\d{5}(?:-\d{4})?\b/);
    return match ? match[0] : null;
  }
  function normalizeAddressKey(address: string, zip: string) {
    return `${zip}|${address}`.toLowerCase().trim().replace(/\s+/g, " ");
  }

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

        try {
          // Only save address/report if user is authenticated
          if (!user) return;

          const formatted = res?.geocode?.formatted;
          if (!formatted) return;

          const zip = extractUSZip(formatted);
          if (!zip) return;

          // Save address (idempotent / deduped server-side)
          await saveAccountAddress({
            address: formatted,
            zip,
          });

          // Save report (up to 3 for free users)
          const addressKey = normalizeAddressKey(formatted, zip);

          const reportSave = await saveAccountReport({
            addressKey,
            report: res, // this is the generated recommendation payload
          });

          if (!reportSave.saved) {
            // friction signal (you can later show a UI banner/toast here)
            // console.warn("Report not saved:", reportSave.reason);
          }
        } catch (e) {
          // Silent failure — do not block recommendation UX
          // console.warn("Failed to save account address/report", e);
        }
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
    return <AppLoader message="Analyzing soil data…" />;
  }

  // ERROR
  if (error || !data) {
    return (
      <>
        <Screen>
          <Card>
            <Text variant="h2">Error</Text>
            <Text muted>{error ?? "Unexpected error occurred."}</Text>
          </Card>
        </Screen>
        <Footer />
      </>
    );
  }

  // DATA EXTRACT
  const { geocode, scores } = data;

  // -----------------------------------
  // UI
  // -----------------------------------
  return (
    <>
      <Head>
        <title>Yardwise — Soil Report</title>
        <meta
          name="description"
          content="View your custom lawn care plan and soil analysis. Get precise instructions on how to improve your grass based on your local environment."
        />
      </Head>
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
        </ScrollView>
      </Screen>
      <Footer />
    </>
  );
}
