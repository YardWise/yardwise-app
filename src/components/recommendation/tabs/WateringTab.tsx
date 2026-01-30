import React from "react";
import { View } from "react-native";

import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../../report/ReportSection";
import { Text } from "../../UI/Text";

type Impact = "low" | "medium" | "high" | string;

type ActionItem = {
  title: string;
  why?: string | null;
  detail?: string | null;
  impact?: Impact | null;
};

type EngineWatering = {
  summary?: {
    headline?: string;
    dominantRisk?: string;
    riskLevel?: string;
    explanation?: string;
  };
  actions?: {
    doNow?: ActionItem[];
    doThisSeason?: ActionItem[];
    avoid?: ActionItem[];
  };
  schedule?: any | null;
  dominantRisk?: {
    type?: string;
    severity?: string;
    explanation?: string;
  };
};

export default function WateringTab({ data, isPro }) {
  const watering: EngineWatering | undefined =
    data?.recommendations?.watering;

  if (!watering) return null;

  const doNow = watering?.actions?.doNow ?? [];
  const doThisSeason = watering?.actions?.doThisSeason ?? [];
  const avoid = watering?.actions?.avoid ?? [];

  const headline =
    watering?.summary?.headline ?? "Watering guidance";
  const dominantRisk =
    watering?.summary?.dominantRisk ??
    watering?.dominantRisk?.type;
  const riskLevel =
    watering?.summary?.riskLevel ??
    watering?.dominantRisk?.severity;
  const explanation =
    watering?.summary?.explanation ??
    watering?.dominantRisk?.explanation;

  return (
    <View style={{ gap: spacing.xl }}>
      {/* SUMMARY */}
      <ReportSection title="Watering Overview">
        <Text style={{ fontWeight: "700" }}>{headline}</Text>

        {(dominantRisk || riskLevel) && (
          <Text muted style={{ marginTop: spacing.xs }}>
            Dominant risk: {dominantRisk ?? "—"}
            {riskLevel ? ` • Risk level: ${riskLevel}` : ""}
          </Text>
        )}

        {explanation && (
          <Text muted style={{ marginTop: spacing.sm }}>
            {explanation}
          </Text>
        )}

        {!isPro && (
          <Text muted style={{ marginTop: spacing.sm }}>
            Watering guidance is behavior-based. Pro reports unlock
            verified schedules tuned to soil intake and turf demand.
          </Text>
        )}
      </ReportSection>

      {/* WHAT TO DO */}
      {(doNow.length > 0 || doThisSeason.length > 0) && (
        <ReportSection title="What to Do">
          {doNow.length > 0 && (
            <View style={{ marginBottom: spacing.md, gap: spacing.sm }}>
              <Text style={{ fontWeight: "600" }}>Do now</Text>
              {doNow.map((a, i) => (
                <ActionRow key={`now-${i}`} item={a} />
              ))}
            </View>
          )}

          {doThisSeason.length > 0 && (
            <View style={{ gap: spacing.sm }}>
              <Text style={{ fontWeight: "600" }}>This season</Text>
              {doThisSeason.map((a, i) => (
                <ActionRow key={`season-${i}`} item={a} />
              ))}
            </View>
          )}
        </ReportSection>
      )}

      {/* WHAT TO AVOID */}
      {avoid.length > 0 && (
        <ReportSection title="Avoid Right Now">
          <Text muted style={{ marginBottom: spacing.sm }}>
            These habits commonly cause turf decline under your
            current conditions.
          </Text>

          <View style={{ gap: spacing.sm }}>
            {avoid.map((a, i) => (
              <ActionRow key={`avoid-${i}`} item={a} bullet="⚠" />
            ))}
          </View>
        </ReportSection>
      )}

      {/* SCHEDULE STATUS */}
      <ReportSection title="Watering Schedule">
        {watering?.schedule ? (
          <Text muted>
            A schedule is available and tailored to your lawn.
          </Text>
        ) : (
          <Text muted>
            No fixed schedule is recommended right now. Water only
            in response to real dryness, not the calendar.
          </Text>
        )}

        {!isPro && (
          <Text muted style={{ marginTop: spacing.sm }}>
            Pro reports generate verified watering windows based on
            soil intake rate, root depth, and seasonal demand.
          </Text>
        )}
      </ReportSection>
    </View>
  );
}

function ActionRow({
  item,
  bullet = "•",
}: {
  item: ActionItem;
  bullet?: string;
}) {
  const impact = item?.impact ? String(item.impact) : null;

  return (
    <View style={{ gap: 2 }}>
      <Text muted>
        {bullet} {item.title}
        {impact ? ` (${impact})` : ""}
      </Text>

      {item.detail && <Text muted>  {item.detail}</Text>}
      {item.why && <Text muted>  Why: {item.why}</Text>}
    </View>
  );
}
