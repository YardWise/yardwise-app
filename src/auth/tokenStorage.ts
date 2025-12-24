import { Platform } from "react-native";

const ACCESS_KEY = "yardwise_access_token";
const REFRESH_KEY = "yardwise_refresh_token";
const AUTH_SIGNAL_KEY = "yardwise_auth_signal";

// Web-safe storage helpers
async function setItem(key: string, value: string | null) {
  if (Platform.OS === "web") {
    if (value === null) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, value);
    }
  } else {
    // native async storage if/when added
  }
}

async function getItem(key: string): Promise<string | null> {
  if (Platform.OS === "web") {
    return localStorage.getItem(key);
  }
  return null;
}

function signalAuthChange() {
  if (Platform.OS === "web") {
    localStorage.setItem(AUTH_SIGNAL_KEY, String(Date.now()));
  }
}

export async function saveTokens(tokens: {
  accessToken: string;
  refreshToken: string;
}) {
  await setItem(ACCESS_KEY, tokens.accessToken);
  await setItem(REFRESH_KEY, tokens.refreshToken);
  signalAuthChange();
}

export async function loadTokens() {
  const accessToken = await getItem(ACCESS_KEY);
  const refreshToken = await getItem(REFRESH_KEY);
  return { accessToken, refreshToken };
}

export async function clearTokens() {
  await setItem(ACCESS_KEY, null);
  await setItem(REFRESH_KEY, null);
  signalAuthChange();
}
