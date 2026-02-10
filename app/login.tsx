import { Redirect, router } from "expo-router";
import Head from "expo-router/head";
import React from "react";
import { useAuth } from "../src/auth/AuthContext";
import AuthLayout from "../src/components/auth/AuthLayout";
import Footer from "../src/components/Layout/Footer";
import Screen from "../src/components/Layout/Screen";

export default function LoginPage() {
  const { status } = useAuth();

  // While auth state is resolving, render nothing
  if (status === "hydrating" || status === "refreshing") {
    return null;
  }

  // Already logged in → never allow /login
  if (status === "authenticated") {
    try {
      const raw = localStorage.getItem("yardwise:recommendation:latest");

      if (!raw) {
        return <Redirect href="/account" />;
      }

      const cached = JSON.parse(raw);

      if (!cached.expiresAt || Date.now() > cached.expiresAt) {
        localStorage.removeItem("yardwise:recommendation:latest");
        return <Redirect href="/account" />;
      }

      // Saved report → reports list
      if (cached.authState === "saved") {
        localStorage.removeItem("yardwise:recommendation:latest");
        return <Redirect href="/account/reports?firstLogin=1" />;
      }

      // Unsaved → no resume possible
      localStorage.removeItem("yardwise:recommendation:latest");
      return <Redirect href="/account" />;
    } catch {
      localStorage.removeItem("yardwise:recommendation:latest");
      return <Redirect href="/account" />;
    }
  }

  // Not logged in → show login UI
  return (
    <>
      <Head>
        <title>
          YardWise — Login Access your YardWise account to view your
          personalized soil insights, lawn care history, and updated
          recommendations.
        </title>
        <meta
          name="description"
          content="View our affordable lawn care and soil analysis plans."
        />
      </Head>
      <Screen>
        <AuthLayout onExit={() => router.replace("/")} />
      </Screen>
      <Footer />
    </>
  );
}
