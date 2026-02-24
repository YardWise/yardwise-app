/**
 * app/auth/oauth-callback.tsx
 *
 * The backend redirects to this page after a successful (or failed) OAuth
 * dance. It runs inside the popup window opened by useOAuthPopup.
 *
 * Behaviour:
 *  - In popup context  → postMessage to opener then close.
 *  - Direct navigation → redirect to /account (graceful fallback).
 *
 * URL params the backend may include:
 *   ?access_token=...&refresh_token=...   (token-based sessions)
 *   ?error=...                            (OAuth provider error)
 *   (no params)                           (cookie-only sessions)
 */
import { useLocalSearchParams, useRouter } from "expo-router";
import Head from "expo-router/head";
import { useEffect } from "react";
import { ActivityIndicator, Platform, StyleSheet, Text, View } from "react-native";

type Params = {
  access_token?: string;
  refresh_token?: string;
  error?: string;
};

export default function OAuthCallback() {
  const { access_token, refresh_token, error } = useLocalSearchParams<Params>();
  const router = useRouter();

  useEffect(() => {
    if (Platform.OS !== "web") {
      // Native: not a popup flow — navigate home
      router.replace("/");
      return;
    }

    // Determine the trusted origin once (same for popup and parent)
    const targetOrigin = window.location.origin;
    const hasOpener = !!window.opener && !window.opener.closed;

    if (error) {
      if (hasOpener) {
        window.opener.postMessage(
          { type: "OAUTH_ERROR", error: decodeURIComponent(error) },
          targetOrigin
        );
        window.close();
      } else {
        router.replace("/login?error=oauth_failed");
      }
      return;
    }

    if (hasOpener) {
      window.opener.postMessage(
        {
          type: "OAUTH_SUCCESS",
          // Tokens are optional — backend may use cookies only.
          // When present they let the parent immediately call setAuth
          // without an extra network round-trip.
          accessToken: access_token ?? null,
          refreshToken: refresh_token ?? null,
        },
        targetOrigin
      );
      // Small delay so the message is guaranteed to be dispatched
      // before the window closes.
      setTimeout(() => window.close(), 100);
    } else {
      // Direct-navigation fallback (e.g. user opened the URL manually)
      router.replace("/account");
    }
  }, []);

  return (
    <>
      <Head>
        <title>YardWise — Signing in…</title>
        <meta name="robots" content="noindex" />
      </Head>

      <View style={styles.root}>
        <ActivityIndicator size="large" color="#24452E" />
        <Text style={styles.label}>Completing sign-in…</Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FAFAF8",
  },
  label: {
    marginTop: 14,
    fontSize: 15,
    color: "#6B7280",
  },
});
