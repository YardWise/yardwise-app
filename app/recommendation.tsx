// app/recommendation.tsx
import { router, useLocalSearchParams } from "expo-router";
import Head from "expo-router/head";
import React, { useEffect, useState } from "react";
// import { useAuth } from "../src/auth/AuthContext";

import Footer from "../src/components/Layout/Footer";
import Screen from "../src/components/Layout/Screen";
import AppLoader from "../src/components/UI/AppLoader";
import { Text } from "../src/components/UI/Text";

import QuestionController from "../src/components/recommendation/questions/QuestionController";
import type { RecommendationContext } from "../src/components/recommendation/questions/types";

import { fetchRecommendation } from "../src/services/api";

type FlowStep = "questions" | "building" | "results";

export default function RecommendationScreen() {
  // SAFELY READ PARAM (array or string)
  const params = useLocalSearchParams();
  const raw = Array.isArray(params.address)
    ? params.address[0]
    : params.address;

  useEffect(() => {
    if (!raw) {
      router.replace("/");
    }
  }, [raw]);

  const [step, setStep] = useState<FlowStep>("questions");

  const [context, setContext] = useState<RecommendationContext>({
    address: raw as string,
  });

  const [data, setData] = useState<RecommendationResponse | null>(null);

  useEffect(() => {
    if (step !== "building") return;

    let cancelled = false;

    async function run() {
      try {
        console.log("📡 Sending recommendation payload:", context);

        const result = await fetchRecommendation({
          address: context.address,
          lawnStage: context.lawnStage,
          grassType: context.grassType,
          primaryGoal: context.primaryGoal,
          priorities: context.priorities,
          timeHorizon: context.timeHorizon,
        });

        if (cancelled) return;

        setData(result);
        setStep("results");
      } catch (err) {
        console.error("❌ Recommendation fetch failed:", err);
        // later: set error state + retry UI
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [step]);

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
        {step === "questions" && (
          <QuestionController
            address={context.address}
            onComplete={(finalContext) => {
              setContext(finalContext);
              setStep("building");
            }}
          />
        )}

        {step === "building" && (
          <AppLoader message="Building your recommendation…" />
        )}

        {step === "results" && data && <Text>Results go here</Text>}
      </Screen>
      <Footer />
    </>
  );
}
