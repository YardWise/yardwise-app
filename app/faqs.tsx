import Head from 'expo-router/head';
import React from "react";
import { ScrollView } from "react-native";
import FAQContent from "../src/components/faqs/FAQContent";
import FAQHero from "../src/components/faqs/FAQHero";
import Footer from '../src/components/Layout/Footer';
import Screen from "../src/components/Layout/Screen";

export default function FAQS() {
  return (
    <>
      <Head>
        <title>YardWise — FAQs</title>
        <meta name="description" content="Find answers to common questions about soil testing, lawn recommendations, and how to get the most out of your YardWise report." />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "How does YardWise analyze my soil?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "YardWise analyzes your soil by matching your address to publicly available soil, environmental, and geographic data. These datasets describe characteristics such as soil texture, drainage, organic matter, and other conditions specific to your location. Each report is built from location-specific data rather than generalized regional assumptions.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Do I need to send in a soil test kit?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "No. YardWise does not require physical soil samples or test kits. Reports are generated using existing soil and environmental data tied to your address.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How long does it take to get my report?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Most reports are generated within seconds after entering your address.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How accurate are the recommendations?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "YardWise recommendations are based on the quality and completeness of the available soil data for your location. Some areas have highly detailed records, while others rely on broader mapped or modeled data. Each report includes a confidence level to help you understand how strongly the recommendations can be relied upon.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Are the recommendations generic?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "No. Recommendations are generated only when they align with your soil conditions. YardWise avoids generic lawn advice and does not recommend actions or products that conflict with your soil profile.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is YardWise free?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "YardWise offers both free and paid features. The free soil report is available to all users. Advanced insights and a step-by-step Fix-It plan are available through a one-time $9 Pro Report. All pricing is shown clearly before purchase.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Do you sell my data?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "No. YardWise does not sell personal data.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is YardWise affiliated with any government agencies?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "No. YardWise is an independent platform. While it uses publicly available data, it is not affiliated with or endorsed by any government agency.",
                  },
                },
              ],
            }),
          }}
        />
      </Head>
      <Screen>
        <ScrollView contentContainerStyle={styles.page}>
          <FAQHero />
          <FAQContent />
        </ScrollView>
      </Screen>
      <Footer />
    </>
  );
}

const styles = {
  page: {
    // paddingVertical: 80,
  },
};
