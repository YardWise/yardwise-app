import { useRouter } from "expo-router";
import { useEffect, useState } from "react";

import { useAuth } from "../../src/auth/AuthContext";
import Screen from "../../src/components/Layout/Screen";

import { AccountLayout } from "../../src/components/account/AccountLayout";
import { ProAccountLayout } from "../../src/components/accountPro/ProAccountLayout";


import {
  getAccountSummary,
  getAuthProviders,
  type AccountProvider,
  type AccountSummary,
} from "../../src/services/accountApi";

export default function AccountPage() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const [providers, setProviders] = useState<AccountProvider[]>([]);
  const [loadingProviders, setLoadingProviders] = useState(true);
  const [summary, setSummary] = useState<AccountSummary | null>(null);

  console.log("AccountPage - user:", user);

  const plan: "Free" | "Pro" =
    summary?.subscription?.plan === "pro" ? "Pro" : "Free";

  const addressCount = summary?.counts?.addresses ?? 0;
  const reportCount = summary?.counts?.reports ?? 0;

  const subscriptionDetails = summary?.subscription?.details;

  console.log("Subscription Details:", summary);
  // Load auth providers
  useEffect(() => {
    let mounted = true;

    async function loadProviders() {
      try {
        const linked = await getAuthProviders();
        if (mounted) setProviders(linked);
      } catch {
        if (mounted) setProviders([]);
      } finally {
        if (mounted) setLoadingProviders(false);
      }
    }

    loadProviders();
    return () => {
      mounted = false;
    };
  }, []);

  // Load account summary
  useEffect(() => {
    let mounted = true;

    async function loadSummary() {
      try {
        const data = await getAccountSummary();
        if (mounted) setSummary(data);
      } catch {
        // fail closed
      }
    }

    loadSummary();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <Screen>
      {plan === "Pro" ? (
        <ProAccountLayout
          email={user?.email ?? null}

          subscriptionStartedAt={subscriptionDetails?.startedAt!}
          subscriptionCurrentPeriodEnd={subscriptionDetails?.currentPeriodEnd ?? null}
          subscriptionStatus={subscriptionDetails?.status!}

          onViewReports={() => router.push("/reports")}
          onManageAddresses={() => router.push("/addresses")}

          onLogout={async () => {
            await logout();
            router.replace("/");
          }}
          onDeleteAccount={() => router.push("/account/delete")}
          onPrivacy={() => router.push("/privacy")}
          onTerms={() => router.push("/terms")}
        />
      ) : (
        <AccountLayout
          email={user?.email ?? null}
          addressCount={addressCount}
          reportCount={reportCount}
          providers={loadingProviders ? [] : providers}
          plan={plan}
          addressCount={addressCount}
          reportCount={reportCount}

          onUpgrade={() => router.push("/pricing")}
          onManageAddresses={() => router.push("/account/addresses")}
          onViewReports={() => router.push("/account/reports")}
          onManageProviders={() => router.push("/account/connected")}

          onLogout={async () => {
            await logout();
            router.replace("/");
          }}
          onDeleteAccount={() => router.push("/account/delete")}
          onPrivacy={() => router.push("/privacy-policy")}
          onTerms={() => router.push("/terms-of-service")}

        />
      )}
    </Screen>
  );
}
