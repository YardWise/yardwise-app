import React from "react";
import { View } from "react-native";

import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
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

type EngineNutrients = {
  needs?: string[];
  warnings?: string[];
  notes?: string[];
  inferred?: {
    texture?: string;
    drainage?: string;
  };
  certainty?: string;
  source?: string;
  upgradeHint?: {
    message?: string;
    unlocks?: string[];
  };
};

export default function NutrientsTab({ data, isPro }) {
  const nutrients: EngineNutrients | undefined =
    data?.recommendations?.nutrients;

  if (!nutrients) return null;

  const {
    needs = [],
    warnings = [],
    notes = [],
    inferred,
    certainty,
    source,
    upgradeHint,
  } = nutrients;

  return (
    <View style={{ gap: spacing.xl }}>
      {/* OVERVIEW */}
      <ReportSection title="Nutrient Overview">
        <Text style={{ fontWeight: "700" }}>
          Nutrient guidance for current conditions
        </Text>

        {(certainty || source) && (
          <Text muted style={{ marginTop: spacing.xs }}>
            {certainty ? `Certainty: ${certainty}` : ""}
            {source ? ` • Source: ${source}` : ""}
          </Text>
        )}

        <Text muted style={{ marginTop: spacing.sm }}>
          Nutrient guidance reflects soil characteristics and turf behavior.
          Recommendations emphasize avoiding unnecessary or harmful inputs.
        </Text>

        {inferred && (
          <Text muted style={{ marginTop: spacing.sm }}>
            Inferred from soil texture
            {inferred.texture ? ` (${inferred.texture})` : ""}
            {inferred.drainage ? ` and drainage (${inferred.drainage})` : ""}.
          </Text>
        )}
      </ReportSection>

      {/* POTENTIAL NEEDS */}
      {needs.length > 0 && (
        <ReportSection title="Potential Needs">
          <Text muted style={{ marginBottom: spacing.sm }}>
            These needs are inferred from soil structure and behavior. They are
            optional and timing-dependent.
          </Text>

          <View style={{ gap: spacing.sm }}>
            {needs.map((item, i) => {
              const locked = !isPro && i >= 2;

              return (
                <View
                  key={`need-${i}`}
                  style={{ flexDirection: "row", gap: spacing.xs }}
                >
                  {locked && <Text muted>🔒</Text>}
                  <BlurredRow blurred={locked}>
                    <Text muted>• {item}</Text>
                  </BlurredRow>
                </View>
              );
            })}
          </View>
        </ReportSection>
      )}

      {/* WARNINGS */}
      {warnings.length > 0 && (
        <ReportSection title="Important Warnings">
          <Text muted style={{ marginBottom: spacing.sm }}>
            Applying nutrients incorrectly is a common cause of long-term lawn
            problems.
          </Text>

          <View style={{ gap: spacing.sm }}>
            {warnings.map((item, i) => {
              const locked = !isPro && i >= 2;

              return (
                <View
                  key={`warn-${i}`}
                  style={{ flexDirection: "row", gap: spacing.xs }}
                >
                  {locked && <Text muted>🔒</Text>}
                  <BlurredRow blurred={locked}>
                    <Text muted>⚠ {item}</Text>
                  </BlurredRow>
                </View>
              );
            })}
          </View>
        </ReportSection>
      )}

      {/* CONTEXT NOTES */}
      {notes.length > 0 && (
        <ReportSection title="Why Restraint Matters">
          <View style={{ gap: spacing.sm }}>
            {notes.map((note, i) => (
              <View
                key={`note-${i}`}
                style={{ flexDirection: "row", gap: spacing.xs }}
              >
                {!isPro && <Text muted>🔒</Text>}
                <BlurredRow blurred={!isPro}>
                  <Text muted>• {note}</Text>
                </BlurredRow>
              </View>
            ))}
          </View>
        </ReportSection>
      )}

      {/* PRO UPGRADE */}
      {!isPro && upgradeHint && (
        <ReportSection title="Get a Verified Nutrient Plan">
          {upgradeHint.message && (
            <Text muted style={{ marginBottom: spacing.sm }}>
              {upgradeHint.message}
            </Text>
          )}

          <Text muted style={{ marginBottom: spacing.sm }}>
            Fertilizer decisions should be based on verified soil chemistry and
            grass tolerance. A Pro report confirms exact nutrient needs before
            you invest or apply products.
          </Text>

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
