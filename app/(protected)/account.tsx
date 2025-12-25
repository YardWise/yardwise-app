import { useRouter } from "expo-router";
import { useEffect, useState } from "react";

import { useAuth } from "../../src/auth/AuthContext";
import Screen from "../../src/components/Layout/Screen";
import { AccountLayout } from "../../src/components/account/AccountLayout";

import {
  getAuthProviders,
  type AccountProvider,
} from "../../src/services/authApi";

export default function AccountPage() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const [providers, setProviders] = useState<AccountProvider[]>([]);
  const [loadingProviders, setLoadingProviders] = useState(true);

  // v1 placeholders (safe, explicit)
  const plan: "Free" | "Pro" = "Free";
  const addressCount = 0;
  const reportCount = 0;

  useEffect(() => {
    let mounted = true;

    async function loadProviders() {
      try {
        const linked = await getAuthProviders();
        if (mounted) setProviders(linked);
      } catch {
        // Fail closed: show no providers instead of crashing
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

  return (
    <Screen>
      <AccountLayout
        email={user?.email ?? null}

        // While loading, pass empty array — UI handles gracefully
        providers={loadingProviders ? [] : providers}

        plan={plan}

        addressCount={addressCount}
        reportCount={reportCount}

        onUpgrade={() => router.push("/pricing")}
        onManageAddresses={() => router.push("/addresses")}
        onViewReports={() => router.push("/reports")}
        onManageProviders={() => router.push("/account/connected")}

        onLogout={async () => {
          await logout();
          router.replace("/");
        }}
        onDeleteAccount={() => router.push("/account/delete")}
        onPrivacy={() => router.push("/privacy")}
        onTerms={() => router.push("/terms")}
      />
    </Screen>
  );
}
