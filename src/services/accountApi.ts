import axios from "axios";
import { getAccessToken } from "./tokenStorage";

const API_BASE = "https://yardwise-recommendation-api-489147753840.us-central1.run.app/v1";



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
 * Fetch linked authentication providers for current user
 * Normalizes backend response into a frontend-friendly array.
 */
export async function getAuthProviders(): Promise<AccountProvider[]> {
  const token = getAccessToken();
  const res = await axios.get<AuthProvidersResponse>(
    `${API_BASE}/auth/providers`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
});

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

  
export async function getAccountEntitlement() {
  const token = getAccessToken();
  if (!token) throw new Error("No access token");

  const res = await axios.get(`${API_BASE}/account/entitlement`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data.entitlement;
}


export type AccountSummary = {
  entitlement:
    | {
        plan: "pro";
        source: "subscription";
        subscription: {
          active: true;
          details: {
            startedAt: string;
            currentPeriodEnd: string | null;
            status: "active" | "trialing" | "past_due" | "canceled";
            cancelAtPeriodEnd: boolean;
          };
        };
        canGenerateProReport: boolean;      
        remainingProReports: number | null; 
        proCredits: number | null;           
      }
    | {
        plan: "free";
        source: null;
        subscription: null;
        canGenerateProReport: false;
        remainingProReports: 0;
        proCredits: 0;
      };
  counts: {
    addresses: number;
    reports: number;
  };
};


export async function getAccountSummary(): Promise<AccountSummary> {
  
  const token = getAccessToken();
  if (!token) throw new Error("No access token");

  const res = await axios.get(`${API_BASE}/account/summary`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  console.log("Fetched account summary:", res.data);

  return res.data;
}


export async function saveAccountAddress(payload: {
  label?: string;
  address: string;
  zip: string;
}) {
  const token = getAccessToken();
  if (!token) throw new Error("No access token");

  await axios.post(`${API_BASE}/account/addresses`, payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  // console.log("Saved address to account api called");
}


export type SaveReportResult = {
  saved: boolean;
  reportId: string | null;
  reason: string | null; // e.g. "FREE_REPORT_LIMIT_REACHED"
};

export async function saveAccountReport(payload: {
  addressKey: string;
  report: any; // you can tighten later with a type
}): Promise<SaveReportResult> {
  const token = getAccessToken();
  if (!token) throw new Error("No access token");

  const res = await axios.post(`${API_BASE}/account/reports`, payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
}

export async function getAccountAddresses(): Promise<{
  addresses: any[];
}> {
  const token = getAccessToken();
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(`${API_BASE}/account/addresses`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch account addresses");
  }

  return res.json();
}

export async function deleteAccountAddress(
  addressId: string
): Promise<{ success: boolean; skipped: boolean }> {
  const token = getAccessToken();
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(
    `${API_BASE}/account/addresses/${addressId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to delete address");
  }

  return res.json();
}

export async function getAccountReports(): Promise<{
  reports: any[];
}> {
  const token = getAccessToken();
  if (!token) {
    throw new Error("Not authenticated");
  }

  const res = await fetch(`${API_BASE}/account/reports`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch account reports");
  }

  return res.json();
}


export async function deleteAccountReport(
  reportId: string
): Promise<{ success: boolean }> {
  const token = getAccessToken();
  if (!token) {
    throw new Error("Not authenticated");
  }

  const res = await fetch(
    `${API_BASE}/account/reports/${reportId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to delete report");
  }

  return res.json();
}

export async function getAccountReportById(
  reportId: string
): Promise<{ report: any }> {
  const token = getAccessToken();
  if (!token) {
    throw new Error("Not authenticated");
  }

  const res = await axios.get(
    `${API_BASE}/account/reports/${reportId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  // console.log("Fetched report by ID:", res.data);
  return res.data;
}

export async function exportAccountReport(reportId: string) {
  const token = getAccessToken();
  if (!token) {
    throw new Error("Not authenticated");
  }

  const res = await axios.post(
    `${API_BASE}/account/reports/${reportId}/export`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      responseType: "blob", // IMPORTANT
    }
  );

  // console.log("Exported report, got blob:", res.data);

  return res.data; // Blob
}

export async function cancelSubscription() {
  const token = getAccessToken();
  // console.log("Cancelling subscription with token:", token);

  if (!token) throw new Error("No token");

  await axios.post(
    `${API_BASE}/billing/cancel-subscription`,
    {},
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
}

export async function resumeSubscription() {
  const token = getAccessToken();
  if (!token) throw new Error("No token");

  await axios.post(
    `${API_BASE}/billing/resume-subscription`,
    {},
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
}

export async function consumeProCredit(reportId: string) {
  const token = getAccessToken();
  if (!token) throw new Error("No token");

  const res = await axios.post(
    `${API_BASE}/account/reports/${reportId}/consume-credit`,
    {},
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data;
}