import React from "react";
import { View } from "react-native";

import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import AffiliateProductCard from "../../UI/ProductCard";
import { Text } from "../../UI/Text";

// NOTE: This tab was refactored for Recommendation Engine 2.0.
// Engine 2.0 returns structured actions (doNow / doThisSeason / avoid),
// a confirmed grass strategy, and care profiles.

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
    doNow?: ActionItem[];
    doThisSeason?: ActionItem[];
    avoid?: ActionItem[];
  };
  care?: {
    mowing?: { baseHeightInches?: number; heatAdjustmentInches?: number };
    watering?: { strategy?: string; note?: string };
    careSummary?: string;
  };
  newTurfGuidance?: string[] | null;
  careProfiles?: Array<{
    grass: string;
    displayName: string;
    careSummary?: string;
    mowing?: { baseHeightInches?: number; heatAdjustmentInches?: number };
    watering?: { strategy?: string; note?: string };
    seasonalCare?: Record<
      string,
      { do?: string[]; avoid?: string[]; notes?: string }
    >;
  }>;
  dominantWateringStrategy?: string;
  wateringProfile?: { strategy?: string; sensitivity?: string };
  certainty?: string;
  source?: string;
};

export default function GrassTab({ data, isPro, hasNearbySoilProfile }) {
  const grass: EngineGrass | undefined = data?.recommendations?.grass;
  if (!grass) return null;

  const season = data?.recommendations?.seasonal?.season; // winter | spring | summer | fall
  const grassKey = grass?.strategy?.grass?.key;
  const primaryCareProfile = (grass?.careProfiles ?? []).find(
    (p) => p.grass === grassKey,
  );
  const seasonalCare = season
    ? primaryCareProfile?.seasonalCare?.[String(season)]
    : undefined;

  const doNow: ActionItem[] = grass?.actions?.doNow ?? [];
  const doThisSeason: ActionItem[] = grass?.actions?.doThisSeason ?? [];
  const avoid: ActionItem[] = grass?.actions?.avoid ?? [];

  const careSummary =
    grass?.care?.careSummary ?? primaryCareProfile?.careSummary ?? undefined;

  const mowing = grass?.care?.mowing ?? primaryCareProfile?.mowing;
  const wateringNote =
    grass?.care?.watering?.note ?? primaryCareProfile?.watering?.note;

  const headline = grass?.summary?.headline;
  const confidence = grass?.summary?.confidence;
  const grassName = grass?.strategy?.grass?.type;

  // Affiliate: prefer categories that help turf resilience (but fall back gracefully).
  const affiliateCategories = data?.affiliate?.data?.categories ?? [];
  const preferredAffiliateIntents = [
    "root_development",
    "stress_reduction",
    "soil_biology",
    "microbial_support",
    "compaction_relief",
    "moisture_management",
  ];
  const turfProductCategory =
    affiliateCategories.find((c) =>
      preferredAffiliateIntents.includes(String(c.intent)),
    ) ?? affiliateCategories.find((c) => (c?.products?.length ?? 0) > 0);
  const turfProducts = turfProductCategory?.products ?? [];

  return (
    <View style={{ gap: spacing.xl }}>
      {/* SUMMARY */}
      <ReportSection title="Grass & Turf Summary">
        {headline ? (
          <Text style={{ fontWeight: "700" }}>{headline}</Text>
        ) : grassName ? (
          <Text style={{ fontWeight: "700" }}>
            Your lawn matches {grassName}
          </Text>
        ) : (
          <Text style={{ fontWeight: "700" }}>Grass guidance</Text>
        )}

        {(confidence || grass?.certainty || grass?.source) && (
          <Text muted>
            Confidence: {confidence ?? "—"}
            {grass?.certainty ? ` • Certainty: ${grass.certainty}` : ""}
            {grass?.source ? ` • Source: ${grass.source}` : ""}
          </Text>
        )}

        {Array.isArray(grass?.summary?.basis) &&
          grass.summary!.basis!.length > 0 && (
            <View style={{ marginTop: spacing.sm }}>
              {grass.summary!.basis!.map((b, i) => (
                <Text key={i} muted>
                  • {b}
                </Text>
              ))}
            </View>
          )}

        {!isPro && hasNearbySoilProfile && (
          <Text muted style={{ marginTop: spacing.sm }}>
            Pro can verify your soil profile using nearby high-resolution
            matches, which can increase accuracy for turf and planting
            decisions.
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
              ? ` (raise by ${mowing.heatAdjustmentInches} in in peak heat)`
              : ""}
          </Text>
        )}

        {wateringNote && <Text muted>• {wateringNote}</Text>}
      </ReportSection>

      {/* WHAT TO DO */}
      {(doNow.length > 0 || doThisSeason.length > 0) && (
        <ReportSection title="What to Do">
          {doNow.length > 0 && (
            <View style={{ marginBottom: spacing.md, gap: spacing.sm }}>
              <Text style={{ fontWeight: "600" }}>Do now</Text>
              {doNow.map((a, i) => (
                <ActionRow key={`now-${i}`} item={a} />
              ))}
            </View>
          )}

          {doThisSeason.length > 0 && (
            <View style={{ gap: spacing.sm }}>
              <Text style={{ fontWeight: "600" }}>This season</Text>
              {doThisSeason.map((a, i) => (
                <ActionRow key={`season-${i}`} item={a} />
              ))}
            </View>
          )}
        </ReportSection>
      )}

      {/* WHAT TO AVOID */}
      {avoid.length > 0 && (
        <ReportSection title="Avoid Right Now">
          <Text muted style={{ marginBottom: spacing.sm }}>
            These are the most common mistakes that slow progress or create
            damage in your current conditions.
          </Text>
          <View style={{ gap: spacing.sm }}>
            {avoid.map((a, i) => (
              <ActionRow key={`avoid-${i}`} item={a} bullet="⚠" />
            ))}
          </View>
        </ReportSection>
      )}

      {/* SEASONAL PLAYBOOK (high value) */}
      {seasonalCare && (
        <ReportSection
          title={`Seasonal Playbook (${capitalize(String(season))})`}
        >
          {Array.isArray(seasonalCare.do) && seasonalCare.do.length > 0 && (
            <View style={{ marginBottom: spacing.md }}>
              <Text style={{ fontWeight: "600" }}>Focus on</Text>
              {seasonalCare.do.map((x, i) => (
                <Text key={`sc-do-${i}`} muted>
                  • {x}
                </Text>
              ))}
            </View>
          )}

          {Array.isArray(seasonalCare.avoid) &&
            seasonalCare.avoid.length > 0 && (
              <View style={{ marginBottom: spacing.md }}>
                <Text style={{ fontWeight: "600" }}>Avoid</Text>
                {seasonalCare.avoid.map((x, i) => (
                  <Text key={`sc-avoid-${i}`} muted>
                    • {x}
                  </Text>
                ))}
              </View>
            )}

          {seasonalCare.notes && <Text muted>{seasonalCare.notes}</Text>}
        </ReportSection>
      )}

      {/* NEW TURF */}
      {Array.isArray(grass?.newTurfGuidance) &&
        grass.newTurfGuidance.length > 0 && (
          <ReportSection title="If Your Turf Is Newly Installed">
            {grass.newTurfGuidance.map((g, i) => (
              <Text key={i} muted>
                • {g}
              </Text>
            ))}
          </ReportSection>
        )}

      {/* PRODUCTS */}
      {turfProducts.length > 0 && (
        <ReportSection title="Helpful Products">
          {turfProductCategory?.reason && (
            <Text muted style={{ marginBottom: spacing.sm }}>
              {turfProductCategory.reason}
            </Text>
          )}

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
      {item.detail && <Text muted> {item.detail}</Text>}
      {item.why && <Text muted> Why: {item.why}</Text>}
    </View>
  );
}

function capitalize(value: string) {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}
