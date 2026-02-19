import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

const LIST_ITEMS = [
  {
    label: "0–100 Score",
    desc: "A single number derived from multiple data layers, calibrated against regional norms.",
  },
  {
    label: "Category Classification",
    desc: "One of six labels: Optimal, Healthy, Moderate, Stressed, Compacted, or Sandy.",
  },
  {
    label: "Root-Cause Insight",
    desc: "1–2 observations identifying what's driving your soil's score, in plain language.",
  },
  {
    label: "Optional Next Steps",
    desc: "If your score falls below 65, we surface targeted actions for your specific soil profile.",
  },
];

function ScoreCardMockup() {
  return (
    <View style={card.wrap}>
      {/* Mini gauge ring — static */}
      <View style={card.gaugeRow}>
        <View style={card.gaugeCircle}>
          <Text style={card.gaugeNum}>58</Text>
        </View>
      </View>

      {/* Category badge */}
      <View style={card.badge}>
        <Text style={card.badgeText}>Stressed</Text>
      </View>

      {/* Insight */}
      <Text style={card.insight}>
        "Your soil shows elevated clay content with restricted drainage. Surface
        compaction is likely compounding the issue."
      </Text>

      {/* Meta */}
      <View style={card.meta}>
        <Text style={card.metaText}>4821 Maple Ridge Dr.</Text>
        <Text style={card.metaText}>Analyzed March 12, 2025</Text>
      </View>
    </View>
  );
}

export default function WhatYouReceive() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={[styles.section, isMobile && styles.sectionMobile]}>
      <View style={styles.inner}>
        <Text variant="h2" style={styles.heading}>
          Inside your Soil Health Score
        </Text>
        <Text style={styles.subheading}>
          A structured diagnostic — not a quiz result.
        </Text>

        <View style={[styles.columns, isMobile && styles.columnsMobile]}>
          {/* List */}
          <View style={styles.list}>
            {LIST_ITEMS.map((item) => (
              <View key={item.label} style={styles.listItem}>
                <View style={styles.listAccent} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.listLabel}>{item.label}</Text>
                  <Text style={styles.listDesc}>{item.desc}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Mockup */}
          <View style={[styles.mockupWrap, isMobile && { width: "100%" }]}>
            <ScoreCardMockup />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    paddingVertical: 80,
    paddingHorizontal: theme.spacing.xl,
    backgroundColor: theme.colors.bg,
  },
  sectionMobile: {
    paddingVertical: 56,
    paddingHorizontal: theme.spacing.lg,
  },
  inner: {
    maxWidth: 1100,
    width: "100%",
    alignSelf: "center",
  },
  heading: {
    color: theme.colors.textPrimary,
    marginBottom: 12,
    textAlign: "center",
  },
  subheading: {
    fontSize: 16,
    color: theme.colors.muted,
    textAlign: "center",
    marginBottom: 48,
    lineHeight: 24,
  },
  columns: {
    flexDirection: "row",
    gap: 48,
    alignItems: "center",
  },
  columnsMobile: {
    flexDirection: "column",
    gap: 40,
  },
  list: {
    flex: 1,
    gap: 28,
  },
  listItem: {
    flexDirection: "row",
    gap: 16,
    alignItems: "flex-start",
  },
  listAccent: {
    width: 3,
    height: "100%",
    minHeight: 40,
    backgroundColor: theme.colors.deepForest,
    opacity: 0.18,
    borderRadius: 2,
    marginTop: 2,
  },
  listLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.colors.textPrimary,
    marginBottom: 4,
  },
  listDesc: {
    fontSize: 14,
    color: theme.colors.muted,
    lineHeight: 21,
  },
  mockupWrap: {
    width: 280,
    flexShrink: 0,
  },
});

const card = StyleSheet.create({
  wrap: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.card,
    padding: 28,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
  },
  gaugeRow: {
    marginBottom: 16,
  },
  gaugeCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 8,
    borderColor: "#C48A3A",
    alignItems: "center",
    justifyContent: "center",
  },
  gaugeNum: {
    fontSize: 32,
    fontWeight: "700",
    color: "#C48A3A",
  },
  badge: {
    backgroundColor: "rgba(196,138,58,0.1)",
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 99,
    marginBottom: 16,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#C48A3A",
    letterSpacing: 0.3,
  },
  insight: {
    fontSize: 13,
    color: theme.colors.muted,
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 20,
  },
  meta: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: 16,
    width: "100%",
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: theme.colors.muted,
    textAlign: "center",
  },
});
