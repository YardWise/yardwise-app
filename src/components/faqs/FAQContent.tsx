import React, { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.item}>
      <Pressable
        onPress={() => setOpen(!open)}
        style={styles.questionRow}
      >
        <Text style={styles.arrow}>{open ? "▾" : "▸"}</Text>
        <Text style={styles.question}>{question}</Text>
      </Pressable>

      {open && (
        <Text style={styles.answer}>
          {answer}
        </Text>
      )}
    </View>
  );
}

export default function FAQContent() {
  return (
    <View style={styles.container}>
      <View style={styles.inner}>

        {/* HOW YARDWISE WORKS */}
        <View style={styles.section}>
          <Text variant="h3">How YardWise Works</Text>

          <FAQItem
            question="How does YardWise analyze my soil?"
            answer="YardWise analyzes your soil by matching your address to publicly available soil, environmental, and geographic data. These datasets describe characteristics such as soil texture, drainage, organic matter, and other conditions specific to your location. Each report is built from location-specific data rather than generalized regional assumptions."
          />

          <FAQItem
            question="Do I need to send in a soil test kit?"
            answer="No. YardWise does not require physical soil samples or test kits. Reports are generated using existing soil and environmental data tied to your address."
          />

          <FAQItem
            question="How long does it take to get my report?"
            answer="Most reports are generated within seconds after entering your address."
          />
        </View>

        <View style={styles.dividerWrapper}>
          <View style={styles.divider} />
        </View>

        {/* ACCURACY & CONFIDENCE */}
        <View style={styles.section}>
          <Text variant="h3">Accuracy & Confidence</Text>

          <FAQItem
            question="How accurate are the recommendations?"
            answer="YardWise recommendations are based on the quality and completeness of the available soil data for your location. Some areas have highly detailed records, while others rely on broader mapped or modeled data. Each report includes a confidence level to help you understand how strongly the recommendations can be relied upon."
          />

          <FAQItem
            question="What does moderate confidence mean?"
            answer="Moderate confidence indicates that the soil profile is based on reliable mapped data but may lack certain high-resolution measurements. The recommendations remain valid, but the confidence level reflects the completeness of the underlying data."
          />
        </View>

        <View style={styles.dividerWrapper}>
          <View style={styles.divider} />
        </View>

        {/* RECOMMENDATIONS & USAGE */}
        <View style={styles.section}>
          <Text variant="h3">Recommendations & Usage</Text>

          <FAQItem
            question="Are the recommendations generic?"
            answer="No. Recommendations are generated only when they align with your soil conditions. YardWise avoids generic lawn advice and does not recommend actions or products that conflict with your soil profile."
          />

          <FAQItem
            question="Does YardWise recommend specific products?"
            answer="When relevant, YardWise may suggest soil amendments or products that align with your conditions. These recommendations are optional and informational — the report remains useful even if you choose not to purchase anything."
          />

          <FAQItem
            question="Can I use YardWise if I already have a lawn?"
            answer="Yes. YardWise is designed for both new and established lawns. Recommendations focus on improving soil health, supporting existing grass, and guiding long-term care decisions."
          />
        </View>

        <View style={styles.dividerWrapper}>
          <View style={styles.divider} />
        </View>

        {/* ACCOUNTS & PRICING */}
        <View style={styles.section}>
          <Text variant="h3">Accounts & Pricing</Text>

          <FAQItem
            question="Do I need an account to use YardWise?"
            answer="Some features may be available without an account. Creating an account allows you to save reports, revisit recommendations, and access additional features over time."
          />

          <FAQItem
            question="Is YardWise free?"
            answer="YardWise offers both free and paid features. Advanced insights and expanded recommendations are available through YardWise Pro, which will launch with version 1. All pricing is shown clearly before purchase."
          />

          <FAQItem
            question="Will my report change over time?"
            answer="Yes. As new data becomes available or analysis improves, your report may be updated to reflect more accurate or complete insights."
          />
        </View>

        <View style={styles.dividerWrapper}>
          <View style={styles.divider} />
        </View>

        {/* PRIVACY & TRUST */}
        <View style={styles.section}>
          <Text variant="h3">Privacy & Trust</Text>

          <FAQItem
            question="Do you sell my data?"
            answer="No. YardWise does not sell personal data."
          />

          <FAQItem
            question="What information do you store?"
            answer="YardWise stores only the information necessary to generate and maintain your report, such as your address and report results. You can request deletion of your data at any time."
          />

          <FAQItem
            question="Is YardWise affiliated with any government agencies?"
            answer="No. YardWise is an independent platform. While it uses publicly available data, it is not affiliated with or endorsed by any government agency."
          />
        </View>

        <View style={styles.dividerWrapper}>
          <View style={styles.divider} />
        </View>

      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    paddingHorizontal: theme.spacing.xl,
  },
  inner: {
    width: "100%",
    maxWidth: 900,
    alignItems: "flex-start",
  },

  section: {
    marginBottom: theme.spacing.xl,
  },

  item: {
    marginTop: theme.spacing.md,
  },

  questionRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  arrow: {
    marginRight: 8,
    fontSize: 16,
    color: theme.colors.moss,
    lineHeight: 22,
  },

  question: {
    fontSize: 15,
    fontWeight: "500",
    color: theme.colors.textPrimary,
    flex: 1,
  },

  answer: {
    marginLeft: 24,
    marginTop: 8,
    fontSize: 14,
    lineHeight: 22,
    color: theme.colors.textSecondary,
  },

  dividerWrapper: {
    width: "100%",
    alignItems: "center",
    marginVertical: theme.spacing.xl,
  },
  divider: {
    width: 64,
    height: 2,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
    borderRadius: 1,
  },
});
