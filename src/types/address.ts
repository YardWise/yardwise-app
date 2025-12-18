// src/types/address.ts

export type AddressConfidence = "high" | "medium" | "low";

export interface ResolvedAddress {
  input: string;              // raw user input
  formatted: string;          // standardized display address
  lat: number;
  lng: number;
  confidence: AddressConfidence;
  precision?: "rooftop" | "parcel" | "street" | "city";
  provider: "google" | "mapbox" | "osm";
}
