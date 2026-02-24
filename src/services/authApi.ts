import axios from "axios";

const API_BASE =
  process.env.EXPO_PUBLIC_API_URL ?? "https://api.getyardwise.com/v1";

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
export async function verifyMagicLink(token: string): Promise<{
  user: any;
  accessToken: string;
  refreshToken: string;
}> {
  const res = await axios.post(`${API_BASE}/auth/magic-verify`, { token });
  // console.log("Res URL: ", res)
  return res.data;
}

/**
 * Refresh access token using refresh token
 */
export async function refreshSession(
  refreshToken: string,
): Promise<AuthTokens> {
  const res = await axios.post(`${API_BASE}/auth/refresh`, {
    refreshToken,
  });
  return res.data;
}

/**
 * Fetch current user (Bearer-token path — used by magic link + JWT flow)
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
 * Fetch current user using the HTTP-only session cookie set after OAuth.
 * No Authorization header — the browser sends the cookie automatically.
 *
 * The backend may return:
 *   { user, accessToken, refreshToken }  — hybrid: cookie + token bootstrap
 *   { id, email, ... }                  — cookie-only user object
 */
export async function fetchMeWithSession() {
  const res = await axios.get(`${API_BASE}/auth/me`, {
    withCredentials: true,
  });
  return res.data;
}

/**
 * Logout session (invalidate refresh token server-side)
 */
export async function logoutSession(refreshToken: string): Promise<void> {
  await axios.post(`${API_BASE}/auth/logout`, {
    refreshToken,
  });
}

/**
 * Permanently deletes the authenticated user's account.
 * Will fail with 409 if an active subscription exists.
 */
export async function deleteAccount(accessToken: string): Promise<void> {
  await axios.delete(`${API_BASE}/auth/delete-account`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

/**
 * Oath Providers Endpoints.
 */
export const OAUTH_PROVIDERS = {
  google: {
    label: "Google",
    url: `${API_BASE}/auth/oauth/google`,
  },
  microsoft: {
    label: "Microsoft",
    url: `${API_BASE}/auth/oauth/microsoft`,
  },
  // apple intentionally omitted for v1
};
