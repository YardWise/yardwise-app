
export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;


  return localStorage.getItem("yardwise_access_token");
}
