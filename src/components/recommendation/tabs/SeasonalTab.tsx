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

type EngineSeasonal = {
  month?: string;
  season?: string;
  focus?: string;
  actions?: string[];
  avoid?: string[];
  notes?: string[];
  certainty?: string;
  source?: string;
};

export default function SeasonalTab({ data, isPro }) {
  const seasonal: EngineSeasonal | undefined = data?.recommendations?.seasonal;

  if (!seasonal) return null;

  const {
    month,
    season,
    focus,
    actions = [],
    avoid = [],
    notes = [],
    certainty,
    source,
  } = seasonal;

  return (
    <View style={{ gap: spacing.xl }}>
      {/* OVERVIEW */}
      <ReportSection title="Seasonal Overview">
        <Text style={{ fontWeight: "700" }}>
          {month && season
            ? `${month} • ${capitalize(season)}`
            : "Seasonal guidance"}
        </Text>

        {(focus || certainty || source) && (
          <Text muted style={{ marginTop: spacing.xs }}>
            {focus ? `Focus: ${focus}` : ""}
            {certainty ? ` • Certainty: ${certainty}` : ""}
            {source ? ` • Source: ${source}` : ""}
          </Text>
        )}

        <Text muted style={{ marginTop: spacing.sm }}>
          Seasonal guidance reflects how turf and soil typically behave during
          this part of the year, helping you avoid actions that cause long-term
          setbacks.
        </Text>

        {!isPro && (
          <Text muted style={{ marginTop: spacing.sm }}>
            Pro reports refine seasonal timing using verified soil behavior and
            grass-specific growth thresholds.
          </Text>
        )}
      </ReportSection>

      {/* WHAT TO EXPECT */}
      {actions.length > 0 && (
        <ReportSection title="What to Expect This Season">
          <Text muted style={{ marginBottom: spacing.sm }}>
            These activities are appropriate and low-risk right now.
          </Text>

          <View style={{ gap: spacing.sm }}>
            {actions.map((item, i) => {
              const locked = !isPro && i >= 2;

              return (
                <View
                  key={`action-${i}`}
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

      {/* WHAT TO AVOID */}
      {avoid.length > 0 && (
        <ReportSection title="Avoid This Season">
          <Text muted style={{ marginBottom: spacing.sm }}>
            These actions commonly cause damage or wasted effort during this
            period.
          </Text>

          <View style={{ gap: spacing.sm }}>
            {avoid.map((item, i) => {
              const locked = !isPro && i >= 2;

              return (
                <View
                  key={`avoid-${i}`}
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

      {/* SEASONAL CONTEXT */}
      {notes.length > 0 && (
        <ReportSection title="Seasonal Context">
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
    </View>
  );
}

function capitalize(value: string) {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}
