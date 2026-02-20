import React from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { ReportSection } from "../ReportSection";
import { Text } from "../../UI/Text";

function urgencyColor(urgency: string) {
  switch (urgency) {
    case "high":
      return colors.error;
    case "medium":
      return colors.warn;
    case "low":
      return colors.muted;
    default:
      return colors.muted;
  }
}

function ActionRow({ action }: { action: any }) {
  const dotColor = urgencyColor(action.urgency);
  return (
    <View style={styles.actionRow}>
      <View style={[styles.urgencyDot, { backgroundColor: dotColor }]} />
      <View style={{ flex: 1 }}>
        <Text style={styles.actionTask}>{action.task}</Text>
        {action.note && (
          <Text muted style={styles.actionNote}>
            {action.note}
          </Text>
        )}
      </View>
    </View>
  );
}

function WindowCard({
  window: win,
  isCurrent,
}: {
  window: any;
  isCurrent: boolean;
}) {
  const actions: any[] = win.actions ?? [];

  return (
    <View style={[styles.windowCard, isCurrent && styles.windowCardCurrent]}>
      <View style={styles.windowHeader}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.windowTitle, isCurrent && styles.windowTitleCurrent]}>
            {win.months?.join(" · ") ?? win.window}
          </Text>
          <Text
            muted
            style={[styles.windowFocus, isCurrent && styles.windowFocusCurrent]}
          >
            {win.focus}
          </Text>
        </View>
        {isCurrent && (
          <View style={styles.currentBadge}>
            <Text style={styles.currentBadgeText}>Now</Text>
          </View>
        )}
      </View>

      {actions.length > 0 && (
        <View style={styles.actionList}>
          {actions.map((action, i) => (
            <ActionRow key={i} action={action} />
          ))}
        </View>
      )}
    </View>
  );
}

export default function ProSeasonalTab({ data }) {
  const seasonalNode = data?.strategy?.nodes?.seasonal;
  if (!seasonalNode) return null;

  const exec = seasonalNode.execution ?? {};
  const currentWindow = exec.current_window ?? null;
  const windows: any[] = exec.windows ?? [];

  return (
    <View style={{ gap: spacing.md }}>
      {currentWindow && (
        <ReportSection title="Right Now">
          <WindowCard window={currentWindow} isCurrent />
        </ReportSection>
      )}

      {windows.length > 0 && (
        <ReportSection title="Full Year Plan">
          <Text muted style={{ marginBottom: spacing.sm }}>
            Urgency: <Text style={{ color: colors.error }}>● high</Text>
            {"  "}
            <Text style={{ color: colors.warn }}>● medium</Text>
            {"  "}
            <Text style={{ color: colors.muted }}>● low</Text>
          </Text>
          <View style={{ gap: spacing.sm }}>
            {windows.map((win, i) => {
              const isCurrent =
                currentWindow && win.window === currentWindow.window;
              return <WindowCard key={i} window={win} isCurrent={!!isCurrent} />;
            })}
          </View>
        </ReportSection>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  windowCard: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    overflow: "hidden",
    backgroundColor: "rgba(0,0,0,0.015)",
  },
  windowCardCurrent: {
    borderColor: colors.deepForest + "40",
    backgroundColor: colors.deepForest + "06",
  },
  windowHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: 14,
    paddingBottom: 10,
  },
  windowTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 2,
  },
  windowTitleCurrent: {
    color: colors.deepForest,
  },
  windowFocus: {
    fontSize: 13,
  },
  windowFocusCurrent: {
    color: colors.deepForest,
  },
  currentBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: colors.deepForest,
    marginLeft: 8,
  },
  currentBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.5,
  },
  actionList: {
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.06)",
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 14,
    gap: spacing.sm,
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
  },
  urgencyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 5,
    flexShrink: 0,
  },
  actionTask: {
    fontSize: 13,
    fontWeight: "500",
    color: "#1F2937",
    lineHeight: 20,
  },
  actionNote: {
    fontSize: 12,
    marginTop: 2,
    lineHeight: 18,
    fontStyle: "italic",
  },
});
