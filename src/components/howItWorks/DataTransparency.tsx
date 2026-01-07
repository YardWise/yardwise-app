import React from "react";
import { StyleSheet, View } from "react-native";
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
        Every recommendation starts with publicly available soil, land, and
        environmental data tied to your address — the same kinds of records
        used by universities and public agencies.
      </Text>

      {/* Pillars */}
      <View style={styles.pillarsRow}>
        <Pillar
          title="Where the data comes from"
          items={[
            "Nationwide soil and land records",
            "Environmental and climate data",
            "Geographic information tied to your location",
          ]}
        />

        <Pillar
          title="How it’s used"
          items={[
            "Your address is matched to the soil beneath it",
            "Soil characteristics are evaluated in context",
            "Signals are translated into clear, practical guidance",
          ]}
        />

        <Pillar
          title="What it’s not"
          items={[
            "No soil test kits",
            "No product upsells",
            "No paid recommendations",
          ]}
        />
      </View>

      {/* Closing */}
      <Text style={styles.closing}>
        The goal isn’t to sell you something — it’s to help you make informed
        decisions about your lawn.
      </Text>

      {/* Minimal separator */}
      <View style={styles.separatorWrapper}>
        <View style={styles.separator} />
      </View>
    </View>
  );
}

/* ───────────────────────────────────────────────
   Pillar
─────────────────────────────────────────────── */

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

/* ───────────────────────────────────────────────
   Styles
─────────────────────────────────────────────── */

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    maxWidth: 900,
    alignSelf: "center",
    paddingTop: 120,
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
    justifyContent: "center", // ✅ fixed typo
    gap: 20,
    flexWrap: "wrap",
  },

  pillar: {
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
});
