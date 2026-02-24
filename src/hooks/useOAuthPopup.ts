/**
 * useOAuthPopup
 *
 * Opens an OAuth provider in a centred popup window instead of a full-page
 * redirect.  After the backend finishes its OAuth dance it redirects the
 * popup to app/auth/oauth-callback.tsx which posts a message back here.
 *
 * Two auth paths are supported:
 *  - Token path   : popup sends { accessToken, refreshToken } → setAuth()
 *  - Cookie path  : popup sends no tokens → refreshFromSession() (withCredentials)
 *
 * Usage:
 *   const { openPopup, status, error, reset } = useOAuthPopup();
 *   <Button onPress={() => openPopup("google")} />
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { Platform } from "react-native";
import { useAuth } from "../auth/AuthContext";
import { OAUTH_PROVIDERS, fetchMe } from "../services/authApi";

// ─── Types ────────────────────────────────────────────────────────────────────

export type PopupStatus =
  | "idle"      // nothing happening
  | "opening"   // window.open called, not yet confirmed open
  | "waiting"   // popup open, waiting for postMessage
  | "success"   // auth completed
  | "error";    // something went wrong (blocked, timed out, denied)

type OAuthSuccessMessage = {
  type: "OAUTH_SUCCESS";
  accessToken: string | null;
  refreshToken: string | null;
};

type OAuthErrorMessage = {
  type: "OAUTH_ERROR";
  error: string;
};

type OAuthMessage = OAuthSuccessMessage | OAuthErrorMessage;

export type UseOAuthPopupReturn = {
  openPopup: (provider: keyof typeof OAUTH_PROVIDERS) => void;
  status: PopupStatus;
  error: string | null;
  reset: () => void;
};

// ─── Constants ────────────────────────────────────────────────────────────────

const POPUP_WIDTH = 520;
const POPUP_HEIGHT = 650;
/** Close the popup after this duration with no response (5 min). */
const TIMEOUT_MS = 5 * 60 * 1000;
/** How often to poll whether the user manually closed the popup. */
const POLL_INTERVAL_MS = 500;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function buildPopupFeatures(): string {
  // Centre the popup relative to the current window (handles multi-monitor).
  const left = Math.max(
    0,
    window.screenX + (window.outerWidth - POPUP_WIDTH) / 2
  );
  const top = Math.max(
    0,
    window.screenY + (window.outerHeight - POPUP_HEIGHT) / 2
  );

  return [
    `width=${POPUP_WIDTH}`,
    `height=${POPUP_HEIGHT}`,
    `left=${left}`,
    `top=${top}`,
    "toolbar=no",
    "menubar=no",
    "scrollbars=yes",
    "resizable=yes",
    "status=no",
    "location=yes", // keep URL bar visible — trust signal for users
  ].join(",");
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useOAuthPopup(): UseOAuthPopupReturn {
  const { setAuth, refreshFromSession } = useAuth();

  const [status, setStatus] = useState<PopupStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  // Refs so that cleanup/timeout closures always see the latest values
  // without needing to be recreated.
  const popupRef = useRef<Window | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const listenerRef = useRef<((e: MessageEvent) => void) | null>(null);
  /** True once OAUTH_SUCCESS or OAUTH_ERROR has been handled. */
  const resolvedRef = useRef(false);

  // ── Cleanup ───────────────────────────────────────────────────────────────

  const cleanup = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
    if (listenerRef.current) {
      window.removeEventListener("message", listenerRef.current);
      listenerRef.current = null;
    }
    popupRef.current = null;
  }, []);

  // Close popup + clean up on unmount (e.g. user navigates away mid-flow)
  useEffect(() => {
    return () => {
      popupRef.current?.close();
      cleanup();
    };
  }, [cleanup]);

  // ── Public reset ──────────────────────────────────────────────────────────

  const reset = useCallback(() => {
    popupRef.current?.close();
    cleanup();
    resolvedRef.current = false;
    setStatus("idle");
    setError(null);
  }, [cleanup]);

  // ── openPopup ─────────────────────────────────────────────────────────────

  const openPopup = useCallback(
    (provider: keyof typeof OAUTH_PROVIDERS) => {
      if (Platform.OS !== "web") return;

      // Reset any leftover state from a previous attempt.
      reset();
      resolvedRef.current = false;
      setStatus("opening");

      const url = OAUTH_PROVIDERS[provider]?.url;
      if (!url) {
        setStatus("error");
        setError(`Unknown OAuth provider: "${provider}"`);
        return;
      }

      // ── Open popup ──────────────────────────────────────────────────────
      const popup = window.open(url, "yardwise_oauth", buildPopupFeatures());

      if (!popup || popup.closed) {
        setStatus("error");
        setError(
          "Popup was blocked by your browser. " +
            "Please allow popups for this site, then try again."
        );
        return;
      }

      popupRef.current = popup;
      setStatus("waiting");

      // ── Message handler ─────────────────────────────────────────────────
      // Both the popup and the parent window share the same origin
      // (getyardwise.com), so we validate against window.location.origin.
      const allowedOrigin = window.location.origin;

      const onMessage = async (e: MessageEvent<OAuthMessage>) => {
        // 1. Origin guard — reject anything not from our own origin.
        if (e.origin !== allowedOrigin) return;

        // 2. Shape guard — must have a known type.
        const data = e.data;
        if (!data || typeof data.type !== "string") return;

        if (data.type === "OAUTH_ERROR") {
          cleanup();
          resolvedRef.current = true;
          setStatus("error");
          setError(
            (data as OAuthErrorMessage).error || "OAuth sign-in failed."
          );
          return;
        }

        if (data.type === "OAUTH_SUCCESS") {
          cleanup();
          resolvedRef.current = true;

          const { accessToken, refreshToken } =
            data as OAuthSuccessMessage;

          try {
            if (accessToken && refreshToken) {
              // ── Token path ───────────────────────────────────────────
              // Backend included tokens in the redirect URL.
              // Fetch user then hydrate AuthContext the same way magic
              // link does.
              const user = await fetchMe(accessToken);
              await setAuth({ user, accessToken, refreshToken });
            } else {
              // ── Cookie path ──────────────────────────────────────────
              // Backend set an HTTP-only cookie; no tokens in the URL.
              // refreshFromSession calls /me with withCredentials: true.
              await refreshFromSession();
            }
            setStatus("success");
          } catch {
            setStatus("error");
            setError("Sign-in succeeded but session setup failed. Please refresh.");
          }
        }
      };

      listenerRef.current = onMessage;
      window.addEventListener("message", onMessage);

      // ── Timeout ─────────────────────────────────────────────────────────
      timeoutRef.current = setTimeout(() => {
        if (!resolvedRef.current) {
          cleanup();
          popup.close();
          setStatus("error");
          setError("Sign-in timed out. Please try again.");
        }
      }, TIMEOUT_MS);

      // ── Poll for user-dismissed popup ───────────────────────────────────
      // If the user closes the popup manually no message is ever sent.
      pollRef.current = setInterval(() => {
        if (popup.closed) {
          clearInterval(pollRef.current!);
          pollRef.current = null;
          if (!resolvedRef.current) {
            cleanup();
            // User dismissed — return to idle silently, not an error.
            setStatus("idle");
          }
        }
      }, POLL_INTERVAL_MS);
    },
    [setAuth, refreshFromSession, reset, cleanup]
  );

  return { openPopup, status, error, reset };
}
