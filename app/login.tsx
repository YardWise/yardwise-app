import { router } from "expo-router";
import React from "react";
import Screen from "../src/components/Layout/Screen";
import AuthLayout from "../src/components/auth/AuthLayout";

export default function LoginPage() {
  return (
    <Screen>
      <AuthLayout onExit={() => router.replace("/")}  />
    </Screen>
  );
}
