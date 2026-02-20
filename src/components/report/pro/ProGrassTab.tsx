import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

export default function ProGrassTab({ data }) {
  const grassNode = data?.strategy?.nodes?.grass;
  if (!grassNode) return null;

  const diag = grassNode.diagnostic ?? {};
  const exec = grassNode.execution ?? {};
  const careSummary = exec.care_summary ?? {};
  const transitionPlan = exec.transition_plan ?? null;
  const overseeding = exec.overseeding ?? null;
  const alternatives: any[] = diag.alternatives ?? [];

  return (
    <View style={{ gap: spacing.md }}>
      <ReportSection title="Grass Identification">
        <Text style={{ fontWeight: "700", fontSize: 16, marginBottom: spacing.xs }}>
          {diag.recommended_type ?? "—"}
        </Text>
        {diag.description && <Text muted>{diag.description}</Text>}
        {diag.source && (
          <Text muted style={{ marginTop: spacing.xs }}>
            Source: {humanizeSource(diag.source)}
          </Text>
        )}
        {diag.rationale && (
          <Text
            muted
            style={{ marginTop: spacing.sm, fontStyle: "italic" }}
          >
            {diag.rationale}
          </Text>
        )}
      </ReportSection>

      <ReportSection title="Care Summary">
        <View style={styles.careTable}>
          {careSummary.mowing_height && (
            <CareRow label="Mowing height" value={careSummary.mowing_height} />
          )}
          {careSummary.watering && (
            <CareRow label="Watering" value={careSummary.watering} />
          )}
        </View>
        {careSummary.notes && (
          <Text muted style={{ marginTop: spacing.sm }}>
            {careSummary.notes}
          </Text>
        )}
      </ReportSection>

      {alternatives.length > 0 && (
        <ReportSection title="Alternatives to Consider">
          <View style={{ gap: spacing.sm }}>
            {alternatives.map((alt, i) => (
              <View key={i} style={styles.alternativeCard}>
                <Text style={styles.altName}>{alt.type}</Text>
                {alt.note && (
                  <Text muted style={{ marginTop: 4, fontSize: 13 }}>
                    {alt.note}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </ReportSection>
      )}

      {transitionPlan && (
        <ReportSection title="Transition Plan">
          <View style={{ gap: spacing.xs }}>
            {transitionPlan.method && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Method: </Text>
                {transitionPlan.method}
              </Text>
            )}
            {transitionPlan.rate && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Rate: </Text>
                {transitionPlan.rate}
              </Text>
            )}
            {transitionPlan.best_timing && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Best timing: </Text>
                {transitionPlan.best_timing}
              </Text>
            )}
            {transitionPlan.mowing_delay && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>First mow: </Text>
                {transitionPlan.mowing_delay}
              </Text>
            )}
          </View>
          {transitionPlan.prep_steps?.length > 0 && (
            <View style={{ marginTop: spacing.sm, gap: spacing.xs }}>
              <Text style={{ fontWeight: "600" }}>Prep steps</Text>
              {transitionPlan.prep_steps.map((step: string, i: number) => (
                <Text key={i} muted>
                  • {step}
                </Text>
              ))}
            </View>
          )}
        </ReportSection>
      )}

      {overseeding && !overseeding.recommended && overseeding.notes?.length > 0 && (
        <ReportSection title="Overseeding">
          <View style={{ gap: spacing.xs }}>
            {overseeding.notes.map((n: string, i: number) => (
              <Text key={i} muted>
                • {n}
              </Text>
            ))}
          </View>
        </ReportSection>
      )}
    </View>
  );
}

function CareRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.careRow}>
      <Text style={styles.careLabel}>{label}</Text>
      <Text muted style={{ flex: 1, textAlign: "right" }}>
        {value}
      </Text>
    </View>
  );
}

function humanizeSource(source: string) {
  if (source === "user_provided") return "Confirmed by you";
  if (source === "detected") return "Auto-detected";
  return source.replace(/_/g, " ");
}

const styles = StyleSheet.create({
  careTable: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    overflow: "hidden",
  },
  careRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.06)",
    backgroundColor: "rgba(0,0,0,0.015)",
    gap: spacing.sm,
  },
  careLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
  },
  alternativeCard: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.07)",
    padding: 12,
    backgroundColor: "rgba(0,0,0,0.015)",
  },
  altName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
  },
});
