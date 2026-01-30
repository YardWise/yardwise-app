import React from "react";
import { View } from "react-native";

import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

type EngineMaintenance = {
  climate?: string;
  month?: string;
  actions?: string[];
  avoid?: string[];
  notes?: string[];
  certainty?: string;
  source?: string;
};

export default function MaintenanceTab({ data, isPro }) {
  const maintenance: EngineMaintenance | undefined =
    data?.recommendations?.maintenance;

  if (!maintenance) return null;

  const {
    climate,
    month,
    actions = [],
    avoid = [],
    notes = [],
    certainty,
    source,
  } = maintenance;

  return (
    <View style={{ gap: spacing.xl }}>
      {/* OVERVIEW */}
      <ReportSection title="Maintenance Overview">
        <Text style={{ fontWeight: "700" }}>
          {month
            ? `Maintenance guidance for ${month}`
            : "Maintenance guidance"}
        </Text>

        {(climate || certainty || source) && (
          <Text muted style={{ marginTop: spacing.xs }}>
            {climate ? `Climate: ${climate}` : ""}
            {certainty ? ` • Certainty: ${certainty}` : ""}
            {source ? ` • Source: ${source}` : ""}
          </Text>
        )}

        <Text muted style={{ marginTop: spacing.sm }}>
          Maintenance guidance focuses on protecting turf health and
          preventing avoidable damage under current conditions.
        </Text>

        {!isPro && (
          <Text muted style={{ marginTop: spacing.sm }}>
            Pro reports refine maintenance timing using verified soil
            behavior and seasonal transitions.
          </Text>
        )}
      </ReportSection>

      {/* WHAT TO DO */}
      {actions.length > 0 && (
        <ReportSection title="Recommended Actions">
          <Text muted style={{ marginBottom: spacing.sm }}>
            These actions help preserve lawn health without forcing
            growth.
          </Text>

          <View style={{ gap: spacing.sm }}>
            {actions.map((item, i) => (
              <Text key={`action-${i}`} muted>
                • {item}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}

      {/* WHAT TO AVOID */}
      {avoid.length > 0 && (
        <ReportSection title="Avoid Right Now">
          <Text muted style={{ marginBottom: spacing.sm }}>
            These activities commonly cause damage or setbacks during
            this period.
          </Text>

          <View style={{ gap: spacing.sm }}>
            {avoid.map((item, i) => (
              <Text key={`avoid-${i}`} muted>
                ⚠ {item}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}

      {/* CONTEXT NOTES */}
      {notes.length > 0 && (
        <ReportSection title="Why This Matters">
          <View style={{ gap: spacing.sm }}>
            {notes.map((note, i) => (
              <Text key={`note-${i}`} muted>
                • {note}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}
    </View>
  );
}
