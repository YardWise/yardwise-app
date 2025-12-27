import { StyleSheet, View } from "react-native";


import { AccountAddress } from "./AccountAddress";
import { AccountHeader } from "./AccountHeader";
import { AccountPlanCard } from "./AccountPlanCard";
import { AccountProviders } from "./AccountProviders";
import { AccountReports } from "./AccountReports";
import { AccountSecurity } from "./AccountSecurity";

import type { AccountProvider } from "./AccountHeader";

export interface AccountLayoutProps {
  email: string | null;
  providers: AccountProvider[];

  plan: "Free" | "Pro";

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
      <AccountHeader email={email} providers={providers} />

      <AccountPlanCard plan={plan} onUpgrade={onUpgrade} />

      <AccountAddress
        count={addressCount}
        onManage={onManageAddresses}
      />

      <AccountReports
        count={reportCount}
        onView={onViewReports}
      />

      <AccountProviders
        providers={providers}
        onManage={onManageProviders}
      />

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
  },
});
