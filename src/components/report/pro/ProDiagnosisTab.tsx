import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

function DomainRow({
  label,
  value,
  description,
}: {
  label: string;
  value?: string;
  description?: string;
}) {
  if (!value && !description) return null;
  return (
    <View style={styles.domainRow}>
      <Text style={styles.domainLabel}>{label}</Text>
      {value && (
        <Text muted style={{ textTransform: "capitalize" }}>
          {value}
        </Text>
      )}
      {description && !value && <Text muted>{description}</Text>}
    </View>
  );
}

export default function ProDiagnosisTab({ data }) {
  const behaviorExplanation = data?.diagnostic?.behavior_explanation ?? null;
  const domainBehaviors = data?.diagnostic?.domain_behaviors ?? null;

  const observations: any[] = behaviorExplanation?.observations ?? [];
  const waterBehavior = domainBehaviors?.water_behavior ?? null;
  const nutrientBehavior = domainBehaviors?.nutrient_behavior ?? null;
  const compactionBehavior = domainBehaviors?.compaction_behavior ?? null;
  const growthBehavior = domainBehaviors?.growth_behavior ?? null;
  const establishmentBehavior = domainBehaviors?.establishment_behavior ?? null;

  return (
    <View style={{ gap: spacing.md }}>
      {behaviorExplanation && (
        <ReportSection title={behaviorExplanation.headline ?? "Soil Behavior"}>
          <Text muted style={{ marginBottom: spacing.sm }}>
            These observations explain why your lawn responds the way it does
            to weather, watering, and fertilization.
          </Text>
          <View style={{ gap: spacing.md }}>
            {observations.map((obs, i) => (
              <View key={i} style={styles.observationCard}>
                <Text style={styles.symptomText}>{obs.symptom}</Text>
                {obs.mechanism && (
                  <Text muted style={styles.mechanismText}>
                    {obs.mechanism}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </ReportSection>
      )}

      {waterBehavior && (
        <ReportSection title="Water Behavior">
          <View style={styles.domainTable}>
            <DomainRow label="Retention" value={waterBehavior.retention_class} />
            <DomainRow label="Drainage rate" value={waterBehavior.drainage_rate} />
            <DomainRow label="Drought risk" value={waterBehavior.drought_risk} />
            <DomainRow label="Runoff risk" value={waterBehavior.runoff_risk} />
          </View>
          {waterBehavior.primary_pattern && (
            <Text muted style={{ marginTop: spacing.sm }}>
              {waterBehavior.primary_pattern}
            </Text>
          )}
          {waterBehavior.seasonal_note && (
            <Text
              muted
              style={{ marginTop: spacing.xs, fontStyle: "italic" }}
            >
              {waterBehavior.seasonal_note}
            </Text>
          )}
        </ReportSection>
      )}

      {nutrientBehavior && (
        <ReportSection title="Nutrient Behavior">
          <View style={styles.domainTable}>
            <DomainRow
              label="Cation exchange"
              value={nutrientBehavior.cation_exchange}
            />
            <DomainRow
              label="Leaching risk"
              value={nutrientBehavior.leaching_risk}
            />
            <DomainRow
              label="pH environment"
              value={nutrientBehavior.ph_environment}
            />
            <DomainRow
              label="Organic matter"
              value={nutrientBehavior.organic_matter_class}
            />
          </View>
          {nutrientBehavior.blocked_nutrients?.length > 0 && (
            <View style={{ marginTop: spacing.sm }}>
              <Text style={{ fontWeight: "600", marginBottom: 6 }}>
                Blocked nutrients
              </Text>
              <View style={styles.pillRow}>
                {nutrientBehavior.blocked_nutrients.map(
                  (n: string, i: number) => (
                    <View key={i} style={styles.blockedPill}>
                      <Text style={styles.blockedPillText}>{n}</Text>
                    </View>
                  ),
                )}
              </View>
            </View>
          )}
          {nutrientBehavior.nutrient_availability_summary && (
            <Text muted style={{ marginTop: spacing.sm }}>
              {nutrientBehavior.nutrient_availability_summary}
            </Text>
          )}
        </ReportSection>
      )}

      {compactionBehavior && (
        <ReportSection title="Compaction Behavior">
          <View style={styles.domainTable}>
            <DomainRow
              label="Compaction risk"
              value={compactionBehavior.compaction_risk}
            />
            <DomainRow
              label="Rooting impact"
              value={compactionBehavior.rooting_impact}
            />
            <DomainRow
              label="Aeration sensitivity"
              value={compactionBehavior.aeration_sensitivity}
            />
          </View>
          {compactionBehavior.primary_cause && (
            <Text muted style={{ marginTop: spacing.sm }}>
              {compactionBehavior.primary_cause}
            </Text>
          )}
          {compactionBehavior.explanation && (
            <Text muted style={{ marginTop: spacing.xs }}>
              {compactionBehavior.explanation}
            </Text>
          )}
        </ReportSection>
      )}

      {growthBehavior && (
        <ReportSection title="Growth Behavior">
          <View style={styles.domainTable}>
            <DomainRow
              label="Growth potential"
              value={growthBehavior.growth_potential}
            />
            <DomainRow
              label="Mowing demand"
              value={growthBehavior.mowing_demand}
            />
            <DomainRow
              label="Recovery rate"
              value={growthBehavior.recovery_rate}
            />
          </View>
          {growthBehavior.growth_limiting_factors?.length > 0 && (
            <View style={{ marginTop: spacing.sm }}>
              <Text style={{ fontWeight: "600", marginBottom: 6 }}>
                Limiting factors
              </Text>
              <View style={styles.pillRow}>
                {growthBehavior.growth_limiting_factors.map(
                  (f: string, i: number) => (
                    <View key={i} style={styles.limitPill}>
                      <Text style={styles.limitPillText}>
                        {f.replace(/_/g, " ")}
                      </Text>
                    </View>
                  ),
                )}
              </View>
            </View>
          )}
          {growthBehavior.explanation && (
            <Text muted style={{ marginTop: spacing.sm }}>
              {growthBehavior.explanation}
            </Text>
          )}
        </ReportSection>
      )}

      {establishmentBehavior && (
        <ReportSection title="Establishment Conditions">
          <View style={styles.domainTable}>
            <DomainRow
              label="Seedbed quality"
              value={establishmentBehavior.seed_bed_quality}
            />
            <DomainRow
              label="Moisture consistency"
              value={establishmentBehavior.moisture_consistency}
            />
            <DomainRow
              label="Currently favorable"
              value={establishmentBehavior.currently_favorable ? "Yes" : "No"}
            />
          </View>
          {establishmentBehavior.primary_challenge && (
            <Text muted style={{ marginTop: spacing.sm }}>
              {establishmentBehavior.primary_challenge}
            </Text>
          )}
          {establishmentBehavior.optimal_window && (
            <Text muted style={{ marginTop: spacing.xs }}>
              <Text style={{ fontWeight: "600" }}>Optimal window: </Text>
              {establishmentBehavior.optimal_window}
            </Text>
          )}
        </ReportSection>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  observationCard: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    padding: 14,
    gap: spacing.xs,
    backgroundColor: "rgba(0,0,0,0.015)",
  },
  symptomText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
    lineHeight: 20,
  },
  mechanismText: {
    fontSize: 13,
    lineHeight: 19,
  },
  domainTable: {
    gap: 6,
  },
  domainRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "rgba(0,0,0,0.02)",
  },
  domainLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },
  pillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  blockedPill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: colors.error + "14",
  },
  blockedPillText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.error,
    textTransform: "capitalize",
  },
  limitPill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: colors.warn + "18",
  },
  limitPillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#92400E",
    textTransform: "capitalize",
  },
});
