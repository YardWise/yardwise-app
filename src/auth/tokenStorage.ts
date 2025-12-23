import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const ACCESS_KEY = "yardwise_access_token";
const REFRESH_KEY = "yardwise_refresh_token";

async function setItem(key: string, value: string | null) {
  if (Platform.OS === "web") {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } else {
    if (value === null) await SecureStore.deleteItemAsync(key);
    else await SecureStore.setItemAsync(key, value);
  }
}

async function getItem(key: string): Promise<string | null> {
  if (Platform.OS === "web") {
    return localStorage.getItem(key);
  } else {
    return SecureStore.getItemAsync(key);
  }
}

export async function saveTokens(tokens: {
  accessToken: string;
  refreshToken: string;
}) {
  await setItem(ACCESS_KEY, tokens.accessToken);
  await setItem(REFRESH_KEY, tokens.refreshToken);
}

export async function loadTokens() {
  const accessToken = await getItem(ACCESS_KEY);
  const refreshToken = await getItem(REFRESH_KEY);
  return { accessToken, refreshToken };
}

export async function clearTokens() {
  await setItem(ACCESS_KEY, null);
  await setItem(REFRESH_KEY, null);
}
