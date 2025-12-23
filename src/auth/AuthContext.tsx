import React, { createContext, useContext, useEffect, useState } from "react";
import { fetchMe, refreshSession } from "../services/authApi";
import { clearTokens, loadTokens, saveTokens } from "./tokenStorage";

type AuthUser = {
  id: string;
  email: string;
};

type AuthContextType = {
  user: AuthUser | null;
  accessToken: string | null;
  hydrated: boolean;
  setAuth: (data: {
    user: AuthUser;
    accessToken: string;
    refreshToken: string;
  }) => Promise<void>;
  clearAuth: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  async function setAuth(data: {
    user: AuthUser;
    accessToken: string;
    refreshToken: string;
  }) {
    setUser(data.user);
    setAccessToken(data.accessToken);
    await saveTokens({
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    });
  }

  async function clearAuth() {
    setUser(null);
    setAccessToken(null);
    await clearTokens();
  }

  // 🔄 Hydrate on app load
  useEffect(() => {
    async function hydrate() {
      const { accessToken, refreshToken } = await loadTokens();

      if (!accessToken) {
        setHydrated(true);
        return;
      }

      try {
        const me = await fetchMe(accessToken);
        setUser(me);
        setAccessToken(accessToken);
      } catch {
        if (!refreshToken) {
          await clearAuth();
          setHydrated(true);
          return;
        }

        try {
          const refreshed = await refreshSession(refreshToken);
          await saveTokens(refreshed);

          const me = await fetchMe(refreshed.accessToken);
          setUser(me);
          setAccessToken(refreshed.accessToken);
        } catch {
          await clearAuth();
        }
      } finally {
        setHydrated(true);
      }
    }

    hydrate();
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, accessToken, hydrated, setAuth, clearAuth }}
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
