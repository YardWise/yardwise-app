export const PAGE_NAME_MAP: Record<string, string> = {
  "/": "Home",
  "/how-it-works": "How It Works",
  "/pricing": "Pricing",
  "/about": "About",
  "/learn": "Learn",
  "/learn/articles": "Learn – Articles",
  "/learn/news": "Learn – News",
  "/recommend": "Get Recommendation",
  "/faqs": "FAQs",
  "/contact": "Contact",
  "/careers": "Careers",
  "/recommendation": "Recommendation",
  "/soil-score": "Soil Health Score",
};


export function normalizePath(path: string): string {
  // Remove query string and trailing slash
  const cleaned = path.split("?")[0].replace(/\/$/, "");
  return cleaned === "" ? "/" : cleaned;
}