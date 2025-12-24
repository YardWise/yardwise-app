import { clearTokens, loadTokens, saveTokens } from "../auth/tokenStorage";
import { refreshSession } from "./authApi";

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessTokenSingleFlight(): Promise<string | null> {
  const { refreshToken } = await loadTokens();
  if (!refreshToken) return null;

  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const refreshed = await refreshSession(refreshToken);
        await saveTokens(refreshed);
        return refreshed.accessToken;
      } catch {
        await clearTokens();
        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
}

function withAuthHeader(init: RequestInit | undefined, token: string | null) {
  const headers = new Headers(init?.headers || {});
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return { ...(init || {}), headers };
}

export async function authFetch(input: RequestInfo, init?: RequestInit) {
  const { accessToken } = await loadTokens();

  // 1st attempt
  let res = await fetch(input, withAuthHeader(init, accessToken));

  // Refresh + retry once on 401
  if (res.status === 401) {
    const fresh = await refreshAccessTokenSingleFlight();
    if (!fresh) return res;
    res = await fetch(input, withAuthHeader(init, fresh));
  }

  return res;
}
