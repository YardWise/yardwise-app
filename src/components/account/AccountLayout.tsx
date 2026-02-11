import { StyleSheet, View } from "react-native";

import { AccountHeader } from "../accountGlobals/AccountHeader";
import { AccountProviders } from "../accountGlobals/AccountProviders";

import { AccountPlanCard } from "./AccountPlanCard";
import { AccountProCreditsCard } from "./AccountProCreditsCard";
import { AccountSecurity } from "./AccountSecurity";

import { AccountAssetsSection } from "../accountGlobals/AccountAssetsSection";

import type { AccountProvider } from "./AccountHeader";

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
    <View style={styles.container}>
      <AccountHeader
        email={email}
        plan="Free"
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

      <AccountProCreditsCard proCredits={proCredits} />

      {/* <AccountAddresses
        count={addressCount}
        plan="Free"
        onManage={onManageAddresses}
      /> */}

      {/* <AccountReports count={reportCount} plan="Free" onView={onViewReports} /> */}

      <AccountPlanCard plan={plan} onUpgrade={onUpgrade} />

      <AccountProviders providers={providers} onManage={onManageProviders} />

      <AccountSecurity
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
    paddingTop: 100,
  },
});
