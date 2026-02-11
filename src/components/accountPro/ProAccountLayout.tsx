import { StyleSheet, View } from "react-native";
import type { AccountProvider } from "../account/AccountHeader";

import { AccountAssetsSection } from "../accountGlobals/AccountAssetsSection";
import { AccountHeader } from "../accountGlobals/AccountHeader";
import { AccountProviders } from "../accountGlobals/AccountProviders";

import { ProAccountSecurity } from "./ProAccountSecurity";
import { ProSubscriptionManagement } from "./ProSubsManagement";

type ProAccountLayoutProps = {
  email: string | null;

  providers: AccountProvider[];
  addressCount: number;
  reportCount: number;

  subscriptionStartedAt: string;
  subscriptionCurrentPeriodEnd?: string | null;
  subscriptionStatus: "active" | "trialing" | "past_due" | "canceled";
  subscriptionCancelAtPeriodEnd?: boolean;

  monthlyLimit: number;
  usedThisMonth: number;
  remainingThisMonth: number;

  onCancelSubscription?: () => void;
  onResumeSubscription?: () => void;

  onViewReports?: () => void;
  onManageAddresses?: () => void;

  onManageProviders?: () => void;

  onLogout: () => void;
  onDeleteAccount: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
};

export function ProAccountLayout({
  email,
  providers,
  addressCount,
  reportCount,

  subscriptionStartedAt,
  subscriptionCurrentPeriodEnd,
  subscriptionStatus,
  subscriptionCancelAtPeriodEnd,

  monthlyLimit,
  usedThisMonth,
  remainingThisMonth,

  onCancelSubscription,
  onResumeSubscription,

  onViewReports,
  onManageAddresses,
  onManageProviders,

  onLogout,
  onDeleteAccount,
  onPrivacy,
  onTerms,
}: ProAccountLayoutProps) {
  return (
    <View style={styles.container}>
      <AccountHeader
        email={email}
        plan="Pro"
        providers={providers}
        showProviders
      />

      <AccountAssetsSection
        addressCount={addressCount}
        reportCount={reportCount}
        onManageAddresses={onManageAddresses ?? (() => {})}
        onViewReports={onViewReports ?? (() => {})}
        plan="Pro"
      />

      <ProSubscriptionManagement
        startedAt={subscriptionStartedAt}
        currentPeriodEnd={subscriptionCurrentPeriodEnd}
        status={subscriptionStatus}
        cancelAtPeriodEnd={subscriptionCancelAtPeriodEnd}
        monthlyLimit={monthlyLimit}
        usedThisMonth={usedThisMonth}
        remainingThisMonth={remainingThisMonth}
        onCancel={onCancelSubscription}
        onResume={onResumeSubscription}
      />

      <AccountProviders providers={providers} onManage={onManageProviders} />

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
    paddingHorizontal: 24,
    paddingTop: 100,
    paddingBottom: 40,
    gap: 36,
    maxWidth: 1100,
    alignSelf: "center",
  },
});
