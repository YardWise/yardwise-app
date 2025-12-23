import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

import { useAuth } from "../../src/auth/AuthContext";
import { verifyMagicLink } from "../../src/services/authApi";

export default function AuthCallback() {
  const { token } = useLocalSearchParams<{ token?: string }>();
  const router = useRouter();
  const { setAuth } = useAuth();

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token || typeof token !== "string") {
      setError("Invalid or missing login token.");
      return;
    }

    async function run() {
      try {
        const result = await verifyMagicLink(token);

        setAuth({
          user: result.user,
          accessToken: result.accessToken,
          refreshToken: result.refreshToken,
        });
        // Redirect to dashboard (or home for now)
        router.replace("/");
      } catch (err) {
        console.error("Magic verify failed", err);
        setError("This login link is invalid or expired.");
      }
    }

    run();
  }, [token]);

  // --- UI STATES ---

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
