import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

import { useAuth } from "../../src/auth/AuthContext";
import { verifyMagicLink } from "../../src/services/authApi";
import { getReturnTo, clearReturnTo } from "../../src/auth/returnTo";

export default function AuthCallback() {
  const { token } = useLocalSearchParams<{ token?: string }>();
  const router = useRouter();
  const { setAuth } = useAuth();

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function run() {
      // ✅ TS-safe narrowing happens HERE
      if (!token || typeof token !== "string") {
        setError("Invalid or missing login token.");
        return;
      }

      try {
        const result = await verifyMagicLink(token);

        await setAuth({
          user: result.user,
          accessToken: result.accessToken,
          refreshToken: result.refreshToken,
        });

        // 🔁 Step 2: return user to intended route
        const returnTo = getReturnTo();
        clearReturnTo();

        router.replace(returnTo ?? "/account");
      } catch (err) {
        // console.error("Magic verify failed", err);
        setError("This login link is invalid or expired.");
      }
    }

    run();
  }, [token]);

  // ---------- UI STATES ----------

  if (error) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ fontSize: 16, fontWeight: "500", marginBottom: 8 }}>
          Login failed
        </Text>
        <Text style={{ color: "#6B7280", textAlign: "center" }}>
          {error}
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <ActivityIndicator size="large" />
      <Text style={{ marginTop: 12, color: "#6B7280" }}>
        Signing you in…
      </Text>
    </View>
  );
}
