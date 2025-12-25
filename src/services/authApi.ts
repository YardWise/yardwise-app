import axios from "axios";

const API_BASE =
  process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000/v1";

type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type AccountProvider = "magic" | "google" | "microsoft";

interface AuthProvidersResponse {
  email: string;
  providers: {
    magic: boolean;
    google: { linked: boolean; linkedAt?: string };
    microsoft: { linked: boolean; linkedAt?: string };
  };
  createdAt: string | null;
  lastLoginAt: string | null;
}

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
  console.log("Res URL: ", res)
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

/**
 * Fetch linked authentication providers for current user
 * Normalizes backend response into a frontend-friendly array.
 */
export async function getAuthProviders(): Promise<AccountProvider[]> {
  const res = await axios.get<AuthProvidersResponse>(
    "/v1/auth/providers",
    {
      withCredentials: true, // IMPORTANT: matches your auth model
    }
  );

  const providers: AccountProvider[] = [];

  if (res.data.providers.magic) {
    providers.push("magic");
  }

  if (res.data.providers.google?.linked) {
    providers.push("google");
  }

  if (res.data.providers.microsoft?.linked) {
    providers.push("microsoft");
  }

  return providers;
}

