import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

type ProSubscriptionManagementProps = {
  startedAt: string;
  currentPeriodEnd?: string | null;
  status: "active" | "trialing" | "past_due" | "canceled";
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
}: ProSubscriptionManagementProps) {
  const startedDate = parseDate(startedAt);
  const periodEndDate = parseDate(currentPeriodEnd);

  console.log("ProSubscriptionManagement - props:", {
    startedAt,
    currentPeriodEnd,
    status,
  });

  console.log("ProSubscriptionManagement - startedAt:", startedAt, "parsed:", startedDate);
  console.log(
    "ProSubscriptionManagement - currentPeriodEnd:", currentPeriodEnd,
    "parsed:",
    periodEndDate
  );

  let renewalLabel: string | null = null;

  if (status === "active" || status === "trialing") {
    renewalLabel = "Renews on";
  } else if (status === "past_due") {
    renewalLabel = "Payment issue — renews on";
  } else if (status === "canceled") {
    renewalLabel = "Ended on";
  }

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="h3">Subscription</Text>
        <Text muted>Pro plan active</Text>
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

      {/* Horizontal benefits */}
      <View style={styles.benefitsRow}>
        <View style={styles.benefit}>
          <Text variant="small">Unlimited reports</Text>
        </View>
        <View style={styles.benefit}>
          <Text variant="small">Full history</Text>
        </View>
        <View style={styles.benefit}>
          <Text variant="small">Priority processing</Text>
        </View>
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
  },
  benefitsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  benefit: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: theme.colors.softSurface,
    alignItems: "center",
  },
});
