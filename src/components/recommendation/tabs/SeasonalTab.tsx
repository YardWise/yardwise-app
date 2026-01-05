import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";
import { resolveSeasonalCopy } from "../helpers/resolveSeasonalCopy";
import { capitalizeFirst } from "../helpers/textFormat";

export default function SeasonalTab({ data, isPro }) {
  const seasonal = data?.recommendations?.seasonal;
  if (!seasonal) return null;

  const resolved = resolveSeasonalCopy({ seasonal, isPro });
  if (!resolved) return null;

  const { currentMonth, nextMonth, notes, upgradeHint } = resolved;

  return (
    <View style={{ gap: spacing.xxl }}>
      {/* INTRO */}
      <Text muted>
        This seasonal plan outlines what to focus on now and what to prepare for
        next, based on typical turf behavior and timing in your climate.
      </Text>

      {/* CURRENT MONTH */}
      <ReportSection title={`This Month: ${currentMonth.month}`}>
        <Text style={{ fontWeight: "600" }}>
          {capitalizeFirst(currentMonth.focus)}
        </Text>

        {currentMonth.actions.length > 0 && (
          <>
            <Text muted style={{ marginTop: spacing.sm }}>
              What to do:
            </Text>
            {currentMonth.actions.map((action, idx) => (
              <Text key={idx} muted>
                • {capitalizeFirst(action)}
              </Text>
            ))}
          </>
        )}

        {currentMonth.avoid.length > 0 && (
          <>
            <Text muted style={{ marginTop: spacing.sm }}>
              What to avoid:
            </Text>
            {currentMonth.avoid.map((item, idx) => (
              <Text key={idx} muted>
                • {capitalizeFirst(item)}
              </Text>
            ))}
          </>
        )}

        {currentMonth.notes.length > 0 && (
          <View style={{ marginTop: spacing.sm }}>
            {currentMonth.notes.map((note, idx) => (
              <Text key={idx} muted>
                — {capitalizeFirst(note)}
              </Text>
            ))}
          </View>
        )}
      </ReportSection>

      {/* NEXT MONTH */}
      <ReportSection title={`Coming Up: ${nextMonth.month}`}>
        <Text style={{ fontWeight: "600" }}>
          {capitalizeFirst(nextMonth.focus)}
        </Text>

        {nextMonth.actions.length > 0 && (
          <>
            <Text muted style={{ marginTop: spacing.sm }}>
              Prepare to:
            </Text>
            {nextMonth.actions.map((action, idx) => (
              <Text key={idx} muted>
                • {capitalizeFirst(action)}
              </Text>
            ))}
          </>
        )}

        {nextMonth.avoid.length > 0 && (
          <>
            <Text muted style={{ marginTop: spacing.sm }}>
              Continue to avoid:
            </Text>
            {nextMonth.avoid.map((item, idx) => (
              <Text key={idx} muted>
                • {capitalizeFirst(item)}
              </Text>
            ))}
          </>
        )}

        {nextMonth.notes.length > 0 && (
          <View style={{ marginTop: spacing.sm }}>
            {nextMonth.notes.map((note, idx) => (
              <Text key={idx} muted>
                — {capitalizeFirst(note)}
              </Text>
            ))}
          </View>
        )}
      </ReportSection>

      {/* ADDITIONAL CONTEXT (PRO ONLY, DATA-GATED) */}
      {notes.length > 0 && (
        <ReportSection title="Why Timing Matters">
          {notes.map((note, idx) => (
            <Text key={idx} muted>
              — {capitalizeFirst(note)}
            </Text>
          ))}
        </ReportSection>
      )}

      {/* FREE → PRO UPGRADE */}
      {!isPro && upgradeHint && (
        <ReportSection title="Upgrade for Full Seasonal Guidance">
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
