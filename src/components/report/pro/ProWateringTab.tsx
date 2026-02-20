import React from "react";
import { View } from "react-native";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

type ActionItem = {
  title: string;
  why?: string | null;
  detail?: string | null;
  impact?: string | null;
};

function ActionRow({
  item,
  bullet = "•",
}: {
  item: ActionItem;
  bullet?: string;
}) {
  return (
    <View style={{ gap: 2 }}>
      <Text muted>
        {bullet} {item.title}
        {item.impact ? ` (${item.impact} impact)` : ""}
      </Text>
      {item.detail && (
        <Text muted style={{ paddingLeft: 14 }}>
          {item.detail}
        </Text>
      )}
      {item.why && (
        <Text muted style={{ paddingLeft: 14 }}>
          Why: {item.why}
        </Text>
      )}
    </View>
  );
}

export default function ProWateringTab({ data }) {
  const watering = data?.recommendations?.watering;
  if (!watering) return null;

  const doNow: ActionItem[] = watering.actions?.doNow ?? [];
  const doThisSeason: ActionItem[] = watering.actions?.doThisSeason ?? [];
  const avoid: ActionItem[] = watering.actions?.avoid ?? [];
  const summary = watering.summary ?? {};

  return (
    <View style={{ gap: spacing.md }}>
      <ReportSection title="Watering Overview">
        {summary.headline && (
          <Text style={{ fontWeight: "700" }}>{summary.headline}</Text>
        )}
        {summary.dominantRisk && (
          <Text muted style={{ marginTop: spacing.xs }}>
            Primary concern: {summary.dominantRisk}
            {summary.riskLevel ? ` (${summary.riskLevel} risk)` : ""}
          </Text>
        )}
        {summary.explanation && (
          <Text muted style={{ marginTop: spacing.sm }}>
            {summary.explanation}
          </Text>
        )}
      </ReportSection>

      {(doNow.length > 0 || doThisSeason.length > 0) && (
        <ReportSection title="Recommended Actions">
          {doNow.length > 0 && (
            <View style={{ marginBottom: spacing.md, gap: spacing.sm }}>
              <Text style={{ fontWeight: "600" }}>Do now</Text>
              {doNow.map((a, i) => (
                <ActionRow key={i} item={a} />
              ))}
            </View>
          )}
          {doThisSeason.length > 0 && (
            <View style={{ gap: spacing.sm }}>
              <Text style={{ fontWeight: "600" }}>This season</Text>
              {doThisSeason.map((a, i) => (
                <ActionRow key={i} item={a} />
              ))}
            </View>
          )}
        </ReportSection>
      )}

      {avoid.length > 0 && (
        <ReportSection title="Avoid Right Now">
          <View style={{ gap: spacing.sm }}>
            {avoid.map((a, i) => (
              <ActionRow key={i} item={a} bullet="⚠" />
            ))}
          </View>
        </ReportSection>
      )}

      <ReportSection title="Watering Schedule">
        {watering.schedule ? (
          <Text muted>A schedule is available and tailored to your lawn.</Text>
        ) : (
          <Text muted>
            No fixed schedule is recommended right now. Water only in response
            to real dryness, not the calendar.
          </Text>
        )}
      </ReportSection>
    </View>
  );
}
