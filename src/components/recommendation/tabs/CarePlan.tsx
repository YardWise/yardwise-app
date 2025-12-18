import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

export default function CarePlanTab({ data }) {
  const maintenance = data?.recommendations?.maintenance;
  const schedule = maintenance?.schedule ?? {};

  // ---- Extract recurring care themes from schedule ----
  const themes = new Set<string>();

  Object.values(schedule).forEach((monthTasks: any) => {
    monthTasks.forEach((entry: any) => {
      if (!entry?.task) return;

      const task = entry.task.toLowerCase();

      if (task.includes("mow")) themes.add("Maintain regular mowing appropriate for your grass type");
      if (task.includes("water")) themes.add("Adjust watering based on weather and soil moisture");
      if (task.includes("fertil")) themes.add("Fertilize only during active growth periods");
      if (task.includes("weed")) themes.add("Monitor and spot-treat weeds rather than blanket treatments");
      if (task.includes("heat") || task.includes("stress"))
        themes.add("Reduce stress during extreme heat or drought");
      if (task.includes("drainage") || task.includes("standing water"))
        themes.add("Watch for drainage issues and avoid traffic on wet soil");
    });
  });

  const carePractices = Array.from(themes);

  return (
    <View style={{ gap: spacing.xl }}>

      {/* INTRO */}
      <Text muted>
        Your care plan reflects recurring practices observed across seasonal
        recommendations for your climate and soil conditions. These habits
        support long-term lawn health when applied consistently.
      </Text>

      {/* CORE PRACTICES */}
      <ReportSection title="Core Care Practices">
        {carePractices.length ? (
          carePractices.map((item, idx) => (
            <Text key={idx} muted>
              - {item}
            </Text>
          ))
        ) : (
          <Text muted>No care practices available.</Text>
        )}
      </ReportSection>

      {/* NOTES */}
      {maintenance?.notes?.length > 0 && (
        <ReportSection title="Additional Notes">
          {maintenance.notes.map((note: string, idx: number) => (
            <Text key={idx} muted>
              - {note}
            </Text>
          ))}
        </ReportSection>
      )}

      {/* PRO CONTEXT
      <Text muted>
        Monthly timing and climate-adjusted task scheduling are available in the
        full seasonal plan.
      </Text> */}

    </View>
  );
}
