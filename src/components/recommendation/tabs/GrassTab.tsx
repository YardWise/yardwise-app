import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import AffiliateProductCard from "../../UI/ProductCard";
import { Text } from "../../UI/Text";

export default function GrassTab({ data, isPro }) {
  const grass = data?.recommendations?.grass;
  if (!grass) return null;

  const affiliateCategories = data?.affiliate?.data?.categories ?? [];

  const rootDevCategory = affiliateCategories.find(
    (c) => c.intent === "root_development",
  );

  const rootDevProducts = rootDevCategory?.products ?? [];

  return (
    <View style={{ gap: spacing.xl }}>
      {/* INTRO */}
      <Text muted>
        Based on climate and soil behavior, lawns in your area are most commonly
        one of the grass types below. Guidance focuses on how turf behaves on
        your soil — not just species names.
      </Text>

      {/* COMMON GRASSES */}
      <ReportSection title="Common Turf Types in Similar Conditions">
        {grass.common.map((g) => (
          <Text key={g} muted>
            • {formatGrassName(g)}
          </Text>
        ))}
      </ReportSection>

      {/* CARE PROFILES */}
      <ReportSection title="Turf Care Guidance">
        {grass.careProfiles.map((p) => (
          <View key={p.grass} style={{ marginBottom: spacing.md }}>
            <Text style={{ fontWeight: "600" }}>{p.displayName}</Text>

            <Text muted>{p.careSummary}</Text>

            <Text muted>
              • Mowing height: {p.mowing.baseHeightInches} inches
            </Text>

            <Text muted>
              • Increase mowing height by {p.mowing.heatAdjustmentInches} inch
              during peak heat
            </Text>

            <Text muted>• {p.watering.note}</Text>
          </View>
        ))}
      </ReportSection>

      {/* NEW TURF */}
      <ReportSection title="If Your Turf Is Newly Installed">
        {grass.newTurfGuidance.map((g, i) => (
          <Text key={i} muted>
            • {g}
          </Text>
        ))}
      </ReportSection>

      {/* AVOID */}
      {grass.avoid?.length > 0 && (
        <ReportSection title="Grasses to Avoid on This Soil">
          {grass.avoid.map((a) => (
            <Text key={a.grass} muted>
              • {a.displayName} — {a.reason}
            </Text>
          ))}
        </ReportSection>
      )}

      {/* NOTES */}
      {grass.notes?.length > 0 && (
        <ReportSection title="Additional Context">
          {grass.notes.map((n, i) => (
            <Text key={i} muted>
              • {n}
            </Text>
          ))}
        </ReportSection>
      )}

      {/* FREE → PRO UPGRADE */}
      {/* {!isPro && grass.upgradeHint && (
        <ReportSection title="Upgrade for Higher Confidence">
          <Text muted>{grass.upgradeHint.message}</Text>

          {grass.upgradeHint.unlocks.map((u, i) => (
            <Text key={i} muted>
              • {u}
            </Text>
          ))}
        </ReportSection>
      )} */}

      {rootDevProducts.length > 0 && (
        <ReportSection title="Products That Help Reduce Turf Stress">
          {/* <Text muted style={{ marginBottom: spacing.sm }}>
            {rootDevCategory?.reason}
          </Text> */}

          <View style={{ gap: spacing.md }}>
            {rootDevProducts.map((product) => (
              <AffiliateProductCard key={product._id} product={product} />
            ))}
          </View>
        </ReportSection>
      )}
    </View>
  );
}

function formatGrassName(value: string) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
