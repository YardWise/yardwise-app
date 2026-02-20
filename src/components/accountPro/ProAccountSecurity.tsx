import { useState } from "react";
import { Platform, Pressable, StyleSheet, View } from "react-native";

import { colors } from "../../theme/colors";
import { ConfirmModal } from "../UI/ConfirmModal";
import { Text } from "../UI/Text";

export interface ProAccountSecurityProps {
  onLogout: () => void;
  onDeleteAccount: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function ProAccountSecurity({
  onLogout,
  onDeleteAccount,
  onPrivacy,
  onTerms,
}: ProAccountSecurityProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Account</Text>

      <View style={styles.actions}>
        <Pressable
          onPress={onLogout}
          style={({ hovered }) => [
            styles.actionRow,
            Platform.OS === "web" && hovered && { opacity: 0.6 },
          ]}
        >
          <Text style={styles.actionText}>Sign out</Text>
          <Text style={styles.actionArrow}>→</Text>
        </Pressable>

        <View style={styles.rowDivider} />

        <Pressable
          onPress={() => setConfirmOpen(true)}
          style={({ hovered }) => [
            styles.actionRow,
            Platform.OS === "web" && hovered && { opacity: 0.6 },
          ]}
        >
          <Text style={styles.destructiveText}>Delete account</Text>
          <Text style={styles.destructiveArrow}>→</Text>
        </Pressable>
      </View>

      <View style={styles.legalRow}>
        <Pressable
          onPress={onPrivacy}
          style={({ hovered }) => [
            Platform.OS === "web" && hovered && { opacity: 0.6 },
          ]}
        >
          <Text style={styles.legalText}>Privacy policy</Text>
        </Pressable>
        <Text style={styles.dot}>·</Text>
        <Pressable
          onPress={onTerms}
          style={({ hovered }) => [
            Platform.OS === "web" && hovered && { opacity: 0.6 },
          ]}
        >
          <Text style={styles.legalText}>Terms of service</Text>
        </Pressable>
      </View>

      <ConfirmModal
        visible={confirmOpen}
        title="Delete your account?"
        message="This will permanently delete your account, saved addresses, reports, and subscriptions. This action cannot be undone."
        confirmLabel="Delete account"
        destructive
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          onDeleteAccount();
        }}
      />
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
    gap: 14,
  },

  title: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  actions: {
    gap: 0,
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },

  actionText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.textPrimary,
  },

  actionArrow: {
    fontSize: 14,
    color: colors.textSecondary,
  },

  rowDivider: {
    height: 1,
    backgroundColor: "rgba(0,0,0,0.06)",
  },

  destructiveText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.error ?? "#B42318",
  },

  destructiveArrow: {
    fontSize: 14,
    color: colors.error ?? "#B42318",
    opacity: 0.6,
  },

  legalRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.06)",
  },

  legalText: {
    fontSize: 12,
    color: colors.textSecondary,
  },

  dot: {
    color: colors.textSecondary,
    opacity: 0.5,
  },
});
