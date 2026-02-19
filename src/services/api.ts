// src/services/api.ts
import axios from "axios";

const BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? "https://api.getyardwise.com/v1";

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

export type RecommendationRequest = {
  address: string;
  lawnStage?: string;
  grassType?: string;
  primaryGoal?: string;
  priorities?: string[];
  timeHorizon?: string;
};

export async function fetchRecommendation(
  payload: RecommendationRequest,
): Promise<RecommendationResponse> {
  const headers: Record<string, string> = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  console.log(
    "📡 Sending recommendation payload:",
    `${BASE_URL}/recommendation/free`,
    payload,
  );

  const res = await axios.post(`${BASE_URL}/recommendation/free`, {
    headers,
    context: { payload },
  });

  console.log("📩 Received recommendation response:", res.data);

  return res.data as RecommendationResponse;
}

// Normalize incoming route param
// function normalizeAddress(raw: string): string {
//   if (!raw) return "";

//   const decoded = decodeURIComponent(raw);

//   return decoded.replace(/\s+/g, " ").replace(/,+/g, ",").trim();
// }

// export async function fetchRecommendation(
//   addressParam: string,
// ): Promise<RecommendationResponse> {
//   const address = normalizeAddress(addressParam);
//   const encoded = encodeURIComponent(address);

//   const token = getAccessToken();

//   const headers: Record<string, string> = {
//     Accept: "application/json",
//   };

//   if (token) {
//     headers.Authorization = `Bearer ${token}`;
//   }

//   const res = await axios.get(
//     `${BASE_URL}/recommendation/free?address=${encoded}`,
//     {
//       headers,
//     },
//   );

//   // console.log(res.data);

//   return res.data as RecommendationResponse;
// }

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

//
// Articles
//

export interface Article {
  _id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage?: string;
  publishedAt: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
  contentHtml: string;
}

export async function fetchArticles(): Promise<Article[]> {
  const res = await axios.get(`${BASE_URL}/articles`, {
    headers: {
      Accept: "application/json",
    },
  });

  return res.data as Article[];
}

export async function fetchFeaturedArticles(): Promise<Article[]> {
  const res = await axios.get(`${BASE_URL}/articles/featured`, {
    headers: {
      Accept: "application/json",
    },
  });

  return res.data as Article[];
}

export interface SoilScoreResponse {
  query: { address: string };
  geocode: {
    formatted: string;
    lat: number;
    lng: number;
    state: string;
  };
  soilScore: {
    score: number;
    grade: string;
    factors: {
      texture: { texture: string; score: number };
      drainage: { drainage: string; score: number };
      rootDepth: { depth_cm: number; score: number };
      organicMatter: {
        measured: number | null;
        inferredLevel: string | null;
        score: number;
      };
      slope: { percent: number; score: number };
      penalties: {
        restrictiveLayer: number;
        mottling: number;
        urban: number;
      };
    };
  };
}

export async function fetchSoilScore(
  address: string,
  email: string,
): Promise<SoilScoreResponse> {
  const res = await axios.post(
    `${BASE_URL}/soil-score`,
    { address, email },
    { headers: { Accept: "application/json" } },
  );
  return res.data as SoilScoreResponse;
}

export async function fetchArticleBySlug(slug: string): Promise<Article> {
  const res = await axios.get(`${BASE_URL}/articles/${slug}`, {
    headers: {
      Accept: "application/json",
    },
  });

  return res.data as Article;
}
