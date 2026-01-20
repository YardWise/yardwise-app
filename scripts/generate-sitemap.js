import { writeFileSync } from "fs";
import { SitemapStream, streamToPromise } from "sitemap";

const BASE_URL = "https://getyardwise.com";

// ONLY marketing / public routes
const routes = [
  "/",
  "/how-it-works",
  "/pricing",
  "/about",
  "/privacy-policy",
  "/terms-of-service",
  "/faqs",
  "/contact",
  "/careers",
];

const sitemap = new SitemapStream({ hostname: BASE_URL });

routes.forEach((route) => sitemap.write({ url: route }));

sitemap.end();

const xml = await streamToPromise(sitemap).then((data) =>
  data.toString()
);

writeFileSync("public/sitemap.xml", xml);

// console.log("✅ sitemap.xml generated");
