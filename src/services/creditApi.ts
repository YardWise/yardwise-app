import axios from "axios";
import { Linking, Platform } from "react-native";
import { trackEvent } from "./analytics";
import { trackMetaEvent } from "./analytics/meta";
import { getAccessToken } from "./tokenStorage";

const API_BASE =
  process.env.EXPO_PUBLIC_API_URL ?? "https://api.getyardwise.com/v1";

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
    },
  );

  trackEvent("checkout_clicked", {
    plan: "pro_report",
    billing: "one_time",
    price: 19,
    currency: "USD",
  });

  trackMetaEvent("InitiateCheckout", {
    value: 19,
    currency: "USD",
    content_name: "Pro Credit",
    content_type: "product",
  });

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
    },
  );

  trackEvent("checkout_clicked", {
    plan: "pro_subscription",
    billing: "recurring",
    price: 15,
    currency: "USD",
  });

  trackMetaEvent("InitiateCheckout", {
    value: 15,
    currency: "USD",
    content_name: "Pro Subscription",
    content_type: "subscription",
  });

  await redirectToCheckout(res.data.url);
}
