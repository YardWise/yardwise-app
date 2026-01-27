// src/services/api.ts
import axios from "axios";
import { getAccessToken } from "./tokenStorage";

const BASE_URL = "https://api.getyardwise.com/v1";

export interface RecommendationResponse {
  query: { address: string };
  geocode: {
    formatted: string;
    lat: number;
    lng: number;
    state: string;
  };
  scores: any;
  recommendations: any;
  proAvailable: any;
  metadata: any;
}

// Normalize incoming route param
function normalizeAddress(raw: string): string {
  if (!raw) return "";

  const decoded = decodeURIComponent(raw);

  return decoded.replace(/\s+/g, " ").replace(/,+/g, ",").trim();
}

export async function fetchRecommendation(
  addressParam: string,
): Promise<RecommendationResponse> {
  const address = normalizeAddress(addressParam);
  const encoded = encodeURIComponent(address);

  const token = getAccessToken();

  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await axios.get(`${BASE_URL}/recommendation?address=${encoded}`, {
    headers,
  });

  // console.log(res.data);

  return res.data as RecommendationResponse;
}

// 
// Contact form types and function
// 

export type ContactRequest = {
  name: string;
  email: string;
  message: string;
  company?: string; // honeypot
};

export type ContactResponse = {
  ok: true;
};

export async function sendContactMessage(
  payload: ContactRequest,
): Promise<ContactResponse> {
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  const res = await axios.post(`${BASE_URL}/contact`, payload, {
    headers,
  });

  return res.data as ContactResponse;
}
