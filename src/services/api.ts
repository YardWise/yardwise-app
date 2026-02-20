// src/services/api.ts
import axios from "axios";

const BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? "https://api.getyardwise.com/v1";

export interface RecommendationResponse {
  soil_summary: {
    classification: string;
    texture_class: string;
    texture_display: string;
    drainage: string;
    drainage_behavior: string;
    organic_matter_level: string;
    ph: number;
    ph_environment: string;
    mapunit_name: string;
    slope_percent: number;
  };
  primary_limitations: Array<{
    id: string;
    label: string;
    severity: "low" | "medium" | "high";
    cause: string;
    effect: string;
    data_basis: string;
  }>;
  behavior_explanation: {
    headline: string;
    observations: Array<{
      symptom: string;
      mechanism: string;
      root_cause_id: string;
    }>;
  };
  domain_behaviors: {
    water_behavior: {
      retention_class: string;
      drainage_rate: string;
      drought_risk: string;
      runoff_risk: string;
      primary_pattern: string;
      seasonal_note: string;
    };
    nutrient_behavior: {
      cation_exchange: string;
      leaching_risk: string;
      ph_environment: string;
      ph_value: number;
      organic_matter_class: string;
      blocked_nutrients: string[];
      organic_matter_note: string;
      nutrient_availability_summary: string;
    };
    compaction_behavior: {
      compaction_risk: string;
      primary_cause: string;
      rooting_impact: string;
      aeration_sensitivity: string;
      explanation: string;
    };
    growth_behavior: {
      growth_potential: string;
      growth_limiting_factors: string[];
      mowing_demand: string;
      recovery_rate: string;
      explanation: string;
    };
    establishment_behavior: {
      seed_bed_quality: string;
      moisture_consistency: string;
      primary_challenge: string;
      optimal_window: string;
      currently_favorable: boolean;
      explanation: string;
    };
  };
  user_context: {
    lawn_stage: string;
    primary_goal: string;
    priorities: string[];
    time_horizon: string;
    grass_type: string;
  };
  confidence: {
    score: number;
    level: string;
    data_quality: string;
    data_sources: Array<{
      name: string;
      type: string;
      description: string;
      fields: string[];
      match_type?: string;
    }>;
    notes: string[];
  };
  geocode: {
    formatted: string;
    lat: number;
    lng: number;
    state: string;
  };
  metadata: {
    version: string;
    engine: string;
    request_id: string;
    timestamp: string;
    processing_ms: number;
  };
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
