import Head from 'expo-router/head';
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Footer from '../src/components/Layout/Footer';
import Screen from "../src/components/Layout/Screen";
import { Text } from "../src/components/UI/Text";
import { theme } from "../src/theme";

export default function TermsOfService() {
  return (
    <>
      <Head>
        <title>Yardwise — Terms of Service</title>
        <meta name="description" content="Read the terms and conditions for using the YardWise platform and our soil analysis services." />
      </Head>
      <Screen>
        <ScrollView contentContainerStyle={styles.page}>
          {/* HERO */}
          <View style={styles.hero}>
            <View style={styles.heroInner}>
              <Text variant="h2">Terms of Service</Text>
            </View>
          </View>

          {/* CONTENT */}
          <View style={styles.content}>
            <View style={styles.inner}>
              <Text style={styles.paragraph}>
                These Terms of Service govern your use of YardWise. By accessing
                or using the platform, you agree to be bound by these terms. If
                you do not agree, you should not use the service.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Purpose of the Service
              </Text>

              <Text style={styles.paragraph}>
                YardWise provides informational soil and lawn guidance based on
                publicly available environmental and geographic data. The
                service is intended for general informational purposes only and
                does not replace professional agronomic, landscaping, or
                engineering advice.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                No Guarantees
              </Text>

              <Text style={styles.paragraph}>
                YardWise makes no guarantees regarding the accuracy,
                completeness, or outcomes of recommendations. Soil conditions,
                environmental factors, and results may vary. Use of the service
                is at your own discretion and risk.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                User Responsibilities
              </Text>

              <Text style={styles.paragraph}>
                You are responsible for how you interpret and apply information
                provided by YardWise. You agree not to misuse the service or rely
                on it as a sole basis for decisions that require professional
                judgment.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Accounts & Access
              </Text>

              <Text style={styles.paragraph}>
                Some features may require an account. You are responsible for
                maintaining the confidentiality of your account credentials and
                for all activity that occurs under your account.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Paid Features
              </Text>

              <Text style={styles.paragraph}>
                YardWise may offer paid features, including YardWise Pro.
                Pricing, features, and availability are subject to change and
                will be clearly presented prior to purchase.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Intellectual Property
              </Text>

              <Text style={styles.paragraph}>
                All content, software, and materials provided through YardWise
                are owned by YardWise or its licensors and are protected by
                applicable intellectual property laws. You may not reproduce or
                redistribute content without permission.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Third-Party Links & Content
              </Text>

              <Text style={styles.paragraph}>
                YardWise may reference third-party resources or products for
                informational purposes. YardWise is not responsible for the
                content, accuracy, or practices of third-party services.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Independent Platform
              </Text>

              <Text style={styles.paragraph}>
                YardWise is an independent platform. It is not affiliated with
                or endorsed by any government agency, utility provider, or
                regulatory body.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Limitation of Liability
              </Text>

              <Text style={styles.paragraph}>
                To the fullest extent permitted by law, YardWise shall not be
                liable for any damages arising from your use of or reliance on
                the service.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Changes to These Terms
              </Text>

              <Text style={styles.paragraph}>
                YardWise may update these Terms of Service from time to time.
                Continued use of the service after changes are posted
                constitutes acceptance of the updated terms.
              </Text>

              <Text style={styles.paragraph}>
                If you have questions about these terms, please contact us
                through the Contact page.
              </Text>
            </View>
          </View>

          <View style={styles.dividerWrapper}>
            <View style={styles.divider} />
          </View>

        </ScrollView>
      </Screen>
      <Footer />
    </>
  );
}
const styles = StyleSheet.create({
  page: {
    // paddingBottom: 80,
  },

  hero: {
    paddingTop: 120,
    paddingBottom: 60,
    backgroundColor: theme.colors.bg,
    width: "100%",
  },

  heroInner: {
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: theme.spacing.xl,
  },

  content: {
    width: "100%",
    alignItems: "center",
    paddingHorizontal: theme.spacing.xl,
    // paddingBottom: 50,
  },

  inner: {
    maxWidth: 900,
    width: "100%",
    alignItems: "flex-start",
  },

  paragraph: {
    fontSize: 14,
    lineHeight: 22,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },

  sectionTitle: {
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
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
