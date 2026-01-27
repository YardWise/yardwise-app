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

type FlowStep = "questions" | "building" | "results";

export default function RecommendationScreen() {
  // SAFELY READ PARAM (array or string)
  const params = useLocalSearchParams();
  const raw = Array.isArray(params.address)
    ? params.address[0]
    : params.address;

  // console.log("RecommendationScreen rendered with address:", raw);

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
    if (step === "building") {
      console.log("🚧 Entered building step with context:", context);
    }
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
            initialContext={context}
            onComplete={(finalContext) => {
              console.log("✅ Recommendation context ready:", finalContext);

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
