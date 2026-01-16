import { ScrollViewStyleReset } from "expo-router/html";
import "../app/global.css";

export default function Root({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* BASIC META */}
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />

        {/* TITLE */}
        {/* <title>YardWise — Helping homeowners understand their soil</title> */}

        {/* DESCRIPTION */}
        <meta
          name="description"
          content="YardWise helps homeowners understand their soil, grass, and lawn conditions using real environmental data and personalized recommendations."
        />

        {/* THEME */}
        <meta name="theme-color" content="#F9F7F2" />

        {/* FAVICONS */}
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="icon"
          type="image/png"
          sizes="96x96"
          href="/favicon-96x96.png"
        />
        <link
          rel="apple-touch-icon"
          href="/apple-touch-icon.png"
        />

        {/* PWA */}
        <link rel="manifest" href="/site.webmanifest" />

        {/* SOCIAL */}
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
          content="/yardwise-owl-hp/web-app-manifest-512x512.png"
        />
        <meta property="og:url" content="https://getyardwise.com" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="YardWise" />
        <meta
          name="twitter:description"
          content="Helping homeowners understand their soil."
        />
        <meta
          name="twitter:image"
          content="/yardwise-owl-hp/web-app-manifest-512x512.png"
        />

        {/* EXPO RESET */}
        <ScrollViewStyleReset />

        {/* BACKGROUND */}
        <style>{`
          html, body {
            margin: 0;
            padding: 0;
            background-color: #F9F7F2;
          }
        `}</style>
      </head>

      <body>{children}</body>
    </html>
  );
}
<style>{`
  html, body {
    margin: 0;
    padding: 0;
    background-color: #F9F7F2;
    /* Force vertical scroll to be visible and functional */
    overflow-y: auto !important; 
    height: auto !important;
    min-height: 100%;
  }
  
  /* Ensure the root div created by Expo doesn't trap scroll */
  #root, [data-contents="true"] {
    display: flex;
    flex-direction: column;
    height: auto !important;
    min-height: 100vh;
  }
`}</style>