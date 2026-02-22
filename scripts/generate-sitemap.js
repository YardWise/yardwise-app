import { writeFileSync } from "fs";

const ARTICLES_API = "https://api.getyardwise.com/sitemap.xml";
const BASE_URL = "https://getyardwise.com";

// ---------------------------------------------------------------------------
// Static pages — update lastmod here when content changes
// ---------------------------------------------------------------------------
const STATIC_PAGES = [
  // Home
  { loc: "/",              lastmod: "2026-02-20", changefreq: "weekly",  priority: "1.0" },

  // Marketing
  { loc: "/how-it-works",  lastmod: "2026-02-20", changefreq: "monthly", priority: "0.9" },
  { loc: "/soil-score",    lastmod: "2026-02-20", changefreq: "monthly", priority: "0.9" },
  { loc: "/pricing",       lastmod: "2026-02-20", changefreq: "monthly", priority: "0.9" },
  { loc: "/about",         lastmod: "2026-02-20", changefreq: "monthly", priority: "0.8" },

  // Utility / Trust
  { loc: "/faqs",          lastmod: "2026-02-20", changefreq: "monthly", priority: "0.6" },
  { loc: "/contact",       lastmod: "2026-01-15", changefreq: "monthly", priority: "0.6" },
  { loc: "/careers",       lastmod: "2026-01-15", changefreq: "monthly", priority: "0.5" },

  // Learn
  { loc: "/learn/articles", lastmod: "2026-02-22", changefreq: "daily",  priority: "0.7" },

  // News
  { loc: "/learn/news",                      lastmod: "2026-02-20", changefreq: "weekly", priority: "0.8" },
  { loc: "/learn/news/engine-3-0",           lastmod: "2026-02-20", changefreq: "never",  priority: "0.8" },
  { loc: "/learn/news/yardwise-1-5-release", lastmod: "2026-01-25", changefreq: "never",  priority: "0.7" },
  { loc: "/learn/news/yardwise-launch",      lastmod: "2026-01-15", changefreq: "never",  priority: "0.7" },

  // Legal
  { loc: "/privacy-policy",    lastmod: "2026-01-15", changefreq: "yearly", priority: "0.3" },
  { loc: "/terms-of-service",  lastmod: "2026-01-15", changefreq: "yearly", priority: "0.3" },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function toISODate(dateString) {
  return new Date(dateString).toISOString().split("T")[0];
}

function urlEntry({ loc, lastmod, changefreq, priority }) {
  return `  <url>
    <loc>${BASE_URL}${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

// ---------------------------------------------------------------------------
// Fetch articles from API
// ---------------------------------------------------------------------------

console.log("⏳ Fetching articles from API…");

const response = await fetch(ARTICLES_API);

if (!response.ok) {
  throw new Error(
    `Failed to fetch articles from API: ${response.status} ${response.statusText}`
  );
}

const { articles } = await response.json();

if (!Array.isArray(articles)) {
  throw new Error("API response did not contain an 'articles' array.");
}

console.log(`✅ Received ${articles.length} article(s) from API`);

// ---------------------------------------------------------------------------
// Build article URL entries
// ---------------------------------------------------------------------------

const articleEntries = articles.map(({ slug, lastmod }) =>
  urlEntry({
    loc: `/learn/articles/${slug}`,
    lastmod: toISODate(lastmod),
    changefreq: "monthly",
    priority: "0.6",
  })
);

// ---------------------------------------------------------------------------
// Assemble full sitemap XML
// ---------------------------------------------------------------------------

const staticEntries = STATIC_PAGES.map(urlEntry);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

  <!-- Static pages -->
${staticEntries.join("\n\n")}

  <!-- Articles (dynamically fetched from API at build time) -->
${articleEntries.join("\n\n")}

</urlset>
`;

writeFileSync("public/sitemap.xml", xml);

console.log(
  `✅ sitemap.xml written — ${STATIC_PAGES.length} static + ${articles.length} article URL(s)`
);
