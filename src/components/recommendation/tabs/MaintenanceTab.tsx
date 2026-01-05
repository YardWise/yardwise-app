import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";
import { resolveMaintenanceCopy } from "../helpers/resolveMaintenanceCopy";
import { capitalizeFirst } from "../helpers/textFormat";

export default function MaintenanceTab({ data, isPro }) {
  const maintenance = data?.recommendations?.maintenance;
  if (!maintenance) return null;

  const resolved = resolveMaintenanceCopy({ maintenance, isPro });
  if (!resolved) return null;

  const { currentMonth, nextMonth, notes } = resolved;

  return (
    <View style={{ gap: spacing.xxl }}>
      {/* INTRO */}
      <Text muted>
        This maintenance plan focuses on consistent execution and avoiding
        actions that cause long-term stress or damage to your lawn.
      </Text>

      {/* CURRENT MONTH */}
      <ReportSection title={`Maintenance This Month (${currentMonth.month})`}>
        {currentMonth.actions.length > 0 && (
          <>
            <Text muted style={{ marginBottom: spacing.xs }}>
              What to do:
            </Text>
            {currentMonth.actions.map((a, i) => (
              <Text key={i} muted>
                • {capitalizeFirst(a)}
              </Text>
            ))}
          </>
        )}

        {currentMonth.avoid.length > 0 && (
          <>
            <Text muted style={{ marginTop: spacing.sm }}>
              What to avoid:
            </Text>
            {currentMonth.avoid.map((a, i) => (
              <Text key={i} muted>
                • {capitalizeFirst(a)}
              </Text>
            ))}
          </>
        )}

        {currentMonth.notes.length > 0 && (
          <View style={{ marginTop: spacing.sm }}>
            {currentMonth.notes.map((n, i) => (
              <Text key={i} muted>
                — {capitalizeFirst(n)}
              </Text>
            ))}
          </View>
        )}
      </ReportSection>

      {/* NEXT MONTH */}
      <ReportSection title={`Prepare for ${nextMonth.month}`}>
        {nextMonth.actions.length > 0 && (
          <>
            <Text muted style={{ marginBottom: spacing.xs }}>
              Upcoming actions:
            </Text>
            {nextMonth.actions.map((a, i) => (
              <Text key={i} muted>
                • {capitalizeFirst(a)}
              </Text>
            ))}
          </>
        )}

        {nextMonth.avoid.length > 0 && (
          <>
            <Text muted style={{ marginTop: spacing.sm }}>
              Continue to avoid:
            </Text>
            {nextMonth.avoid.map((a, i) => (
              <Text key={i} muted>
                • {capitalizeFirst(a)}
              </Text>
            ))}
          </>
        )}

        {nextMonth.notes.length > 0 && (
          <View style={{ marginTop: spacing.sm }}>
            {nextMonth.notes.map((n, i) => (
              <Text key={i} muted>
                — {capitalizeFirst(n)}
              </Text>
            ))}
          </View>
        )}
      </ReportSection>

      {/* PRO CONTEXT */}
      {notes.length > 0 && (
        <ReportSection title="Why This Schedule Works">
          {notes.map((n, i) => (
            <Text key={i} muted>
              — {capitalizeFirst(n)}
            </Text>
          ))}
        </ReportSection>
      )}
    </View>
  );
}
