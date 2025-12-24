import { Slot, usePathname, useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { useAuth } from "../../src/auth/AuthContext";
import { setReturnTo } from "../../src/auth/returnTo";

export default function ProtectedLayout() {
  const { status } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === "unauthenticated") {
      // capture intent once
      setReturnTo(pathname);
      router.replace("/login");
    }
  }, [status, pathname]);

  if (status === "hydrating" || status === "refreshing") {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (status !== "authenticated") {
    return null;
  }

  return <Slot />;
}
