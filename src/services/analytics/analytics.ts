// src/services/analytics/analytics.ts

import { PAGE_NAME_MAP, normalizePath } from "./pageNames";

let initialized = false;

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

export function initAnalytics() {
  if (initialized) return;
  if (typeof window === "undefined") return;

  const GA_ID = process.env.EXPO_PUBLIC_GA_MEASUREMENT_ID;
  if (!GA_ID) return;

  if (!document.getElementById("ga-script")) {
    const script = document.createElement("script");
    script.id = "ga-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(script);
  }

  window.dataLayer = window.dataLayer || [];
  function gtag(...args: any[]) {
    window.dataLayer!.push(args);
  }

  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA_ID, { send_page_view: false });

  initialized = true;
}

export function trackPageView(pathname: string) {
  if (!initialized) return;
  if (typeof window === "undefined") return;
  if (!window.gtag) return;

  const GA_ID = process.env.EXPO_PUBLIC_GA_MEASUREMENT_ID;
  if (!GA_ID) return;

  const cleanPath = normalizePath(pathname);
  const search = window.location.search;

  let pageTitle =
    PAGE_NAME_MAP[cleanPath] ??
    cleanPath
      .replace("/", "")
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  if (cleanPath === "/recommendation" && search.includes("address=")) {
    pageTitle = "Recommendation – Address Provided";
  }

  window.gtag("event", "page_view", {
    send_to: GA_ID,
    page_path: cleanPath,
    page_title: pageTitle,
  });
}

export function trackEvent(
  eventName: string,
  params: Record<string, any> = {},
) {
  if (typeof window === "undefined") return;
  if (!window.gtag) return;

  const GA_ID = process.env.EXPO_PUBLIC_GA_MEASUREMENT_ID;
  if (!GA_ID) return;

  window.gtag("event", eventName, {
    send_to: GA_ID,
    ...params,
  });
}

export function trackNavClick(params: {
  name: string; // "Pricing", "Get Report", etc
  href?: string; // "/pricing"
  device: "desktop" | "mobile";
  location?: "navbar" | "menu" | "cta";
}) {
  if (typeof window === "undefined") return;
  if (!window.gtag) return;

  const GA_ID = process.env.EXPO_PUBLIC_GA_MEASUREMENT_ID;
  if (!GA_ID) return;

  window.gtag("event", "nav_click", {
    send_to: GA_ID,
    name: params.name,
    href: params.href,
    device: params.device,
    location: params.location ?? "navbar",
  });
}
