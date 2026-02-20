import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

function AmendmentCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.amendCard}>
      <Text style={styles.amendTitle}>{title}</Text>
      <View style={{ gap: spacing.xs, marginTop: spacing.xs }}>
        {children}
      </View>
    </View>
  );
}

export default function ProAmendmentsTab({ data }) {
  const amendNode = data?.strategy?.nodes?.amendments;
  if (!amendNode) return null;

  const diag = amendNode.diagnostic ?? {};
  const exec = amendNode.execution ?? {};
  const phLimitations: any[] = diag.ph_limitations ?? [];

  return (
    <View style={{ gap: spacing.md }}>
      <ReportSection title="Soil Conditions">
        <View style={styles.profileTable}>
          {diag.compaction_risk && (
            <ProfileRow label="Compaction risk" value={diag.compaction_risk} />
          )}
          {diag.aeration_sensitivity && (
            <ProfileRow
              label="Aeration sensitivity"
              value={diag.aeration_sensitivity}
            />
          )}
          {diag.retention_class && (
            <ProfileRow label="Water retention" value={diag.retention_class} />
          )}
        </View>
        {phLimitations.map((lim, i) => (
          <Text key={i} muted style={{ marginTop: spacing.xs }}>
            ⚠ {lim.label}
            {lim.severity ? ` (${lim.severity} severity)` : ""}
          </Text>
        ))}
      </ReportSection>

      {exec.sulfur && (
        <ReportSection title="pH Correction — Sulfur">
          <AmendmentCard title={exec.sulfur.product_type ?? "Elemental Sulfur"}>
            {exec.sulfur.lbs_per_1000_sqft != null && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Rate: </Text>
                {exec.sulfur.lbs_per_1000_sqft} lbs / 1,000 sqft
              </Text>
            )}
            {exec.sulfur.frequency && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Frequency: </Text>
                {exec.sulfur.frequency}
              </Text>
            )}
            {exec.sulfur.reapply_after && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Retest after: </Text>
                {exec.sulfur.reapply_after}
              </Text>
            )}
            {exec.sulfur.rationale && (
              <Text muted style={{ marginTop: 4 }}>
                {exec.sulfur.rationale}
              </Text>
            )}
            {exec.sulfur.note && (
              <Text
                muted
                style={{ fontStyle: "italic", color: colors.warn }}
              >
                ⚠ {exec.sulfur.note}
              </Text>
            )}
          </AmendmentCard>
        </ReportSection>
      )}

      {exec.lime && (
        <ReportSection title="pH Correction — Lime">
          <AmendmentCard title={exec.lime.product_type ?? "Lime"}>
            {exec.lime.lbs_per_1000_sqft != null && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Rate: </Text>
                {exec.lime.lbs_per_1000_sqft} lbs / 1,000 sqft
              </Text>
            )}
            {exec.lime.frequency && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Frequency: </Text>
                {exec.lime.frequency}
              </Text>
            )}
            {exec.lime.rationale && <Text muted>{exec.lime.rationale}</Text>}
            {exec.lime.note && (
              <Text muted style={{ fontStyle: "italic" }}>
                ⚠ {exec.lime.note}
              </Text>
            )}
          </AmendmentCard>
        </ReportSection>
      )}

      {exec.compost && (
        <ReportSection title="Compost Topdress">
          <AmendmentCard title={exec.compost.product_type ?? "Compost"}>
            {exec.compost.cubic_yards_per_1000_sqft != null && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Rate: </Text>
                {exec.compost.cubic_yards_per_1000_sqft} cu yd / 1,000 sqft
              </Text>
            )}
            {exec.compost.depth_inches != null && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Depth: </Text>
                {exec.compost.depth_inches}"
              </Text>
            )}
            {exec.compost.frequency && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Frequency: </Text>
                {exec.compost.frequency}
              </Text>
            )}
            {exec.compost.rationale && (
              <Text muted>{exec.compost.rationale}</Text>
            )}
          </AmendmentCard>
        </ReportSection>
      )}

      {exec.nitrogen && (
        <ReportSection title="Supplemental Nitrogen">
          <AmendmentCard title={exec.nitrogen.product_type ?? "Nitrogen fertilizer"}>
            {exec.nitrogen.lbs_N_per_1000_sqft != null && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Rate: </Text>
                {exec.nitrogen.lbs_N_per_1000_sqft}
                {exec.nitrogen.max_lbs_N_per_1000_sqft != null
                  ? `–${exec.nitrogen.max_lbs_N_per_1000_sqft}`
                  : ""}{" "}
                lbs N / 1,000 sqft
              </Text>
            )}
            {exec.nitrogen.frequency && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Frequency: </Text>
                {exec.nitrogen.frequency}
              </Text>
            )}
            {exec.nitrogen.rationale && (
              <Text muted>{exec.nitrogen.rationale}</Text>
            )}
            {exec.nitrogen.note && (
              <Text muted style={{ fontStyle: "italic" }}>
                {exec.nitrogen.note}
              </Text>
            )}
          </AmendmentCard>
        </ReportSection>
      )}

      {exec.core_aeration && (
        <ReportSection title="Core Aeration">
          <AmendmentCard title={exec.core_aeration.tool ?? "Core aerator"}>
            {exec.core_aeration.frequency && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Frequency: </Text>
                {exec.core_aeration.frequency}
              </Text>
            )}
            {exec.core_aeration.timing && (
              <Text muted>
                <Text style={{ fontWeight: "600" }}>Timing: </Text>
                {exec.core_aeration.timing}
              </Text>
            )}
            {exec.core_aeration.rationale && (
              <Text muted>{exec.core_aeration.rationale}</Text>
            )}
            {exec.core_aeration.note && (
              <Text muted style={{ fontStyle: "italic" }}>
                {exec.core_aeration.note}
              </Text>
            )}
          </AmendmentCard>
        </ReportSection>
      )}
    </View>
  );
}

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.profileRow}>
      <Text style={styles.profileLabel}>{label}</Text>
      <Text muted style={{ textTransform: "capitalize" }}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  profileTable: {
    gap: 6,
    marginBottom: spacing.xs,
  },
  profileRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "rgba(0,0,0,0.02)",
  },
  profileLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },
  amendCard: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    padding: 14,
    backgroundColor: "rgba(0,0,0,0.015)",
  },
  amendTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
  },
});
