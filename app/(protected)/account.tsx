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

import { deleteAccount } from "../../src/services/authApi";

export default function AccountPage() {
  const router = useRouter();
  const { user, logout, accessToken } = useAuth();

  const [providers, setProviders] = useState<AccountProvider[]>([]);
  const [loadingProviders, setLoadingProviders] = useState(true);
  const [summary, setSummary] = useState<AccountSummary | null>(null);

  const plan: "Free" | "Pro" =
    summary?.subscription?.plan === "pro" ? "Pro" : "Free";

  const subscriptionDetails = summary?.subscription?.details;

  /* ------------------ LOADERS ------------------ */

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const linked = await getAuthProviders();
        if (mounted) setProviders(linked);
      } catch {
        if (mounted) setProviders([]);
      } finally {
        if (mounted) setLoadingProviders(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    refreshSummary();
  }, []);

  async function refreshSummary() {
    try {
      const data = await getAccountSummary();
      setSummary(data);
    } catch {
      // fail closed
    }
  }

  /* ------------------ SUBSCRIPTION PATCHER ------------------ */

  function patchSubscription(
    patch: Partial<AccountSummary["subscription"]["details"]>
  ) {
    setSummary((prev) => {
      if (!prev?.subscription?.details) return prev;

      return {
        ...prev,
        subscription: {
          ...prev.subscription,
          details: {
            ...prev.subscription.details,
            ...patch,
          },
        },
      };
    });
  }

  async function handleCancelSubscription() {
    patchSubscription({ cancelAtPeriodEnd: true });
    await refreshSummary();
  }

  async function handleResumeSubscription() {
    patchSubscription({ cancelAtPeriodEnd: false });
    await refreshSummary();
  }

  /* ------------------ DELETE ACCOUNT ------------------ */

  async function handleDeleteAccount() {
    if (!accessToken) return;

    try {
      await deleteAccount(accessToken);
      await logout();
      router.replace("/");
    } catch (err: any) {
      if (err?.response?.status === 409) {
        alert(
          "Please cancel your active subscription before deleting your account."
        );
        return;
      }

      console.error("Delete account failed:", err);
      alert("Something went wrong deleting your account.");
    }
  }

  /* ------------------ RENDER ------------------ */

  return (
    <Screen>
      {plan === "Pro" && subscriptionDetails ? (
        <ProAccountLayout
          email={user?.email ?? null}
          subscriptionStartedAt={subscriptionDetails.startedAt}
          subscriptionCurrentPeriodEnd={subscriptionDetails.currentPeriodEnd}
          subscriptionStatus={subscriptionDetails.status}
          subscriptionCancelAtPeriodEnd={subscriptionDetails.cancelAtPeriodEnd}
          onCancelSubscription={handleCancelSubscription}
          onResumeSubscription={handleResumeSubscription}
          onViewReports={() => router.push("/reports")}
          onManageAddresses={() => router.push("/addresses")}
          onLogout={async () => {
            await logout();
            router.replace("/");
          }}
          onDeleteAccount={handleDeleteAccount}
          onPrivacy={() => router.push("/privacy")}
          onTerms={() => router.push("/terms")}
        />
      ) : (
        <AccountLayout
          email={user?.email ?? null}
          addressCount={summary?.counts?.addresses ?? 0}
          reportCount={summary?.counts?.reports ?? 0}
          providers={loadingProviders ? [] : providers}
          plan={plan}
          onUpgrade={() => router.push("/pricing")}
          onManageAddresses={() => router.push("/account/addresses")}
          onViewReports={() => router.push("/account/reports")}
          onManageProviders={() => router.push("/account/connected")}
          onLogout={async () => {
            await logout();
            router.replace("/");
          }}
          onDeleteAccount={handleDeleteAccount}
          onPrivacy={() => router.push("/privacy-policy")}
          onTerms={() => router.push("/terms-of-service")}
        />
      )}
    </Screen>
  );
}
