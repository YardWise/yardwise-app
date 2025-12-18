// src/services/address/GoogleAddressResolver.ts

import axios from "axios";
import Constants from "expo-constants";
import { ResolvedAddress } from "../../types/address";
import { AddressResolver } from "./AddressResolver";

const GOOGLE_API_KEY = Constants.expoConfig?.extra?.GOOGLE_API_KEY;
// console.log(Constants.expoConfig?.extra?.GOOGLE_API_KEY);

export class GoogleAddressResolver implements AddressResolver {

  async autocomplete(query: string): Promise<string[]> {
    const res = await axios.get(
      "https://maps.googleapis.com/maps/api/place/autocomplete/json",
      {
        params: {
          input: query,
          key: GOOGLE_API_KEY,
          types: "address",
        },
      }
    );

    return res.data.predictions.map((p: any) => p.description);
  }

  async resolve(address: string): Promise<ResolvedAddress | null> {
    const res = await axios.get(
      "https://maps.googleapis.com/maps/api/geocode/json",
      {
        params: {
          address,
          key: GOOGLE_API_KEY,
        },
      }
    );

    const result = res.data.results?.[0];
    if (!result) return null;

    const location = result.geometry.location;

    return {
      input: address,
      formatted: result.formatted_address,
      lat: location.lat,
      lng: location.lng,
      confidence: this.mapConfidence(result.geometry.location_type),
      precision: this.mapPrecision(result.geometry.location_type),
      provider: "google",
    };
  }

  private mapConfidence(type: string) {
    if (type === "ROOFTOP") return "high";
    if (type === "RANGE_INTERPOLATED") return "medium";
    return "low";
  }

  private mapPrecision(type: string) {
    if (type === "ROOFTOP") return "rooftop";
    if (type === "RANGE_INTERPOLATED") return "street";
    return "city";
  }
}
