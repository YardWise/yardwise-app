import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";
import { resolveWateringCopy } from "../helpers/resolveWateringCopy";
import { capitalizeFirst } from "../helpers/textFormat";

export default function WateringTab({ data, isPro }) {
  const watering = data?.recommendations?.watering;
  if (!watering) return null;

  const {
    recommended,
    avoid,
    notes,
    schedule,
  } = resolveWateringCopy({ watering, isPro });

  return (
    <View style={{ gap: spacing.xxl }}>
      {/* INTRO */}
      <Text muted>
        These watering instructions are tailored to how your soil and turf
        handle moisture, with the goal of improving root strength and long-term
        lawn resilience.
      </Text>

      {/* STRATEGY */}
      {watering.strategy && (
        <ReportSection title="Watering Strategy">
          <Text>
            <Text style={{ fontWeight: "600" }}>
              {capitalizeFirst(formatStrategy(watering.strategy))}
            </Text>{" "}
            watering is recommended for your lawn.
          </Text>
        </ReportSection>
      )}

      {/* WHAT TO DO */}
      {recommended.length > 0 && (
        <ReportSection title="What To Do">
          {recommended.map((item, idx) => (
            <Text key={idx} muted>
              • {capitalizeFirst(item)}
            </Text>
          ))}
        </ReportSection>
      )}

      {/* WHAT TO AVOID */}
      {avoid.length > 0 && (
        <ReportSection title="What To Avoid">
          {avoid.map((item, idx) => (
            <Text key={idx} muted>
              • {capitalizeFirst(item)}
            </Text>
          ))}
        </ReportSection>
      )}

      {/* WEEKLY SCHEDULE (PRO ONLY, DATA-GATED) */}
      {schedule && (
        <ReportSection title="Suggested Weekly Schedule">
          <Text muted>
            Aim for {schedule.frequencyPerWeek} watering days per week,
            totaling about {schedule.depthInchesPerWeek} inch of water.
          </Text>

          <View style={{ marginTop: spacing.sm }}>
            {schedule.daily.map((d, idx) => (
              <Text key={idx} muted>
                • {formatDay(d.dayIndex)}: {d.cycles} cycle
                {d.cycles > 1 ? "s" : ""} at {d.depthInchesPerCycle} inch
                {d.depthInchesPerCycle > 1 ? "es" : ""} per cycle
              </Text>
            ))}
          </View>
        </ReportSection>
      )}

      {/* ADDITIONAL CONTEXT (PRO ONLY, DATA-GATED) */}
      {notes.length > 0 && (
        <ReportSection title="Additional Context">
          {notes.map((note, idx) => (
            <Text key={idx} muted>
              — {capitalizeFirst(note)}
            </Text>
          ))}
        </ReportSection>
      )}

      {/* FREE → PRO UPGRADE */}
      {!isPro && watering.upgradeHint && (
        <ReportSection title="Upgrade for Smarter Watering">
          <Text muted>
            {capitalizeFirst(watering.upgradeHint.message)}
          </Text>

          <View style={{ marginTop: spacing.xs }}>
            {watering.upgradeHint.unlocks.map((u, idx) => (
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

/* ---------------- Helpers ---------------- */

function formatStrategy(value: string) {
  return value.replace(/_/g, ", ");
}

function formatDay(index: number) {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  return days[index] ?? "Scheduled Day";
}
