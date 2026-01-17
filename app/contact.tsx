import Head from "expo-router/head";
import React, { useEffect, useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

import Footer from "../src/components/Layout/Footer";
import Screen from "../src/components/Layout/Screen";
import { Text } from "../src/components/UI/Text";
import { sendContactMessage } from "../src/services/api";
import { theme } from "../src/theme";

/* =========================
   Config
========================= */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RECAPTCHA_SITE_KEY = process.env.EXPO_PUBLIC_RECAPTCHA_SITE_KEY;

/* =========================
   Component
========================= */

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Honeypot
  const [company, setCompany] = useState("");

  const [emailError, setEmailError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  /* =========================
     Load reCAPTCHA (web only)
  ========================= */

  useEffect(() => {
    if (Platform.OS !== "web" || !RECAPTCHA_SITE_KEY) {
      return;
    }

    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  async function getCaptchaToken(): Promise<string | undefined> {
    if (
      Platform.OS !== "web" ||
      !(window as any).grecaptcha ||
      !RECAPTCHA_SITE_KEY
    ) {
      return undefined;
    }

    return (window as any).grecaptcha.execute(RECAPTCHA_SITE_KEY, {
      action: "contact",
    });
  }

  /* =========================
     Validation
  ========================= */

  function validateEmail(value: string) {
    if (!value.trim()) return "Email is required";
    if (!EMAIL_REGEX.test(value.trim())) return "Enter a valid email address";
    return null;
  }

  /* =========================
     Submit
  ========================= */

  async function handleSubmit() {
    if (submitting) return;

    const emailValidation = validateEmail(email);
    if (emailValidation) {
      setEmailError(emailValidation);
      return;
    }

    setSubmitting(true);

    try {
      const captchaToken = await getCaptchaToken();

      await sendContactMessage({
        name,
        email,
        message,
        company,
        captchaToken,
      });

      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setCompany("");
      setEmailError(null);
    } finally {
      setSubmitting(false);
    }
  }

  /* =========================
     Render
  ========================= */

  return (
    <>
      <Head>
        <title>YardWise — Contact</title>
        <meta
          name="description"
          content="Have questions about your soil report or our services? Get in touch with the YardWise support team."
        />
      </Head>

      {/* 🔑 PAGE SHELL — OWNS VIEWPORT HEIGHT */}
      <View style={styles.pageShell}>
        <Screen style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={styles.scrollContent}>
            {/* HERO */}
            <View style={styles.hero}>
              <View style={styles.heroInner}>
                <Text variant="h2">Contact</Text>
              </View>
            </View>

            {/* CONTENT */}
            <View style={styles.content}>
              <View style={styles.inner}>
                {submitted ? (
                  <View style={styles.successWrapper}>
                    <View style={styles.successBox}>
                      <Text style={styles.successTitle}>
                        Message received 🌱
                      </Text>
                      <Text style={styles.successText}>
                        Thanks for reaching out. We’ve received your message and
                        will review it shortly.
                      </Text>
                    </View>
                  </View>
                ) : (
                  <>
                    <Text style={styles.paragraph}>
                      Have a question, suggestion, or feedback about YardWise?
                      We read every message and appreciate hearing from you.
                    </Text>

                    <Text style={styles.paragraph}>
                      While we may not be able to respond immediately, we do our
                      best to review and reply to all inquiries.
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
                        onChangeText={(val) => {
                          setEmail(val);
                          setEmailError(validateEmail(val));
                        }}
                        style={styles.input}
                        placeholderTextColor={theme.colors.textSecondary}
                        autoCapitalize="none"
                        keyboardType="email-address"
                      />

                      {emailError && (
                        <Text style={styles.errorText}>{emailError}</Text>
                      )}

                      <TextInput
                        placeholder="Your message"
                        value={message}
                        onChangeText={setMessage}
                        style={[styles.input, styles.textarea]}
                        multiline
                        placeholderTextColor={theme.colors.textSecondary}
                      />

                      {/* Honeypot */}
                      <TextInput
                        value={company}
                        onChangeText={setCompany}
                        style={styles.honeypot}
                        autoComplete="off"
                        importantForAutofill="no"
                      />

                      <Pressable
                        style={[
                          styles.button,
                          (submitting || emailError) && {
                            opacity: 0.6,
                          },
                        ]}
                        onPress={handleSubmit}
                        disabled={submitting || !!emailError}
                      >
                        <Text style={styles.buttonText}>
                          {submitting ? "Sending…" : "Send message"}
                        </Text>
                      </Pressable>
                    </View>

                    <Text style={styles.note}>
                      This form is for general inquiries only. Please do not
                      include sensitive or private information.
                    </Text>
                  </>
                )}
              </View>
            </View>
          </ScrollView>
        </Screen>

        {/* FOOTER STAYS PINNED */}
        <Footer />
      </View>
    </>
  );
}

/* =========================
   Styles
========================= */

const styles = StyleSheet.create({
  /* 🔑 Owns viewport height */
  pageShell: {
    minHeight: Platform.OS === "web" ? "68svh" : "100%",
    display: "flex",
    flexDirection: "column",
  },

  scrollContent: {
    flexGrow: 1,
    marginBottom: 50,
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
    flexGrow: 1,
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

  honeypot: {
    position: "absolute",
    left: -10000,
    top: -10000,
    height: 0,
    width: 0,
    opacity: 0,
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

  errorText: {
    fontSize: 12,
    color: "#b91c1c",
    marginBottom: theme.spacing.sm,
  },

  note: {
    marginTop: theme.spacing.sm,
    fontSize: 12,
    color: theme.colors.textSecondary,
  },

  successWrapper: {
    flex: 1,
    justifyContent: "center",
    width: "100%",
    marginBottom: 168,
  },

  successBox: {
    backgroundColor: "#F0FDF4",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#BBF7D0",
  },

  successTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },

  successText: {
    fontSize: 14,
    color: "#166534",
    lineHeight: 22,
  },
});
