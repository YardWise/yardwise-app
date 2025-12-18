import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "../../components/UI/Text";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import { ReportSection } from "../report/ReportSection";


export default function TrustSection({ data }) {
  const climate = data?.recommendations?.maintenance?.climate ?? "local";

  const climateLabel =
    climate === "warm"
      ? "warm-season climates"
      : climate === "cool"
      ? "cool-season climates"
      : "local climate conditions";

  return (
    <View style={[ styles.outerWrapper, styles.shadow ]}>

      <View style={ styles.innerWrapperTop }>
        <Text variant="h2" style={styles.title}>
          How This Report Was Generated
        </Text>
        <Text muted>
          This report is generated using publicly available soil surveys, field
          observations, and geospatial analysis tied directly to your address.
          YardWise evaluates soil structure, drainage behavior, rooting depth,
          and climate context to produce recommendations that reflect real
          conditions on the ground — <b>not generalized lawn advice.</b>
        </Text>
      </View>

      <View style={ styles.innerWrapperMiddle }>
        <ReportSection title="" variant="dark">
          <View style={styles.row}>

            <TrustBenefit
              icon="navigate-outline"
              title="Address-Level Matching"
              desc="Geospatial analysis tied directly to your property location."
            />

            <TrustBenefit
              icon="layers-outline"
              title="Observed Soil Data"
              desc="Soil characteristics informed by regional surveys and field observations."
            />
          </View>

          <View style={styles.row}>

            <TrustBenefit
              icon="construct-outline"
              title="Physical Constraints"
              desc="Drainage behavior, compaction risk, and rooting limitations are evaluated."
            />

            <TrustBenefit
              icon="sunny-outline"
              title="Climate Context"
              desc={`Climate patterns typical of ${climateLabel}.`}
            />

            <TrustBenefit
              icon="shield-checkmark-outline"
              title="Confidence Indicators"
              desc="Transparent indicators explain data completeness and reliability."
            />

          </View>
        </ReportSection>
      </View>
     

    </View>
  );
}

function TrustBenefit({ icon, title, desc }) {
  return (
    <View style={styles.benefit}>
      <Ionicons
        name={icon}
        size={32}
        color={colors.deepForest}
        style={{ marginBottom: 10 }}
      />

      <Text style={styles.bTitleDark}>
        {title}
      </Text>

      <Text style={styles.bDescDark}>
        {desc}
      </Text>
    </View>
  );
}


const styles = StyleSheet.create({
  outerWrapper: {
    width: "100%",
    gap: spacing.xl, 
    marginTop: spacing.xxl,
    paddingTop: spacing.xxl,
    alignItems: "center",
    backgroundColor: colors.soilDark + "10",
  },
  innerWrapperTop: {
    width: "100%",
    maxWidth: 1100,
    paddingHorizontal: spacing.md,
  },

  innerWrapperMiddle: {
    width: "100%",
    paddingHorizontal: spacing.md,
  },
  
  innerWrapperMiddleInsert: {
    maxWidth: 1100,
  },

  innerWrapperBottom: {
    width: "100%",
    maxWidth: 1100,
    textAlign: "center",
  },

  mutedTextOnDark: {
    color: colors.mutedOnDark,
  },

  subtleTextOnDark: {
    color: colors.subtleOnDark,
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 36,
    flexWrap: "wrap",
    marginTop: spacing.md,
  },
  title: {
    marginBottom: 20,
  },
  benefit: {
    width: 220,
    alignItems: "center",
    marginBottom: spacing.lg,
    backgroundColor: colors.sageGreen,
    padding: 24,
    borderRadius: 16,
    minWidth: 250,             
    shadowColor: colors.deepForest,
    shadowOpacity: .35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  bTitleDark: {
    color: colors.deepForest,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 10,
  },

  bDescDark: {
    color: colors.deepForest,
    textAlign: "center",
    lineHeight: 20,
    fontSize: 16,
  },
  shadow: {
    width: "100%",
    shadowColor: colors.deepForest,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    zIndex: 2,
  },

});
