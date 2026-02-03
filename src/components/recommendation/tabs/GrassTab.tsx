import React from "react";
import { View } from "react-native";

import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import AffiliateProductCard from "../../UI/ProductCard";
import { Text } from "../../UI/Text";

/* ---------------- Blur Wrapper ---------------- */

function BlurredRow({
  blurred,
  children,
}: {
  blurred: boolean;
  children: React.ReactNode;
}) {
  if (!blurred) return <>{children}</>;
  return <View style={{ filter: "blur(6px)" as any }}>{children}</View>;
}

/* ---------------- Types ---------------- */

type Impact = "low" | "medium" | "high" | string;

type ActionItem = {
  title: string;
  why?: string | null;
  detail?: string | null;
  impact?: Impact | null;
};

type EngineGrass = {
  summary?: {
    headline?: string;
    confidence?: string;
    basis?: string[];
  };
  strategy?: {
    grass?: {
      type?: string;
      key?: string;
      status?: string;
      source?: string;
      userInput?: string;
    };
  };
  actions?: {
    doThisSeason?: ActionItem[];
    avoid?: ActionItem[];
  };
  care?: {
    mowing?: { baseHeightInches?: number; heatAdjustmentInches?: number };
    watering?: { note?: string };
    careSummary?: string;
  };
  careProfiles?: Array<{
    grass: string;
    careSummary?: string;
    mowing?: { baseHeightInches?: number; heatAdjustmentInches?: number };
    watering?: { note?: string };
    seasonalCare?: Record<
      string,
      { do?: string[]; avoid?: string[]; notes?: string }
    >;
  }>;
  certainty?: string;
  source?: string;
};

export default function GrassTab({ data, isPro, hasNearbySoilProfile }) {
  const grass: EngineGrass | undefined = data?.recommendations?.grass;
  if (!grass) return null;

  const season = data?.recommendations?.seasonal?.season;
  const grassKey = grass?.strategy?.grass?.key;

  const primaryCareProfile = (grass?.careProfiles ?? []).find(
    (p) => p.grass === grassKey,
  );

  const seasonalCare =
    season && primaryCareProfile?.seasonalCare
      ? primaryCareProfile.seasonalCare[String(season)]
      : undefined;

  const doThisSeason = grass?.actions?.doThisSeason ?? [];
  const avoid = grass?.actions?.avoid ?? [];

  const headline = grass?.summary?.headline;
  const confidence = grass?.summary?.confidence;
  const grassName = grass?.strategy?.grass?.type;

  const careSummary =
    grass?.care?.careSummary ?? primaryCareProfile?.careSummary;

  const mowing = grass?.care?.mowing ?? primaryCareProfile?.mowing;
  const wateringNote =
    grass?.care?.watering?.note ?? primaryCareProfile?.watering?.note;

  const affiliateCategories = data?.affiliate?.data?.categories ?? [];
  const turfProducts =
    affiliateCategories.find((c) => (c?.products?.length ?? 0) > 0)?.products ??
    [];

  return (
    <View style={{ gap: spacing.xl }}>
      {/* SUMMARY */}
      <ReportSection title="Grass & Turf Summary">
        <Text style={{ fontWeight: "700" }}>
          {headline ??
            (grassName ? `Your lawn matches ${grassName}` : "Grass guidance")}
        </Text>

        {(confidence || grass?.certainty || grass?.source) && (
          <Text muted>
            Confidence: {confidence ?? "—"}
            {grass?.certainty ? ` • Certainty: ${grass.certainty}` : ""}
            {grass?.source ? ` • Source: ${grass.source}` : ""}
          </Text>
        )}

        {!isPro && hasNearbySoilProfile && (
          <Text muted style={{ marginTop: spacing.sm }}>
            Grass-specific actions are based on nearby conditions and typical
            turf behavior.
          </Text>
        )}
      </ReportSection>

      {/* CARE SNAPSHOT */}
      <ReportSection title="Care Snapshot">
        {careSummary && <Text muted>{careSummary}</Text>}

        {mowing?.baseHeightInches != null && (
          <Text muted style={{ marginTop: spacing.sm }}>
            • Mowing height: {mowing.baseHeightInches} in
            {mowing?.heatAdjustmentInches != null
              ? ` (raise by ${mowing.heatAdjustmentInches} in peak heat)`
              : ""}
          </Text>
        )}

        {wateringNote && <Text muted>• {wateringNote}</Text>}
      </ReportSection>

      {/* WHAT TO DO */}
      {doThisSeason.length > 0 && (
        <ReportSection title="What to Do">
          <Text style={{ fontWeight: "600" }}>This season</Text>

          {doThisSeason.map((a, i) => {
            const locked = !isPro && i >= 2;

            return (
              <View key={i} style={{ flexDirection: "row", gap: spacing.xs }}>
                {locked && <Text muted>🔒</Text>}
                <BlurredRow blurred={locked}>
                  <ActionRow item={a} />
                </BlurredRow>
              </View>
            );
          })}
        </ReportSection>
      )}

      {/* AVOID */}
      {avoid.length > 0 && (
        <ReportSection title="Avoid Right Now">
          {avoid.map((a, i) => {
            const locked = !isPro && i >= 2;

            return (
              <View key={i} style={{ flexDirection: "row", gap: spacing.xs }}>
                {locked && <Text muted>🔒</Text>}
                <BlurredRow blurred={locked}>
                  <ActionRow item={a} bullet="⚠" />
                </BlurredRow>
              </View>
            );
          })}
        </ReportSection>
      )}

      {/* SEASONAL PLAYBOOK */}
      {seasonalCare && (
        <ReportSection
          title={`Seasonal Playbook (${capitalize(String(season))})`}
        >
          {seasonalCare.do && (
            <View style={{ marginBottom: spacing.md }}>
              <Text style={{ fontWeight: "600" }}>Focus on</Text>

              {seasonalCare.do.map((x, i) => (
                <View key={i} style={{ flexDirection: "row", gap: spacing.xs }}>
                  {!isPro && <Text muted>🔒</Text>}
                  <BlurredRow blurred={!isPro}>
                    <Text muted>• {x}</Text>
                  </BlurredRow>
                </View>
              ))}
            </View>
          )}

          {seasonalCare.avoid && (
            <View style={{ marginBottom: spacing.md }}>
              <Text style={{ fontWeight: "600" }}>Avoid</Text>

              {seasonalCare.avoid.map((x, i) => (
                <View key={i} style={{ flexDirection: "row", gap: spacing.xs }}>
                  {!isPro && <Text muted>🔒</Text>}
                  <BlurredRow blurred={!isPro}>
                    <Text muted>• {x}</Text>
                  </BlurredRow>
                </View>
              ))}
            </View>
          )}

          {seasonalCare.notes && (
            <View style={{ flexDirection: "row", gap: spacing.xs }}>
              {!isPro && <Text muted>🔒</Text>}
              <BlurredRow blurred={!isPro}>
                <Text muted>{seasonalCare.notes}</Text>
              </BlurredRow>
            </View>
          )}
        </ReportSection>
      )}

      {/* PRODUCTS */}
      {turfProducts.length > 0 && (
        <ReportSection title="Helpful Products">
          <View style={{ gap: spacing.md }}>
            {turfProducts.map((product) => (
              <AffiliateProductCard key={product._id} product={product} />
            ))}
          </View>
        </ReportSection>
      )}
    </View>
  );
}

/* ---------------- Components ---------------- */

function ActionRow({
  item,
  bullet = "•",
}: {
  item: ActionItem;
  bullet?: string;
}) {
  const impact = item?.impact ? String(item.impact) : null;

  return (
    <View style={{ gap: 2 }}>
      <Text muted>
        {bullet} {item.title}
        {impact ? ` (${impact})` : ""}
      </Text>
      {item.detail && <Text muted>{item.detail}</Text>}
      {item.why && <Text muted>Why: {item.why}</Text>}
    </View>
  );
}

function capitalize(value: string) {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
}
