// src/services/address/index.ts

import { AddressResolver } from "./AddressResolver";
import { GoogleAddressResolver } from "./GoogleAddressResolver";

export function createAddressResolver(): AddressResolver {
  // Later: env switch → Mapbox / OSM
  return new GoogleAddressResolver();
}
