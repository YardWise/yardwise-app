import { ScrollViewStyleReset } from "expo-router/html";
import "../app/global.css";

const META_PIXEL_ID = "1960822547406844";

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* BASIC META */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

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
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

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
          content="https://getyardwise.com/og/yardwise-launch@2.png"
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
          content="https://getyardwise.com/og/yardwise-launch@2.png"
        />

        {/* JSON-LD: Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "YardWise",
              url: "https://getyardwise.com",
              logo: "https://getyardwise.com/favicon-96x96.png",
              description:
                "YardWise helps homeowners understand their soil, grass, and lawn conditions using real environmental data and personalized recommendations.",
              sameAs: [
                "https://www.linkedin.com/company/yardwisehq/",
                "https://www.instagram.com/getyardwise",
                "https://www.facebook.com/YardWiseHQ",
              ],
            }),
          }}
        />

        {/* ---------------- ANALYTICS GUARD ---------------- */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  if (localStorage.getItem("internal_user") === "true") {
                    console.log("Internal user detected — analytics disabled");
                    return;
                  }

                  /* ---------------- GOOGLE ANALYTICS ---------------- */

                  var gaScript = document.createElement("script");
                  gaScript.async = true;
                  gaScript.src = "https://www.googletagmanager.com/gtag/js?id=G-9G05QCHMWD";
                  document.head.appendChild(gaScript);

                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  window.gtag = gtag;

                  gtag('js', new Date());
                  gtag('config', 'G-9G05QCHMWD', { send_page_view: false });

                  /* ---------------- META PIXEL ---------------- */

                  !function(f,b,e,v,n,t,s)
                  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                  n.queue=[];t=b.createElement(e);t.async=!0;
                  t.src=v;s=b.getElementsByTagName(e)[0];
                  s.parentNode.insertBefore(t,s)}(window, document,'script',
                  'https://connect.facebook.net/en_US/fbevents.js');

                  fbq('init', '${META_PIXEL_ID}');
                  fbq('track', 'PageView');

                } catch (e) {
                  console.error("Analytics initialization error:", e);
                }
              })();
            `,
          }}
        />
        {/* -------------- END ANALYTICS GUARD -------------- */}

        {/* PRELOAD VARIABLE FONT */}
        <link
          rel="preload"
          href="/fonts/Inter-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        {/* FONT DEFINITION */}
        <style>{`
          @font-face {
            font-family: "Avenir";
            src: url("/fonts/Inter-Variable.woff2") format("woff2");
            font-weight: 300 600 900;
            font-style: normal;
            font-display: swap;
          }

          html, body {
            margin: 0;
            padding: 0;
            background-color: #F9F7F2;
            overflow-y: auto;
            min-height: 100%;
          }

          #root, [data-contents="true"] {
            display: flex;
            flex-direction: column;
            min-height: 100vh;
          }
        `}</style>

        {/* EXPO RESET */}
        <ScrollViewStyleReset />
      </head>

      <body>
        {/* Meta Pixel (noscript) */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>

        {children}
      </body>
    </html>
  );
}
