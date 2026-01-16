import Head from 'expo-router/head';
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, TextInput, View } from "react-native";
import Footer from '../src/components/Layout/Footer';
import Screen from "../src/components/Layout/Screen";
import { Text } from "../src/components/UI/Text";
import { theme } from "../src/theme";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  return (
    <>
      <Head>
        <title>YardWise — Contact</title>
        <meta name="description" content="Have questions about your soil report or our services? Get in touch with the YardWise support team for expert assistance" />
      </Head>
      <Screen>
        <ScrollView contentContainerStyle={styles.page}>
          {/* HERO */}
          <View style={styles.hero}>
            <View style={styles.heroInner}>
              <Text variant="h2">Contact</Text>
            </View>
          </View>

          {/* CONTENT */}
          <View style={styles.content}>
            <View style={styles.inner}>
              <Text style={styles.paragraph}>
                Have a question, suggestion, or feedback about YardWise?  
                We read every message and appreciate hearing from you.
              </Text>

              <Text style={styles.paragraph}>
                While we may not be able to respond immediately, we do our best
                to review and reply to all inquiries.
              </Text>

              {/* FORM */}
              <View style={styles.form}>
                <TextInput
                  placeholder="Your name"
                  value={name}
                  onChangeText={setName}
                  style={styles.input}
                  placeholderTextColor={theme.colors.textSecondary}
                />

                <TextInput
                  placeholder="Your email"
                  value={email}
                  onChangeText={setEmail}
                  style={styles.input}
                  placeholderTextColor={theme.colors.textSecondary}
                />

                <TextInput
                  placeholder="Your message"
                  value={message}
                  onChangeText={setMessage}
                  style={[styles.input, styles.textarea]}
                  multiline
                  placeholderTextColor={theme.colors.textSecondary}
                />

                <Pressable style={styles.button}>
                  <Text style={styles.buttonText}>Send message</Text>
                </Pressable>
              </View>

              <Text style={styles.note}>
                This form is for general inquiries only.  
                Please do not include sensitive or private information.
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
    maxWidth: 700,
    width: "100%",
    alignItems: "flex-start",
  },

  paragraph: {
    fontSize: 14,
    lineHeight: 22,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },

  form: {
    width: "100%",
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },

  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    backgroundColor: theme.colors.bg,
  },

  textarea: {
    height: 120,
    textAlignVertical: "top",
  },

  button: {
    marginTop: theme.spacing.sm,
    backgroundColor: theme.colors.moss,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "500",
  },

  note: {
    marginTop: theme.spacing.sm,
    fontSize: 12,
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
