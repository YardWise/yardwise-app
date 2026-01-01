import { Platform } from "react-native";
import { ResolvedAddress } from "./AddressTypes";

export async function resolveAddress(
  input: string,
  meta?: any
): Promise<ResolvedAddress> {
  if (Platform.OS === "web") {
    const { resolveWebAddress } = require("./webResolver");
    return resolveWebAddress(input);
  }

  const { resolveNativeAddress } = require("./nativeResolver");
  return resolveNativeAddress(meta.place, meta.details);
}
