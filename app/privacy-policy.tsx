import Head from 'expo-router/head';
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Footer from '../src/components/Layout/Footer';
import Screen from "../src/components/Layout/Screen";
import { Text } from "../src/components/UI/Text";
import { theme } from "../src/theme";

export default function PrivacyPolicy() {
  return (
    <>
      <Head>
        <title>YardWise — Privacy Policy</title>
        <meta name="description" content="Review how YardWise protects your personal data and handles your environmental information with transparency and security." />
      </Head>
      <Screen>
        <ScrollView contentContainerStyle={styles.page}>
          {/* HERO */}
          <View style={styles.hero}>
            <View style={styles.heroInner}>
              <Text variant="h2">Privacy Policy</Text>
            </View>
          </View>

          {/* CONTENT */}
          <View style={styles.content}>
            <View style={styles.inner}>
              <Text style={styles.paragraph}>
                YardWise respects your privacy and is committed to protecting
                the information you share with us. This Privacy Policy explains
                what information we collect, how it is used, and the choices you
                have regarding your data.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Information We Collect
              </Text>

              <Text style={styles.paragraph}>
                When you use YardWise, we may collect information necessary to
                generate and maintain your soil report. This may include the
                address you enter, report results, and basic usage information.
              </Text>

              <Text style={styles.paragraph}>
                We do not collect sensitive personal information such as
                government identification numbers, financial account details,
                or precise real-time location tracking.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                How We Use Your Information
              </Text>

              <Text style={styles.paragraph}>
                Information collected by YardWise is used solely to provide,
                improve, and maintain the service. This includes generating soil
                reports, improving recommendation accuracy, and ensuring the
                platform functions correctly.
              </Text>

              <Text style={styles.paragraph}>
                We do not use your information for purposes unrelated to the
                YardWise service.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Data Sharing
              </Text>

              <Text style={styles.paragraph}>
                YardWise does not sell your personal data. We do not share your
                information with third parties except where required to operate
                the service or comply with applicable laws.
              </Text>

              <Text style={styles.paragraph}>
                Any service providers used to support YardWise are required to
                handle data responsibly and in accordance with applicable
                privacy standards.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Data Retention
              </Text>

              <Text style={styles.paragraph}>
                We retain information only for as long as necessary to provide
                the YardWise service and fulfill the purposes outlined in this
                policy. You may request deletion of your data at any time.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Your Choices
              </Text>

              <Text style={styles.paragraph}>
                You may choose not to provide certain information, though doing
                so may limit the functionality of the service. You may also
                request access to, correction of, or deletion of your
                information.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Independent Platform
              </Text>

              <Text style={styles.paragraph}>
                YardWise is an independent platform. While it uses publicly
                available data sources, it is not affiliated with or endorsed by
                any government agency.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Changes to This Policy
              </Text>

              <Text style={styles.paragraph}>
                We may update this Privacy Policy from time to time to reflect
                changes in the service or legal requirements. Updates will be
                posted on this page.
              </Text>

              <Text style={styles.paragraph}>
                If you have questions about this Privacy Policy, please contact
                us through the Contact page.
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
