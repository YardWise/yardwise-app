import { Platform } from "react-native";

export function trackMetaEvent(event: string, params?: Record<string, any>) {
  if (Platform.OS !== "web") return;

  const w = window as any;
  if (typeof w.fbq === "function") {
    w.fbq("track", event, params || {});
  }
}
