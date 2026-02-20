import { Platform, Pressable, StyleSheet, View } from "react-native";
import {
  cancelSubscription,
  resumeSubscription,
} from "../../services/accountApi";
import { colors } from "../../theme/colors";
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

function StatusBadge({
  status,
  cancelAtPeriodEnd,
}: {
  status: string;
  cancelAtPeriodEnd: boolean;
}) {
  if (cancelAtPeriodEnd) {
    return (
      <View style={[styles.badge, styles.badgeWarning]}>
        <Text style={[styles.badgeText, styles.badgeTextWarning]}>
          Canceling
        </Text>
      </View>
    );
  }
  if (status === "active" || status === "trialing") {
    return (
      <View style={[styles.badge, styles.badgeActive]}>
        <Text style={[styles.badgeText, styles.badgeTextActive]}>Active</Text>
      </View>
    );
  }
  if (status === "past_due") {
    return (
      <View style={[styles.badge, styles.badgeError]}>
        <Text style={[styles.badgeText, styles.badgeTextError]}>Past due</Text>
      </View>
    );
  }
  return (
    <View style={[styles.badge, styles.badgeMuted]}>
      <Text style={[styles.badgeText, styles.badgeTextMuted]}>Canceled</Text>
    </View>
  );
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
    renewalLabel = "Access until";
  } else if (status === "active" || status === "trialing") {
    renewalLabel = "Renews";
  } else if (status === "past_due") {
    renewalLabel = "Payment issue — renews";
  } else if (status === "canceled") {
    renewalLabel = "Ended";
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
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Subscription</Text>
          <Text style={styles.subtitle}>
            Pro plan · Since {formatDate(startedDate)}
          </Text>
        </View>
        <StatusBadge status={status} cancelAtPeriodEnd={cancelAtPeriodEnd} />
      </View>

      {/* Usage */}
      <View style={styles.usageSection}>
        <View style={styles.usageRow}>
          <Text style={styles.usageLabel}>Reports this month</Text>
          <Text style={styles.usageCount}>
            {usedThisMonth} / {monthlyLimit}
          </Text>
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${usagePercent}%` as any }]} />
        </View>
        <Text style={styles.usageSub}>
          {remainingThisMonth > 0
            ? `${remainingThisMonth} report${remainingThisMonth !== 1 ? "s" : ""} remaining`
            : "Monthly limit reached"}
        </Text>
      </View>

      {/* Renewal info */}
      {renewalLabel && periodEndDate && (
        <View style={styles.renewalRow}>
          <Text style={styles.renewalLabel}>{renewalLabel}</Text>
          <Text style={styles.renewalDate}>{formatDate(periodEndDate)}</Text>
        </View>
      )}

      {/* Action */}
      <View style={styles.actionRow}>
        {cancelAtPeriodEnd ? (
          <Pressable
            onPress={handleResume}
            style={({ hovered }) => [
              styles.actionBtn,
              Platform.OS === "web" && hovered && { opacity: 0.85 },
            ]}
          >
            <Text style={styles.actionBtnText}>Resume subscription</Text>
          </Pressable>
        ) : status !== "canceled" ? (
          <Pressable
            onPress={handleCancel}
            style={({ hovered }) => [
              Platform.OS === "web" && hovered && { opacity: 0.6 },
            ]}
          >
            <Text style={styles.cancelText}>Cancel subscription</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textPrimary,
  },

  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },

  badgeActive: {
    backgroundColor: colors.deepForest + "12",
  },

  badgeTextActive: {
    color: colors.deepForest,
  },

  badgeWarning: {
    backgroundColor: colors.warn + "18",
  },

  badgeTextWarning: {
    color: "#92400E",
  },

  badgeError: {
    backgroundColor: colors.error + "14",
  },

  badgeTextError: {
    color: colors.error,
  },

  badgeMuted: {
    backgroundColor: "rgba(0,0,0,0.06)",
  },

  badgeTextMuted: {
    color: colors.textSecondary,
  },

  usageSection: {
    gap: 8,
  },

  usageRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  usageLabel: {
    fontSize: 13,
    fontWeight: "500",
    color: colors.textPrimary,
  },

  usageCount: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.deepForest,
  },

  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(0,0,0,0.06)",
    overflow: "hidden",
  },

  fill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.deepForest,
  },

  usageSub: {
    fontSize: 12,
    color: colors.textSecondary,
  },

  renewalRow: {
    flexDirection: "row",
    gap: 6,
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.06)",
  },

  renewalLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },

  renewalDate: {
    fontSize: 13,
    fontWeight: "500",
    color: colors.textPrimary,
  },

  actionRow: {
    flexDirection: "row",
  },

  actionBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.deepForest + "60",
  },

  actionBtnText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.deepForest,
  },

  cancelText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: "400",
  },
});
