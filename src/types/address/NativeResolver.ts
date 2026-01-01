import { ResolvedAddress } from "./AddressTypes";

export async function resolveNativeAddress(
  place: any,
  details: any
): Promise<ResolvedAddress> {
  if (!place || !details) {
    throw new Error("Missing native place details");
  }

  return {
    formattedAddress: place.description,
    lat: details.geometry.location.lat,
    lng: details.geometry.location.lng,
    placeId: place.place_id,
  };
}
