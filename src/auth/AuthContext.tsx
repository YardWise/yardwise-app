import React, { createContext, useContext, useEffect, useState } from "react";
import { Platform, AppState } from "react-native";
import {
  fetchMe,
  fetchMeWithSession,
  refreshSession,
  logoutSession,
} from "../services/authApi";
import { clearTokens, loadTokens, saveTokens } from "./tokenStorage";

type AuthUser = {
  id: string;
  email: string;
};

type AuthStatus =
  | "hydrating"
  | "authenticated"
  | "unauthenticated"
  | "refreshing";

type AuthContextType = {
  user: AuthUser | null;
  accessToken: string | null;
  status: AuthStatus;
  setAuth: (data: {
    user: AuthUser;
    accessToken: string;
    refreshToken: string;
  }) => Promise<void>;
  clearAuth: () => Promise<void>;
  logout: () => Promise<void>;
  /**
   * Called after a cookie-based OAuth popup succeeds.
   * Hits /me with withCredentials so the browser sends the HTTP-only cookie.
   * If the backend returns tokens (hybrid mode) it calls setAuth normally.
   * If not, it sets the user directly (pure cookie-session mode).
   */
  refreshFromSession: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

// 🔒 single-flight refresh lock
let refreshPromise: Promise<string | null> | null = null;

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [status, setStatus] = useState<AuthStatus>("hydrating");

  async function setAuth(data: {
    user: AuthUser;
    accessToken: string;
    refreshToken: string;
  }) {
    setUser(data.user);
    setAccessToken(data.accessToken);
    setStatus("authenticated");

    await saveTokens({
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    });
  }

  async function clearAuth() {
    setUser(null);
    setAccessToken(null);
    setStatus("unauthenticated");
    await clearTokens();
  }

  async function refreshAccessTokenSingleFlight(
    refreshToken: string
  ): Promise<string | null> {
    if (!refreshPromise) {
      refreshPromise = (async () => {
        try {
          setStatus("refreshing");

          const refreshed = await refreshSession(refreshToken);
          await saveTokens(refreshed);

          setAccessToken(refreshed.accessToken);

          const me = await fetchMe(refreshed.accessToken);
          setUser(me);
          setStatus("authenticated");

          return refreshed.accessToken;
        } catch {
          await clearAuth();
          return null;
        } finally {
          refreshPromise = null;
        }
      })();
    }

    return refreshPromise;
  }

  // 🔄 Initial hydration
  useEffect(() => {
    async function hydrate() {
      const { accessToken, refreshToken } = await loadTokens();

      if (!accessToken) {
        setStatus("unauthenticated");
        return;
      }

      try {
        const me = await fetchMe(accessToken);
        setUser(me);
        setAccessToken(accessToken);
        setStatus("authenticated");
      } catch {
        if (!refreshToken) {
          await clearAuth();
          return;
        }

        await refreshAccessTokenSingleFlight(refreshToken);
      }
    }

    hydrate();
  }, []);

  // 🔁 Cross-tab sync (web)
  useEffect(() => {
    if (Platform.OS !== "web") return;

    const onStorage = async (e: StorageEvent) => {
      if (e.key !== "yardwise_auth_signal") return;

      const { accessToken } = await loadTokens();

      if (!accessToken) {
        await clearAuth();
        return;
      }

      try {
        const me = await fetchMe(accessToken);
        setUser(me);
        setAccessToken(accessToken);
        setStatus("authenticated");
      } catch {
        await clearAuth();
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // 🔁 Silent revalidation on focus (Step 3)
  async function revalidateSessionOnFocus() {
    if (status !== "authenticated") return;

    const { accessToken, refreshToken } = await loadTokens();

    if (!accessToken) {
      await clearAuth();
      return;
    }

    try {
      const me = await fetchMe(accessToken);
      setUser(me);
    } catch {
      if (!refreshToken) {
        await clearAuth();
        return;
      }

      await refreshAccessTokenSingleFlight(refreshToken);
    }
  }

  // 🌐 Web focus
  useEffect(() => {
    if (Platform.OS !== "web") return;

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        revalidateSessionOnFocus();
      }
    };

    window.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      window.removeEventListener("visibilitychange", onVisibilityChange);
  }, [status]);

  // 📱 Mobile foreground
  useEffect(() => {
    if (Platform.OS === "web") return;

    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        revalidateSessionOnFocus();
      }
    });

    return () => sub.remove();
  }, [status]);

  // 🔑 Cookie-session bootstrap (called after OAuth popup)
  async function refreshFromSession() {
    try {
      setStatus("refreshing");
      const data = await fetchMeWithSession();

      // Hybrid mode: backend returned tokens alongside the user.
      // Store them in localStorage so existing protectedApi calls keep working.
      if (data.accessToken && data.refreshToken) {
        const user: AuthUser = data.user ?? data;
        await setAuth({
          user,
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
        });
        return;
      }

      // Cookie-only mode: backend returned just the user object.
      // Mark authenticated without storing tokens; API calls will
      // rely on the HTTP-only cookie (withCredentials in protectedApi).
      const user: AuthUser = data.user ?? data;
      setUser(user);
      setStatus("authenticated");
    } catch {
      setStatus("unauthenticated");
      throw new Error("Session refresh failed after OAuth");
    }
  }

  // 🚪 STEP 4: Hardened logout
  async function logout() {
    // 1️⃣ Optimistic UI update
    setUser(null);
    setAccessToken(null);
    setStatus("unauthenticated");

    // 2️⃣ Cancel refresh in-flight
    refreshPromise = null;

    // 3️⃣ Capture refresh token before clearing
    const { refreshToken } = await loadTokens();

    // 4️⃣ Clear local tokens immediately
    await clearTokens();

    // 5️⃣ Notify other tabs
    if (Platform.OS === "web") {
      localStorage.setItem(
        "yardwise_auth_signal",
        Date.now().toString()
      );
    }

    // 6️⃣ Best-effort server logout
    if (refreshToken) {
      try {
        await logoutSession(refreshToken);
      } catch {
        // Intentionally ignore — session may already be revoked
      }
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        status,
        setAuth,
        clearAuth,
        logout,
        refreshFromSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
