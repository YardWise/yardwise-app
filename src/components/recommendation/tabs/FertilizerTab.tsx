import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";
import { resolveFertilizerCopy } from "../helpers/resolveFertilizerCopy";
import { capitalizeFirst } from "../helpers/textFormat";

export default function FertilizerTab({ data }) {
  const fertilizer = data?.recommendations?.fertilizer;
  if (!fertilizer) return null;

  const {
    currentActions,
    upcomingActions,
    warnings,
    avoid,
    notes,
    productHints,
  } = resolveFertilizerCopy({ fertilizer });

  return (
    <View style={{ gap: spacing.xxl }}>
      {/* INTRO */}
      <Text muted>
        Fertilizer recommendations are based on current turf growth, soil
        conditions, and seasonal timing. Applying fertilizer at the wrong time
        can cause long-term damage or wasted inputs.
      </Text>

      {/* CURRENT STATUS */}
      {currentActions.length === 0 && (
        <ReportSection title="Current Fertilizer Guidance">
          <Text muted>
            No fertilizer applications are recommended at this time.
          </Text>
        </ReportSection>
      )}

      {currentActions.length > 0 && (
        <ReportSection title="What To Do Now">
          {currentActions.map((item, idx) => (
            <Text key={idx} muted>
              • {capitalizeFirst(item)}
            </Text>
          ))}
        </ReportSection>
      )}

      {/* UPCOMING */}
      {upcomingActions.length > 0 && (
        <ReportSection title="What’s Coming Up">
          {upcomingActions.map((item, idx) => (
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

      {/* AVOID */}
      {avoid.length > 0 && (
        <ReportSection title="Avoid Right Now">
          {avoid.map((item, idx) => (
            <Text key={idx} muted>
              • {capitalizeFirst(item)}
            </Text>
          ))}
        </ReportSection>
      )}

      {/* PRODUCT GUIDANCE */}
      {productHints.length > 0 && (
        <ReportSection title="Appropriate Fertilizer Types">
          {productHints.map((p, idx) => (
            <View key={idx} style={{ marginBottom: spacing.xs }}>
              <Text style={{ fontWeight: "600" }}>
                {capitalizeFirst(p.category.replace(/_/g, " "))}
              </Text>
              <Text muted>{capitalizeFirst(p.description)}</Text>
            </View>
          ))}
        </ReportSection>
      )}

      {/* PRO CONTEXT */}
      {notes.length > 0 && (
        <ReportSection title="Why These Limits Matter">
          {notes.map((note, idx) => (
            <Text key={idx} muted>
              — {capitalizeFirst(note)}
            </Text>
          ))}
        </ReportSection>
      )}
    </View>
  );
}
