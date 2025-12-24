import { Platform } from "react-native";

const KEY = "yardwise_return_to";

export function setReturnTo(path: string) {
  if (Platform.OS === "web") {
    sessionStorage.setItem(KEY, path);
  }
}

export function getReturnTo(): string | null {
  if (Platform.OS === "web") {
    return sessionStorage.getItem(KEY);
  }
  return null;
}

export function clearReturnTo() {
  if (Platform.OS === "web") {
    sessionStorage.removeItem(KEY);
  }
}
