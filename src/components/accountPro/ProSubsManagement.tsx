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

  // NEW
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
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="h3">Subscription</Text>
        <Text muted>Pro plan</Text>
      </View>

      {/* Subscription metadata */}
      <View style={styles.meta}>
        <Text muted>Started: {formatDate(startedDate)}</Text>

        {renewalLabel && (
          <Text muted>
            {renewalLabel}: {formatDate(periodEndDate)}
          </Text>
        )}
      </View>

      {/* Usage / Limits */}
      <View style={styles.usage}>
        <Text>
          Pro subscriptions include up to{" "}
          <Text bold>{monthlyLimit}</Text>{" "}
          Pro report{monthlyLimit !== 1 ? "s" : ""} per month.
        </Text>

        {remainingThisMonth > 0 ? (
          <Text muted>
            You have{" "}
            <Text bold>{remainingThisMonth}</Text>{" "}
            Pro report{remainingThisMonth !== 1 ? "s" : ""} remaining this month.
          </Text>
        ) : (
          <Text muted>
            You’ve used all{" "}
            <Text bold>{monthlyLimit}</Text>{" "}
            Pro report{monthlyLimit !== 1 ? "s" : ""} for this month. Free reports are
            still available.
          </Text>
        )}
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        {cancelAtPeriodEnd ? (
          <Pressable
            onPress={handleResume}
            style={({ pressed }) => [
              styles.button,
              pressed && { opacity: 0.8 },
            ]}
          >
            <Text variant="button">Resume subscription</Text>
          </Pressable>
        ) : (
          <Pressable
            onPress={handleCancel}
            style={({ pressed }) => [
              styles.button,
              pressed && { opacity: 0.8 },
            ]}
          >
            <Text variant="button">Cancel subscription</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    maxWidth: 1100,
    width: "100%",
    backgroundColor: theme.colors.subtleOnDark,
    borderRadius: 16,
    padding: 24,
    gap: 20,
  },
  header: {
    gap: 4,
  },
  meta: {
    flexDirection: "row",
    gap: 24,
    flexWrap: "wrap",
  },
  usage: {
    gap: 6,
  },
  actions: {
    marginTop: 8,
    alignItems: "flex-start",
  },
  button: {
    alignSelf: "flex-start",
    backgroundColor: theme.colors.deepForest,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },
});
