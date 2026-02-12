// app/recommendation.tsx
import { router, useLocalSearchParams } from "expo-router";
import Head from "expo-router/head";
import React, { useEffect, useMemo, useRef, useState } from "react";

import { trackEvent } from "../src/services/analytics";
import { trackMetaEvent } from "../src/services/analytics/meta";

import Footer from "../src/components/Layout/Footer";
import Screen from "../src/components/Layout/Screen";
import AppLoader from "../src/components/UI/AppLoader";
import { ConfirmModal } from "../src/components/UI/ConfirmModal";

import QuestionController from "../src/components/recommendation/questions/QuestionController";
import type { RecommendationContext } from "../src/components/recommendation/questions/types";

import type { RecommendationResponse } from "../src/services/api";
import { fetchRecommendation } from "../src/services/api";

import { saveAccountReport } from "../src/services/accountApi";
import { saveCachedRecommendation } from "../src/services/recommendationCache";

import CTASection from "../src/components/recommendation/FullReportCTA";
import RecommendationHeader from "../src/components/recommendation/RecommendationHeader";
import RecommendationTabs from "../src/components/recommendation/RecommendationTabs";
import Divider from "../src/components/recommendation/seperator";
import TrustSection from "../src/components/recommendation/TrustSection";

type FlowStep = "questions" | "building" | "results";

export default function RecommendationScreen() {
  const params = useLocalSearchParams();
  const raw = Array.isArray(params.address)
    ? params.address[0]
    : params.address;

  const [recommendationId] = useState(() => `rec_${Date.now().toString(36)}`);

  const [step, setStep] = useState<FlowStep>("questions");
  const [context, setContext] = useState<RecommendationContext>({
    address: raw as string,
  });

  const [data, setData] = useState<RecommendationResponse | null>(null);

  // This becomes true ONLY when saveAccountReport fails
  const [shouldPromptAuth, setShouldPromptAuth] = useState(false);

  // Modal is allowed to show ONLY after we are in results
  const authModalVisible = useMemo(
    () => step === "results" && shouldPromptAuth,
    [step, shouldPromptAuth],
  );

  const hasTrackedCompletion = useRef(false);

  useEffect(() => {
    if (!raw) router.replace("/");
  }, [raw]);

  useEffect(() => {
    if (step !== "building") return;

    let cancelled = false;

    async function run() {
      try {
        // console.log("📡 [Recommendation] Sending payload:", context);

        const result = await fetchRecommendation({
          address: context.address,
          lawnStage: context.lawnStage,
          grassType: context.grassType,
          primaryGoal: context.primaryGoal,
          priorities: context.priorities,
          timeHorizon: context.timeHorizon,
        });

        if (cancelled) return;

        // console.log("✅ [Recommendation] Engine result received");

        // 1) Cache locally (write-only)
        // console.log("💾 [Cache] Saving recommendation to local cache");
        await saveCachedRecommendation({
          recommendationId,
          createdAt: Date.now(),
          expiresAt: Date.now() + 1000 * 60 * 60 * 24,
          address: context.address,
          payload: result,
        });
        // console.log("✅ [Cache] Recommendation cached");

        // 2) Attempt save to account (auth probe)
        try {
          console.log("👤 [Account] Attempting to save report");
          await saveAccountReport({
            addressKey: context.address,
            report: result,
          });
          console.log("✅ [Account] Report saved to account");

          // Ensure prompt is off on success
          if (!cancelled) setShouldPromptAuth(false);
        } catch (err) {
          console.warn("🔒 [Account] Save failed — will prompt auth", err);

          // IMPORTANT: don't show modal yet; we show it only in results step
          if (!cancelled) setShouldPromptAuth(true);
        }

        // Move to results LAST, so modal can't appear before results
        setData(result);
        setStep("results");
      } catch (err) {
        console.error("❌ [Recommendation] Fetch failed:", err);
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [step]);

  useEffect(() => {
    if (step !== "results" || !data || hasTrackedCompletion.current) return;

    trackEvent("recommendation_completed", {
      recommendation_id: recommendationId,
      address: context.address,
      lawn_stage: context.lawnStage,
      grass_type: context.grassType,
      primary_goal: context.primaryGoal,
      time_horizon: context.timeHorizon,
    });

    trackMetaEvent("ViewContent", {
      content_name: "Lawn Recommendation",
      content_category: "Soil Report",
    });

    hasTrackedCompletion.current = true;
  }, [step, data]);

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
              console.log("🧭 [Flow] Questions complete → building");
              setShouldPromptAuth(false); // reset any prior prompt
              setContext(finalContext);
              setStep("building");
            }}
          />
        )}

        {step === "building" && (
          <AppLoader message="Building your recommendation…" />
        )}

        {step === "results" && data && (
          <>
            <RecommendationHeader />
            <RecommendationTabs data={data} />
            <Divider />
            <TrustSection data={data} />
            <CTASection
              onPress={() => {
                router.push("/login");
              }}
            />
          </>
        )}
      </Screen>

      {/* NOTE: many RN modals use `visible`, not `open` */}
      <ConfirmModal
        visible={authModalVisible}
        title="Save your lawn report"
        message="Create a free account to save this report and access it anytime."
        confirmLabel="Create account"
        cancelLabel="Not now"
        onConfirm={() => {
          console.log("➡️ [Auth Prompt] User chose to create account");
          setShouldPromptAuth(false);
          router.push("/login");
        }}
        onCancel={() => {
          console.log("⏸️ [Auth Prompt] User dismissed prompt");
          setShouldPromptAuth(false);
        }}
      />

      <Footer />
    </>
  );
}
