import Head from 'expo-router/head';
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Footer from '../src/components/Layout/Footer';
import Screen from "../src/components/Layout/Screen";
import { Text } from "../src/components/UI/Text";
import { theme } from "../src/theme";

export default function Careers() {
  return (
    <>
      <Head>
        <title>YardWise — Careers</title>
        <meta name="description" content="Join the YardWise team and help us build the future of sustainable, data-powered home gardening and lawn maintenance." />
      </Head>
      <Screen>
        <ScrollView contentContainerStyle={styles.page}>
          {/* HERO */}
          <View style={styles.hero}>
            <View style={styles.heroInner}>
              <Text variant="h2">Careers</Text>
            </View>
          </View>

          {/* CONTENT */}
          <View style={styles.content}>
            <View style={styles.inner}>
              <Text style={styles.paragraph}>
                YardWise is building tools that help homeowners make clearer,
                more informed decisions about their soil and lawn. Our work is
                grounded in real data, thoughtful engineering, and long-term
                trust.
              </Text>

              <Text style={styles.paragraph}>
                We believe good products are built deliberately — by people who
                care about accuracy, clarity, and the real-world impact of what
                they create.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Our Values
              </Text>

              <Text style={styles.paragraph}>
                • Clarity over complexity  
                {"\n"}• Honest, explainable systems  
                {"\n"}• Respect for users and their decisions  
                {"\n"}• Long-term thinking over short-term growth
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Open Roles
              </Text>

              <Text style={styles.paragraph}>
                YardWise is not actively hiring at this time. As the platform
                grows, opportunities may open for individuals interested in
                engineering, data, design, and product work aligned with our
                mission.
              </Text>

              <Text style={styles.paragraph}>
                If you’re interested in future opportunities, you’re welcome to
                reach out and introduce yourself.
              </Text>

              <Text variant="h3" style={styles.sectionTitle}>
                Get in Touch
              </Text>

              <Text style={styles.paragraph}>
                For general inquiries or expressions of interest, please contact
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
    maxWidth: 800,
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

