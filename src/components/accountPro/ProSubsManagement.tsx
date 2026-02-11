import { Pressable, StyleSheet, View } from "react-native";
import {
  cancelSubscription,
  resumeSubscription,
} from "../../services/accountApi";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

type ProSubscriptionManagementProps = {
  startedAt: string;
  currentPeriodEnd?: string | null;
  status: "active" | "trialing" | "past_due" | "canceled";
  cancelAtPeriodEnd?: boolean;

  monthlyLimit: number;
  usedThisMonth: number;
  remainingThisMonth: number;

  onCancel?: () => void;
  onResume?: () => void;
};

function parseDate(value?: string | null): Date | null {
  if (!value) return null;
  const d = new Date(value);
  return isNaN(d.getTime()) ? null : d;
}

function formatDate(d: Date | null) {
  return d
    ? d.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "—";
}

export function ProSubscriptionManagement({
  startedAt,
  currentPeriodEnd,
  status,
  cancelAtPeriodEnd = false,
  monthlyLimit,
  usedThisMonth,
  remainingThisMonth,
  onCancel,
  onResume,
}: ProSubscriptionManagementProps) {
  const startedDate = parseDate(startedAt);
  const periodEndDate = parseDate(currentPeriodEnd);

  const usagePercent =
    monthlyLimit > 0 ? Math.min((usedThisMonth / monthlyLimit) * 100, 100) : 0;

  let renewalLabel: string | null = null;

  if (cancelAtPeriodEnd) {
    renewalLabel = "Cancels on";
  } else if (status === "active" || status === "trialing") {
    renewalLabel = "Renews on";
  } else if (status === "past_due") {
    renewalLabel = "Payment issue — renews on";
  } else if (status === "canceled") {
    renewalLabel = "Ended on";
  }

  async function handleCancel() {
    await cancelSubscription();
    onCancel?.();
  }

  async function handleResume() {
    await resumeSubscription();
    onResume?.();
  }

  return (
    <View style={styles.section}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="h3" style={styles.title}>
          Subscription
        </Text>
        <Text style={styles.plan}>Pro plan</Text>
      </View>

      {/* Metadata */}
      <View style={styles.meta}>
        <Text style={styles.metaText}>Started: {formatDate(startedDate)}</Text>

        {renewalLabel && (
          <Text style={styles.metaText}>
            {renewalLabel}: {formatDate(periodEndDate)}
          </Text>
        )}
      </View>

      {/* Usage */}
      <View style={styles.usage}>
        <Text style={styles.usageSummary}>
          {remainingThisMonth > 0
            ? `${remainingThisMonth} of ${monthlyLimit} reports remaining this month`
            : `All ${monthlyLimit} reports used this month`}
        </Text>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${usagePercent}%` }]} />
        </View>
      </View>

      {/* Action */}
      <View style={styles.actions}>
        {cancelAtPeriodEnd ? (
          <Pressable onPress={handleResume}>
            <Text style={styles.linkText}>Resume subscription</Text>
          </Pressable>
        ) : (
          <Pressable onPress={handleCancel}>
            <Text style={styles.linkText}>Cancel subscription</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",

    paddingVertical: 10,
    paddingHorizontal: 28,

    borderLeftWidth: 2,
    borderLeftColor: "rgba(46,89,57,0.12)",

    gap: 20,
  },

  header: {
    gap: 4,
  },

  title: {
    color: theme.colors.deepForest,
    fontWeight: "600",
  },

  plan: {
    opacity: 0.7,
  },

  meta: {
    flexDirection: "row",
    gap: 32,
    flexWrap: "wrap",
  },

  metaText: {
    opacity: 0.7,
  },

  usage: {
    gap: 10,
  },

  usageSummary: {
    fontWeight: "500",
    color: theme.colors.deepForest,
  },

  progressTrack: {
    height: 6,
    backgroundColor: "rgba(0,0,0,0.06)",
  },

  progressFill: {
    height: 6,
    backgroundColor: theme.colors.deepForest,
  },

  actions: {
    marginTop: 4,
  },

  linkText: {
    color: theme.colors.deepForest,
    fontWeight: "600",
    fontSize: 14,
  },
});
