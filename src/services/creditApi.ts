import axios from "axios";
import { Linking, Platform } from "react-native";
import { getAccessToken } from "./tokenStorage";

const API_BASE =
  process.env.EXPO_PUBLIC_API_URL ?? "https://yardwise-recommendation-api-489147753840.us-central1.run.app/v1";

/* -------------------------------------------------------
 * Helpers
 * ----------------------------------------------------- */

async function redirectToCheckout(url: string) {
  if (!url) throw new Error("Missing checkout URL");

  if (Platform.OS === "web") {
    window.location.href = url;
  } else {
    await Linking.openURL(url);
  }
}

/* -------------------------------------------------------
 * Pro Report Credit Checkout
 * ----------------------------------------------------- */

export async function checkoutProCredit() {
  const token = await getAccessToken();
  if (!token) throw new Error("NO_ACCESS_TOKEN");

  const res = await axios.post(
    `${API_BASE}/billing/checkout/pro-credit`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  await redirectToCheckout(res.data.url);
}

/* -------------------------------------------------------
 * Pro Subscription Checkout
 * ----------------------------------------------------- */

export async function checkoutProSubscription() {
  const token = await getAccessToken();
  if (!token) throw new Error("NO_ACCESS_TOKEN");

  const res = await axios.post(
    `${API_BASE}/billing/checkout/pro`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  await redirectToCheckout(res.data.url);
}
