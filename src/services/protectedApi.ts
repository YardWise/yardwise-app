import axios, { AxiosError, AxiosInstance } from "axios";
import { clearTokens, loadTokens, saveTokens } from "../auth/tokenStorage";
import { refreshSession } from "./authApi";

const API_BASE =
  process.env.EXPO_PUBLIC_API_URL ?? "https://yardwise-recommendation-api-489147753840.us-central1.run.app/v1";

//  single-flight refresh lock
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

//  Axios instance for protected calls
const protectedApi: AxiosInstance = axios.create({
  baseURL: API_BASE,
  withCredentials: false,
});

//  Request interceptor — inject access token
protectedApi.interceptors.request.use(async (config) => {
  const { accessToken } = await loadTokens();
  if (accessToken) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// Response interceptor — refresh & retry once
protectedApi.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const originalRequest: any = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      const fresh = await refreshAccessTokenSingleFlight();
      if (!fresh) {
        await clearTokens();
        return Promise.reject(error);
      }

      originalRequest.headers.Authorization = `Bearer ${fresh}`;
      return protectedApi(originalRequest);
    }

    return Promise.reject(error);
  }
);

export default protectedApi;
