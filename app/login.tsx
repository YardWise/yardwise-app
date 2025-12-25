import { Redirect, router } from "expo-router";
import React from "react";
import { useAuth } from "../src/auth/AuthContext";
import Screen from "../src/components/Layout/Screen";
import AuthLayout from "../src/components/auth/AuthLayout";

export default function LoginPage() {
  const { status } = useAuth();

  // 🔄 While auth state is resolving, render nothing
  if (status === "hydrating" || status === "refreshing") {
    return null;
  }

  // ✅ Already logged in → never allow /login
  if (status === "authenticated") {
    return <Redirect href="/account" />;
  }

  // ❌ Not logged in → show login UI
  return (
    <Screen>
      <AuthLayout onExit={() => router.replace("/")} />
    </Screen>
  );
}
