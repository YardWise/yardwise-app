import React from "react";
import { View } from "react-native";

import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

type FertilizerPosture = "avoid" | "optional" | "recommended" | string;

type EngineFertilizer = {
  posture?: FertilizerPosture;
  actions?: string[];
  warnings?: string[];
  avoid?: string[];
  notes?: string[];
  productHints?: any[];
  certainty?: string;
  source?: string;
  upgradeHint?: {
    message?: string;
    unlocks?: string[];
  };
};

export default function FertilizerTab({ data, isPro }) {
  const fertilizer: EngineFertilizer | undefined =
    data?.recommendations?.fertilizer;

  if (!fertilizer) return null;

  const {
    posture = "avoid",
    actions = [],
    warnings = [],
    avoid = [],
    notes = [],
    productHints = [],
    certainty,
    source,
    upgradeHint,
  } = fertilizer;

  const postureLabel = resolvePostureLabel(posture);

  return (
    <View style={{ gap: spacing.xl }}>
      {/* OVERVIEW */}
      <ReportSection title="Fertilizer Guidance">
        <Text style={{ fontWeight: "700" }}>
          Fertilizer posture: {postureLabel}
        </Text>

        {(certainty || source) && (
          <Text muted style={{ marginTop: spacing.xs }}>
            {certainty ? `Certainty: ${certainty}` : ""}
            {source ? ` • Source: ${source}` : ""}
          </Text>
        )}

        <Text muted style={{ marginTop: spacing.sm }}>
          Fertilizer guidance is conservative by design. Applying fertilizer
          at the wrong time is one of the most common causes of turf damage.
        </Text>
      </ReportSection>

      {/* WARNINGS */}
      {warnings.length > 0 && (
        <ReportSection title="Warnings">
          <View style={{ gap: spacing.sm }}>
            {warnings.map((item, i) => (
              <Text key={`warn-${i}`} muted>
                ⚠ {item}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}

      {/* WHAT TO AVOID */}
      {avoid.length > 0 && (
        <ReportSection title="Avoid Right Now">
          <View style={{ gap: spacing.sm }}>
            {avoid.map((item, i) => (
              <Text key={`avoid-${i}`} muted>
                • {item}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}

      {/* RECOMMENDED ACTIONS (only if posture allows) */}
      {posture !== "avoid" && actions.length > 0 && (
        <ReportSection title="Recommended Actions">
          <View style={{ gap: spacing.sm }}>
            {actions.map((item, i) => (
              <Text key={`action-${i}`} muted>
                • {item}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}

      {/* NOTES */}
      {notes.length > 0 && (
        <ReportSection title="Important Notes">
          <View style={{ gap: spacing.sm }}>
            {notes.map((note, i) => (
              <Text key={`note-${i}`} muted>
                • {note}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}

      {/* PRODUCT HINTS (never shown when posture === avoid) */}
      {!isPro &&
        posture !== "avoid" &&
        Array.isArray(productHints) &&
        productHints.length > 0 && (
          <ReportSection title="Product Considerations">
            <Text muted>
              Product suggestions are conservative and generalized. Pro reports
              verify exact product type, timing, and rate.
            </Text>
          </ReportSection>
        )}

      {/* PRO UPGRADE */}
      {!isPro && upgradeHint && (
        <ReportSection title="Improve Accuracy">
          {upgradeHint.message && (
            <Text muted style={{ marginBottom: spacing.sm }}>
              {upgradeHint.message}
            </Text>
          )}

          {Array.isArray(upgradeHint.unlocks) &&
            upgradeHint.unlocks.length > 0 && (
              <View style={{ gap: spacing.sm }}>
                {upgradeHint.unlocks.map((item, i) => (
                  <Text key={`unlock-${i}`} muted>
                    • {item}
                  </Text>
                ))}
              </View>
            )}
        </ReportSection>
      )}
    </View>
  );
}

function resolvePostureLabel(posture: FertilizerPosture) {
  switch (posture) {
    case "recommended":
      return "Recommended";
    case "optional":
      return "Optional";
    case "avoid":
      return "Avoid";
    default:
      return posture;
  }
}
