import { writeFileSync } from "fs";

const SITEMAP_URL = "https://api.getyardwise.com/sitemap.xml";

const response = await fetch(SITEMAP_URL);

if (!response.ok) {
  throw new Error(
    `Failed to fetch sitemap from API: ${response.status} ${response.statusText}`
  );
}

const xml = await response.text();

writeFileSync("public/sitemap.xml", xml);

console.log("✅ sitemap.xml pulled from API");
