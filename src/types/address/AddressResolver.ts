// src/services/address/AddressResolver.ts

import { ResolvedAddress } from "../address";

export interface AddressResolver {
  autocomplete(query: string): Promise<string[]>;
  resolve(address: string): Promise<ResolvedAddress | null>;
}
