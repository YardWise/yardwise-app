import { useRouter } from "expo-router";
import Head from 'expo-router/head';
import { useEffect, useState } from "react";

import { useAuth } from "../../src/auth/AuthContext";
import Footer from "../../src/components/Layout/Footer";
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
    summary?.entitlement?.plan === "pro" ? "Pro" : "Free";

  const subscriptionDetails = summary?.entitlement?.subscription?.details;

  const proCredits = summary?.entitlement?.proCredits;

  console.log("Account Page Summary: ", summary);


  const monthlyLimit = summary?.entitlement?.usage?.limit;
  const usedAmount = summary?.entitlement?.usage?.used;

  const remainingThisMonth = Math.max(
    (monthlyLimit ?? 0) - (usedAmount ?? 0),
    0
  )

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

      // console.log("Account Summary(): ", data);

      setSummary(data);
    } catch {
      // fail closed
    }
  }

  /* ------------------ SUBSCRIPTION PATCHER ------------------ */

  function patchSubscription(
    patch: Partial<
      NonNullable<
        Extract<AccountSummary["entitlement"], { plan: "pro" }>["subscription"]
      >["details"]
    >
  ) {
    setSummary((prev) => {
      if (!prev?.entitlement?.subscription?.details) return prev;

      return {
        ...prev,
        entitlement: {
          ...prev.entitlement,
          subscription: {
            ...prev.entitlement.subscription!,
            details: {
              ...prev.entitlement.subscription!.details,
              ...patch,
            },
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
    <>
      <Head>
        <title>Yardwise — Account</title>
        <meta name="description" content="Manage your YardWise profile, subscription preferences, and account settings in one place." />
      </Head>   

      <Screen>
        {summary?.entitlement?.plan === "pro" && subscriptionDetails ? (
          <ProAccountLayout
            email={user?.email ?? null}
            providers={loadingProviders ? [] : providers}
            addressCount={summary?.counts?.addresses ?? 0}
            reportCount={summary?.counts?.reports ?? 0}
            subscriptionStartedAt={subscriptionDetails.startedAt}
            subscriptionCurrentPeriodEnd={subscriptionDetails.currentPeriodEnd}
            subscriptionStatus={subscriptionDetails.status}
            subscriptionCancelAtPeriodEnd={subscriptionDetails.cancelAtPeriodEnd}

            monthlyLimit={monthlyLimit ?? 0}
            usedThisMonth={usedAmount ?? 0}
            remainingThisMonth={remainingThisMonth}

            onCancelSubscription={handleCancelSubscription}
            onResumeSubscription={handleResumeSubscription}
            onViewReports={() => router.push("/account/reports")}
            onManageAddresses={() => router.push("/account/addresses")}
            onManageProviders={() => router.push("/account/connected")}
            onLogout={async () => {
              await logout();
              router.replace("/");
            }}
            onDeleteAccount={handleDeleteAccount}
            onPrivacy={() => router.push("/privacy-policy")}
            onTerms={() => router.push("/terms-of-service")}
          />
        ) : (
          <AccountLayout
            email={user?.email ?? null}
            addressCount={summary?.counts?.addresses ?? 0}
            reportCount={summary?.counts?.reports ?? 0}
            providers={loadingProviders ? [] : providers}
            plan={plan}
            proCredits={proCredits ?? undefined}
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

      <Footer />
    </>
  );
}
