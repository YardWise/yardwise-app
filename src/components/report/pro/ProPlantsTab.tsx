import React, { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

type PlantItem = {
  name: string;
  type?: string;
  suitability: "high" | "medium" | "low";
  notes?: string[];
  cautions?: string[];
};

type PlantCategory = {
  high?: PlantItem[];
  medium?: PlantItem[];
  low?: PlantItem[];
  notes?: string[];
};

function suitabilityStyle(s: string) {
  if (s === "high")
    return { color: colors.deepForest, bg: colors.deepForest + "14", label: "High" };
  if (s === "medium")
    return { color: colors.warn, bg: colors.warn + "18", label: "Medium" };
  return { color: colors.error, bg: colors.error + "14", label: "Low" };
}

function PlantCard({ plant }: { plant: PlantItem }) {
  const [expanded, setExpanded] = useState(false);
  const { color, bg, label } = suitabilityStyle(plant.suitability);
  const hasDetails =
    (plant.notes?.length ?? 0) > 0 || (plant.cautions?.length ?? 0) > 0;

  return (
    <View style={styles.card}>
      <Pressable
        onPress={() => hasDetails && setExpanded((v) => !v)}
        style={styles.cardHeader}
      >
        <View style={styles.cardLeft}>
          <Text style={styles.plantName}>{plant.name}</Text>
          {plant.type && <Text muted style={styles.plantType}>{plant.type}</Text>}
        </View>
        <View style={[styles.badge, { backgroundColor: bg }]}>
          <Text style={[styles.badgeText, { color }]}>{label}</Text>
        </View>
      </Pressable>

      {expanded && hasDetails && (
        <View style={styles.cardDetails}>
          {plant.notes?.map((n, i) => (
            <Text key={`note-${i}`} muted>
              • {n}
            </Text>
          ))}
          {(plant.cautions?.length ?? 0) > 0 && (
            <View style={{ marginTop: spacing.xs }}>
              {plant.cautions!.map((c, i) => (
                <Text key={`cau-${i}`} muted>
                  ⚠ {c}
                </Text>
              ))}
            </View>
          )}
        </View>
      )}
    </View>
  );
}

function PlantCategorySection({
  title,
  category,
}: {
  title: string;
  category: PlantCategory;
}) {
  const allPlants: PlantItem[] = [
    ...(category.high ?? []),
    ...(category.medium ?? []),
    ...(category.low ?? []),
  ];

  if (allPlants.length === 0) return null;

  return (
    <ReportSection title={title}>
      <Text muted style={{ marginBottom: spacing.sm }}>
        Tap any plant to expand notes and cautions.
        {category.notes?.[0] ? ` ${category.notes[0]}` : ""}
      </Text>
      <View style={{ gap: spacing.sm }}>
        {allPlants.map((plant, i) => (
          <PlantCard key={i} plant={plant} />
        ))}
      </View>
    </ReportSection>
  );
}

export default function ProPlantsTab({ data }) {
  const plants = data?.recommendations?.plants;
  if (!plants) return null;

  return (
    <View style={{ gap: spacing.md }}>
      <Text muted>
        Plant suitability reflects your soil texture, drainage, pH, and local
        climate. Tap any plant for details and cautions.
      </Text>

      <PlantCategorySection title="Fruits" category={plants.fruits ?? {}} />
      <PlantCategorySection
        title="Vegetables"
        category={plants.vegetables ?? {}}
      />
      <PlantCategorySection
        title="Ornamentals"
        category={plants.ornamentals ?? {}}
      />
      <PlantCategorySection
        title="Pollinators"
        category={plants.pollinators ?? {}}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "rgba(0,0,0,0.015)",
  },
  cardLeft: {
    flex: 1,
    gap: 2,
  },
  plantName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
  },
  plantType: {
    fontSize: 12,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    marginLeft: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
  cardDetails: {
    padding: 12,
    gap: spacing.xs,
    backgroundColor: "rgba(0,0,0,0.02)",
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.06)",
  },
});
