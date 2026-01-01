import { ResolvedAddress } from "./AddressTypes";

declare global {
  interface Window {
    google: any;
  }
}

export async function resolveWebAddress(
  input: string
): Promise<ResolvedAddress> {
  if (!window.google?.maps?.places) {
    throw new Error("Google Maps JS not loaded");
  }

  const service = new window.google.maps.places.PlacesService(
    document.createElement("div")
  );

  return new Promise((resolve, reject) => {
    service.textSearch(
      { query: input, region: "us" },
      (results: any[], status: string) => {
        if (status !== "OK" || !results?.[0]) {
          reject(new Error("Address not found"));
          return;
        }

        const place = results[0];

        resolve({
          formattedAddress: place.formatted_address,
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
          placeId: place.place_id,
        });
      }
    );
  });
}
