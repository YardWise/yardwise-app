const API_BASE = process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000/v1";

export async function requestMagicLink(email: string) {
  const res = await fetch(`${API_BASE}/auth/magic-link`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  if (!res.ok) throw new Error("Magic link request failed");
  return true;
}

export async function verifyMagicLink(token: string) {
  const res = await fetch(`${API_BASE}/auth/magic-verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token }),
  });

  if (!res.ok) throw new Error("Magic link verification failed");
  return res.json();
}

export async function fetchMe(accessToken: string) {
  const res = await fetch(`${API_BASE}/auth/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) throw new Error("Not authenticated");
  return res.json();
}

export async function logout(accessToken: string) {
  const res = await fetch(`${API_BASE}/auth/logout`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    throw new Error("Logout failed");
  }

  return true;
}

export async function refreshSession(refreshToken: string) {
  const res = await fetch(`${API_BASE}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });

  if (!res.ok) throw new Error("Refresh failed");
  return res.json();
}
