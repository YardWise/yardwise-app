import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

import {
  deriveGrassGuidance,
  interpretGrass,
} from "../helpers/grassInterpretation";

export default function GrassTab({ data, isPro, hasNearbySoilProfile }) {
  const grass = data?.recommendations?.grass;
  const soilFactors = data?.scores?.soil?.factors;

  const interp = interpretGrass(
    grass,
    soilFactors,
    isPro,
    hasNearbySoilProfile
  );

  const guidance = deriveGrassGuidance(interp);

  return (
    <View style={{ gap: spacing.xl }}>
      {/* INTRO */}
      <Text muted>
        You most likely have one of the common warm-season grasses listed below.
        The guidance here explains how to care for turf on your soil — not just
        which grass types are common.
      </Text>

      {/* COMMON GRASSES */}
      <ReportSection title="Common Turf Types in Similar Conditions">
        {guidance.commonGrasses.map((g) => (
          <Text key={g} muted>
            • {formatGrassName(g)}
          </Text>
        ))}
      </ReportSection>

      {/* CARE PROFILES */}
      <ReportSection title="How to Manage Turf on This Soil">
        {guidance.careProfiles.map((p) => (
          <View key={p.grass} style={{ marginBottom: spacing.md }}>
            <Text style={{ fontWeight: "600" }}>
              {formatGrassName(p.grass)}
            </Text>

            <Text muted>{p.careSummary}</Text>

            <Text muted>
              • Maintain a mowing height of at least{" "}
              {p.mowing.baseHeightInches} inches.
            </Text>

            <Text muted>
              • Increase mowing height by {p.mowing.heatAdjustmentInches} inch
              during peak heat.
            </Text>

            <Text muted>• {p.wateringNote}</Text>
          </View>
        ))}
      </ReportSection>

      {/* NEW TURF */}
      <ReportSection title="If Your Turf Is Less Than One Year Old">
        {guidance.newTurfGuidance.map((g, i) => (
          <Text key={i} muted>
            • {g}
          </Text>
        ))}
      </ReportSection>

      {/* AVOID */}
      {guidance.avoid.length > 0 && (
        <ReportSection title="Grasses to Avoid on This Soil">
          {guidance.avoid.map((a) => (
            <Text key={a.grass} muted>
              • {formatGrassName(a.grass)} — {a.reason}
            </Text>
          ))}
        </ReportSection>
      )}
    </View>
  );
}

function formatGrassName(value: string) {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
