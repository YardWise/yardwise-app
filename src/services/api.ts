// src/services/api.ts
import axios from "axios";

const BASE_URL = "http://localhost:3000/v1";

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
  metadata: any;
}

// Normalize incoming route param
function normalizeAddress(raw: string): string {
  if (!raw) return "";

  const decoded = decodeURIComponent(raw);

  return decoded
    .replace(/\s+/g, " ")
    .replace(/,+/g, ",")
    .trim();
}

export async function fetchRecommendation(
  addressParam: string
): Promise<RecommendationResponse> {
  const address = normalizeAddress(addressParam);
  const encoded = encodeURIComponent(address);

  const url = `${BASE_URL}/recommendation?address=${encoded}`;

  // console.log("🌱 API → normalized:", address);
  // console.log("🌱 API → url:", url);

  try {
    const res = await axios.get(url, {
      headers: { Accept: "application/json" },
      withCredentials: false,
    });

    // console.log("🌱 API → response:", res.data);

    return res.data as RecommendationResponse;
  } catch (err: any) {
    console.error("❌ API ERROR:", err);
    throw new Error("Failed to fetch YardWise recommendation");
  }
}
