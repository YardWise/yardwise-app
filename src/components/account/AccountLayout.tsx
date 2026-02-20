import { StyleSheet, View } from "react-native";

import { AccountHeader } from "../accountGlobals/AccountHeader";
import { AccountProviders } from "../accountGlobals/AccountProviders";
import { AccountAssetsSection } from "../accountGlobals/AccountAssetsSection";

import { AccountPlanCard } from "./AccountPlanCard";
import { AccountProCreditsCard } from "./AccountProCreditsCard";
import { AccountSecurity } from "./AccountSecurity";

import type { AccountProvider } from "../accountGlobals/AccountHeader";

export interface AccountLayoutProps {
  email: string | null;
  providers: AccountProvider[];

  plan: "Free" | "Pro";
  proCredits?: number | null;

  addressCount: number;
  reportCount: number;

  onUpgrade: () => void;
  onManageAddresses: () => void;
  onViewReports: () => void;
  onManageProviders: () => void;

  onLogout: () => void;
  onDeleteAccount: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function AccountLayout({
  email,
  providers,
  plan,
  proCredits,
  addressCount,
  reportCount,

  onUpgrade,
  onManageAddresses,
  onViewReports,
  onManageProviders,

  onLogout,
  onDeleteAccount,
  onPrivacy,
  onTerms,
}: AccountLayoutProps) {
  return (
    <View style={styles.page}>
      <View style={styles.container}>
        <AccountHeader email={email} plan="Free" />

        <AccountAssetsSection
          addressCount={addressCount}
          reportCount={reportCount}
          onManageAddresses={onManageAddresses ?? (() => {})}
          onViewReports={onViewReports ?? (() => {})}
          plan="Free"
        />

        {proCredits != null && proCredits > 0 && (
          <AccountProCreditsCard proCredits={proCredits} />
        )}

        <AccountPlanCard
          onBuyProReport={onUpgrade}
          onUpgradeSubscription={onUpgrade}
        />

        <AccountProviders providers={providers} onManage={onManageProviders} />

        <AccountSecurity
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
