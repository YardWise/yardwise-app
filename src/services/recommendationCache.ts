import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

/**
 * Generic cached recommendation session.
 * The cache does NOT care about payload shape.
 */
export type CachedRecommendation<T = unknown> = {
  recommendationId: string;
  createdAt: number;
  expiresAt: number;

  // Optional metadata (routing / UX only)
  address?: string;

  // Opaque payload owned entirely by the recommendation page
  payload: T;
};

const CACHE_KEY = "yardwise:recommendation:latest";

/**
 * Save a completed recommendation session to device cache.
 */
export async function saveCachedRecommendation<T>(
  data: CachedRecommendation<T>,
): Promise<void> {
  try {
    const serialized = JSON.stringify(data);

    if (Platform.OS === "web") {
      try {
        sessionStorage.setItem(CACHE_KEY, serialized);
      } catch {
        // sessionStorage can fail in private mode — ignore
      }
    } else {
      await AsyncStorage.setItem(CACHE_KEY, serialized);
    }
  } catch {
    // cache failure should never block UX
  }
}

/**
 * Load cached recommendation session if present and valid.
 */
export async function loadCachedRecommendation<
  T,
>(): Promise<CachedRecommendation<T> | null> {
  try {
    let raw: string | null = null;

    if (Platform.OS === "web") {
      try {
        raw = sessionStorage.getItem(CACHE_KEY);
      } catch {
        return null;
      }
    } else {
      raw = await AsyncStorage.getItem(CACHE_KEY);
    }

    if (!raw) return null;

    const parsed = JSON.parse(raw) as CachedRecommendation<T>;

    // TTL enforcement
    if (Date.now() > parsed.expiresAt) {
      await clearCachedRecommendation();
      return null;
    }

    return parsed;
  } catch {
    await clearCachedRecommendation();
    return null;
  }
}

/**
 * Clear cached recommendation session.
 */
export async function clearCachedRecommendation(): Promise<void> {
  try {
    if (Platform.OS === "web") {
      try {
        sessionStorage.removeItem(CACHE_KEY);
      } catch {
        // noop
      }
    } else {
      await AsyncStorage.removeItem(CACHE_KEY);
    }
  } catch {
    // noop
  }
}
