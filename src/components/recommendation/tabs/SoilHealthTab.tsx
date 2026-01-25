import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import AffiliateProductCard from "../../UI/ProductCard";
import { Text } from "../../UI/Text";

import {
  interpretDrainage,
  interpretOrganicMatter,
  interpretRootDepth,
  interpretSlope,
  interpretTexture,
} from "../helpers/soilInterpretation";

export default function SoilHealthTab({ data }) {
  const soil = data?.scores?.soil;
  const factors = soil?.factors ?? {};

  const textureInfo = interpretTexture(factors.texture?.texture ?? null);
  const drainageInfo = interpretDrainage(factors.drainage?.drainage ?? null);
  const rootInfo = interpretRootDepth(factors.rootDepth?.depth_cm ?? null);
  const omInfo = interpretOrganicMatter(factors.organicMatter ?? {});
  const slopeInfo = interpretSlope(factors.slope?.percent ?? null);

  const affiliateCategories = data?.affiliate?.data?.categories ?? [];

  const soilConditionersCategory = affiliateCategories.find(
    (c) => c.intent === "soil_conditioners",
  );

  const soilConditionerProducts = soilConditionersCategory?.products ?? [];

  const phBalancingCategory = affiliateCategories.find(
    (c) => c.intent === "ph_balancing",
  );

  const phBalancingProducts = phBalancingCategory?.products ?? [];

  return (
    <View style={{ gap: spacing.md }}>
      {/* INTRO */}
      <Text muted>
        Your soil characteristics influence how water moves, how roots develop,
        and how resilient your lawn is to stress. The guidance below translates
        your soil data into practical considerations.
      </Text>

      {/* SOIL OVERVIEW */}
      <ReportSection title="Soil Overview">
        <Text muted>
          Your soil is best described as{" "}
          <Text style={{ fontWeight: "600" }}>{textureInfo.label}</Text> with{" "}
          <Text style={{ fontWeight: "600" }}>{drainageInfo.behavior}</Text> and{" "}
          <Text style={{ fontWeight: "600" }}>
            {rootInfo.class} rooting potential
          </Text>
          .
        </Text>
      </ReportSection>

      {/* HOW THE SOIL BEHAVES */}
      <ReportSection title="How Your Soil Behaves">
        {drainageInfo.behavior && (
          <Text muted>
            • Water movement is described as {drainageInfo.behavior}, which{" "}
            {drainageInfo.risk === "high"
              ? "may result in standing moisture after rainfall"
              : "generally avoids prolonged standing water when watered correctly"}
            .
          </Text>
        )}

        {rootInfo.message && <Text muted>• {rootInfo.message}</Text>}

        {textureInfo.implications?.includes("prone to compaction") && (
          <Text muted>
            • Fine-textured soils like this are prone to surface compaction,
            especially under repeated traffic.
          </Text>
        )}

        {slopeInfo.risk && (
          <Text muted>• Site slope suggests {slopeInfo.risk}.</Text>
        )}
      </ReportSection>

      {/* WHAT THIS ENABLES */}
      <ReportSection title="What This Soil Supports">
        {!rootInfo.limitation && (
          <Text muted>
            • Supports deep root development when watering is deep and
            infrequent.
          </Text>
        )}

        {drainageInfo.risk !== "high" && (
          <Text muted>
            • Compatible with most warm-season turf when irrigation timing is
            managed.
          </Text>
        )}

        {omInfo.confidence !== "estimated" && (
          <Text muted>
            • Organic inputs can steadily improve soil structure and nutrient
            cycling.
          </Text>
        )}
      </ReportSection>

      {/* LIMITATIONS & WATCH-OUTS */}
      <ReportSection title="What to Watch For">
        {rootInfo.limitation && (
          <Text muted>
            • Limited rooting depth increases sensitivity to heat and watering
            stress.
          </Text>
        )}

        {textureInfo.implications?.includes("prone to compaction") && (
          <Text muted>
            • Avoid mowing or heavy foot traffic when soil is wet to reduce
            compaction.
          </Text>
        )}

        {drainageInfo.risk === "moderate" && (
          <Text muted>
            • After heavy rainfall, allow soil to partially dry before
            irrigating again.
          </Text>
        )}
      </ReportSection>

      {soilConditionerProducts.length > 0 && (
        <ReportSection title="Products That Improve Soil Structure">
          {/* <Text muted style={{ marginBottom: spacing.sm }}>
            {soilConditionersCategory?.reason}
          </Text> */}

          <View style={{ gap: spacing.md }}>
            {soilConditionerProducts.map((product) => (
              <AffiliateProductCard key={product._id} product={product} />
            ))}
          </View>
        </ReportSection>
      )}

      {phBalancingProducts.length > 0 && (
        <ReportSection title="Products for Soil pH Adjustment">
          {/* <Text muted style={{ marginBottom: spacing.sm }}>
            {phBalancingCategory?.reason}
          </Text> */}

          <View style={{ gap: spacing.md }}>
            {phBalancingProducts.map((product) => (
              <AffiliateProductCard key={product._id} product={product} />
            ))}
          </View>
        </ReportSection>
      )}
    </View>
  );
}
