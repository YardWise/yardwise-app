import { StyleSheet, View } from "react-native";
import type { AccountProvider } from "../accountGlobals/AccountHeader";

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
    <View style={styles.page}>
      <View style={styles.container}>
        <AccountHeader email={email} plan="Pro" />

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
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    marginTop: 80,
  },

  container: {
    width: "100%",
    maxWidth: 860,
    alignSelf: "center",
    paddingHorizontal: 28,
    paddingTop: 32,
    paddingBottom: 80,
    gap: 12,
  },
});
