import { Head, Html, Main, NextScript } from "expo-router/html";

export default function RootHtml() {
  return (
    <Html lang="en">
      <Head>
        {/* ---------- TITLE (THIS NOW WORKS) ---------- */}
        <title>YardWise — Helping homeowners understand their soil</title>

        {/* ---------- BASIC META ---------- */}
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />

        {/* ---------- SEO ---------- */}
        <meta
          name="description"
          content="YardWise helps homeowners understand their soil, grass, and lawn conditions using real environmental data and personalized recommendations."
        />

        {/* ---------- THEME ---------- */}
        <meta name="theme-color" content="#F9F7F2" />

        {/* ---------- FAVICONS ---------- */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          rel="icon"
          type="image/png"
          sizes="96x96"
          href="/icons/favicon-96x96.png"
        />
        <link
          rel="apple-touch-icon"
          href="/icons/apple-touch-icon.png"
        />

        {/* ---------- PWA ---------- */}
        <link rel="manifest" href="/icons/site.webmanifest" />

        {/* ---------- OPEN GRAPH ---------- */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="YardWise" />
        <meta
          property="og:title"
          content="YardWise — Helping homeowners understand their soil"
        />
        <meta
          property="og:description"
          content="Personalized soil and lawn insights powered by real environmental data."
        />
        <meta
          property="og:image"
          content="/icons/web-app-manifest-512x512.png"
        />
        <meta property="og:url" content="https://getyardwise.com" />

        {/* ---------- TWITTER ---------- */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="YardWise" />
        <meta
          name="twitter:description"
          content="Helping homeowners understand their soil."
        />
        <meta
          name="twitter:image"
          content="/icons/web-app-manifest-512x512.png"
        />

        {/* ---------- EXPO RESET ---------- */}
        {/* <ScrollViewStyleReset /> */}

        {/* ---------- BACKGROUND SAFETY ---------- */}
        <style>{`
          html, body {
            margin: 0;
            padding: 0;
            background-color: #F9F7F2;
          }
        `}</style>
      </Head>

      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
