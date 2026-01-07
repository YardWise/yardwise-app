import { Platform } from "react-native";

const GA_ID = process.env.EXPO_PUBLIC_GA_MEASUREMENT_ID;

export function initAnalytics() {
  if (Platform.OS !== "web") return;
  if (!GA_ID) return;
  if (document.getElementById("ga-script")) return;

  const script = document.createElement("script");
  script.id = "ga-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  const inline = document.createElement("script");
  inline.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_ID}', { send_page_view: false });
  `;
  document.head.appendChild(inline);
}

export function trackPageView(pathname: string) {
  if (Platform.OS !== "web") return;
  const gtag = (window as any).gtag;
  if (!gtag) return;

  gtag("event", "page_view", { page_path: pathname });
}

export function trackEvent(
  name: string,
  params?: Record<string, any>
) {
  if (Platform.OS !== "web") return;
  const gtag = (window as any).gtag;
  if (!gtag) return;

  gtag("event", name, params);
}
