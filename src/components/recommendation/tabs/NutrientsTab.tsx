import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";
import { resolveNutrientsCopy } from "../helpers/resolveNutrientsCopy";
import { capitalizeFirst } from "../helpers/textFormat";

export default function NutrientsTab({ data, isPro }) {
  const nutrients = data?.recommendations?.nutrients;
  if (!nutrients) return null;

  const { needs, warnings, notes, upgradeHint } =
    resolveNutrientsCopy({ nutrients, isPro });

  return (
    <View style={{ gap: spacing.xxl }}>
      {/* INTRO */}
      <Text muted>
        Nutrient recommendations focus on supporting turf health while reducing
        the risk of over-fertilization or long-term soil damage.
      </Text>

      {/* WHAT YOUR SOIL NEEDS */}
      {needs.length > 0 && (
        <ReportSection title="What Your Lawn Needs">
          {needs.map((item, idx) => (
            <Text key={idx} muted>
              • {capitalizeFirst(item)}
            </Text>
          ))}
        </ReportSection>
      )}

      {/* WARNINGS */}
      {warnings.length > 0 && (
        <ReportSection title="Use Caution">
          {warnings.map((item, idx) => (
            <Text key={idx} muted>
              • {capitalizeFirst(item)}
            </Text>
          ))}
        </ReportSection>
      )}

      {/* ADDITIONAL CONTEXT (PRO ONLY, DATA-GATED) */}
      {notes.length > 0 && (
        <ReportSection title="Why This Matters">
          {notes.map((note, idx) => (
            <Text key={idx} muted>
              — {capitalizeFirst(note)}
            </Text>
          ))}
        </ReportSection>
      )}

      {/* FREE → PRO UPGRADE */}
      {!isPro && upgradeHint && (
        <ReportSection title="Upgrade for Verified Nutrient Guidance">
          <Text muted>{capitalizeFirst(upgradeHint.message)}</Text>

          <View style={{ marginTop: spacing.xs }}>
            {upgradeHint.unlocks.map((u, idx) => (
              <Text key={idx} muted>
                • {capitalizeFirst(u)}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}
    </View>
  );
}
