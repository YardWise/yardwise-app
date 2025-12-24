import axios from "axios";

const API_BASE =
  process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:8081";

type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

/**
 * Request magic login link
 */
export async function requestMagicLink(email: string): Promise<void> {
  await axios.post(`${API_BASE}/auth/magic-link`, { email });
}

/**
 * Verify magic link token
 */
export async function verifyMagicLink(
  token: string
): Promise<{
  user: any;
  accessToken: string;
  refreshToken: string;
}> {
  const res = await axios.post(`${API_BASE}/auth/magic-verify`, { token });
  return res.data;
}

/**
 * Refresh access token using refresh token
 */
export async function refreshSession(
  refreshToken: string
): Promise<AuthTokens> {
  const res = await axios.post(`${API_BASE}/auth/refresh`, {
    refreshToken,
  });
  return res.data;
}

/**
 * Fetch current user
 */
export async function fetchMe(accessToken: string) {
  const res = await axios.get(`${API_BASE}/auth/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return res.data;
}

/**
 * Logout session (invalidate refresh token server-side)
 */
export async function logoutSession(
  refreshToken: string
): Promise<void> {
  await axios.post(`${API_BASE}/auth/logout`, {
    refreshToken,
  });
}
