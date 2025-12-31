import { StyleSheet, View } from "react-native";
import { ProAccountHeader } from "./ProAccountHeader";
import { ProAccountSecurity } from "./ProAccountSecurity";
import { ProSavedAddresses } from "./ProSavedAddresses";
import { ProSavedReports } from "./ProSavedReports";
import { ProSubscriptionManagement } from "./ProSubsManagement";

type ProAccountLayoutProps = {
  email: string | null;

  subscriptionStartedAt: string;
  subscriptionCurrentPeriodEnd?: string | null;
  subscriptionStatus: "active" | "trialing" | "past_due" | "canceled";
  subscriptionCancelAtPeriodEnd?: boolean;

  onCancelSubscription?: () => void;
  onResumeSubscription?: () => void;

  onViewReports?: () => void;
  onManageAddresses?: () => void;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
};

export function ProAccountLayout({
  email,
  subscriptionStartedAt,
  subscriptionCurrentPeriodEnd,
  subscriptionStatus,
  subscriptionCancelAtPeriodEnd,

  onCancelSubscription,
  onResumeSubscription,

  onViewReports,
  onManageAddresses,
  onLogout,
  onDeleteAccount,
  onPrivacy,
  onTerms,
}: ProAccountLayoutProps) {
  return (
    <View style={styles.container}>
      <ProAccountHeader email={email} />

      <ProSavedAddresses
        addresses={[]}
        onManageAddresses={onManageAddresses}
      />

      <ProSavedReports reports={[]} onViewReports={onViewReports} />

      <ProSubscriptionManagement
        startedAt={subscriptionStartedAt}
        currentPeriodEnd={subscriptionCurrentPeriodEnd}
        status={subscriptionStatus}
        cancelAtPeriodEnd={subscriptionCancelAtPeriodEnd}
        onCancel={onCancelSubscription}
        onResume={onResumeSubscription}
      />

      <ProAccountSecurity
        onLogout={onLogout}
        onDeleteAccount={onDeleteAccount}
        onPrivacy={onPrivacy}
        onTerms={onTerms}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    width: "100%",
    padding: 16,
    gap: 24,
  },
});
