import React from "react";
import { View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function DataTransparencySection() {
  return (
    <View style={styles.wrapper}>
      {/* Headline */}
      <Text variant="h2" style={styles.heading}>
        Built on real data. Not guesswork.
      </Text>

      {/* Body */}
      <Text style={styles.body}>
        YardWise doesn’t rely on assumptions or generic lawn advice.{"\n"}
        Every recommendation starts with publicly available soil,
        environmental, and geographic data. These are the same sources
        used by researchers, agronomists, and land planners.
      </Text>

      {/* Pillars */}
      <View style={styles.pillarsRow}>
        <Pillar
          title="Data sources"
          items={[
            "National soil surveys (SSURGO)",
            "Environmental datasets",
            "Geographic and climate records",
          ]}
        />

        <Pillar
          title="How it’s used"
          items={[
            "Address → soil mapping",
            "Soil properties analyzed in context",
            "Signals translated into practical guidance",
          ]}
        />

        <Pillar
          title="What it’s not"
          items={[
            "No soil kits",
            "No upsells",
            "No paid placements",
          ]}
        />
      </View>

      {/* Optional closing line */}
      <Text style={styles.closing}>
        The goal isn’t to sell products. It’s to help you make informed decisions.
      </Text>

      {/* MINIMAL SEPARATOR */}
      <View style={styles.separatorWrapper}>
        <View style={styles.separator} />
      </View>
      
    </View>
  );
}

function Pillar({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <View style={styles.pillar}>
      <Text variant="h3" style={styles.pillarTitle}>
        {title}
      </Text>

      {items.map((item) => (
        <Text key={item} style={styles.item}>
          {item}
        </Text>
      ))}
    </View>
  );
}

const styles = {
  wrapper: {
    width: "100%",
    maxWidth: 900,
    alignSelf: "center",
    paddingTop: 120,
    // paddingBottom: 120,
    paddingHorizontal: 24,
    backgroundColor: theme.colors.canvasIvory,
  },

  heading: {
    textAlign: "center",
    marginBottom: 28,
    color: theme.colors.textPrimary,
  },

  body: {
    textAlign: "center",
    maxWidth: 680,
    alignSelf: "center",
    marginBottom: 72,
    lineHeight: 24,
    color: theme.colors.textSecondary,
  },

  pillarsRow: {
    flexDirection: "row",
    ustifyContent: "center",
    gap: 20,
    flexWrap: "wrap",
    alignSelf: "self-end",
  },

  pillar: {
    flex: 1,
    width: 240,
    
  },

  pillarTitle: {
    marginBottom: 16,
    color: theme.colors.textPrimary,
  },

  item: {
    marginBottom: 8,
    lineHeight: 22,
    color: theme.colors.textSecondary,
  },

  closing: {
    marginTop: 72,
    textAlign: "center",
    fontStyle: "italic",
    color: theme.colors.textSecondary,
  },

  separatorWrapper: {
    width: "100%",
    alignItems: "center",
    marginTop: 80,
  },

  separator: {
    width: 80,
    height: 3,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
  },
};
