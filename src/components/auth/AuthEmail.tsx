import React, { useState } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { requestMagicLink } from "../../services/authApi";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function AuthEmail() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    setError(null);

    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      await requestMagicLink(email);
      setSent(true);
    } catch (err) {
      // console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // ---- CONFIRMATION STATE ----
  if (sent) {
    return (
      <View>
        <Text variant="body" style={styles.confirmTitle}>
          Check your email
        </Text>
        <Text variant="caption" style={styles.confirmText}>
          We sent a secure sign-in link to{" "}
          <Text style={{ fontWeight: "500" }}>{email}</Text>.
        </Text>
      </View>
    );
  }

  // ---- EMAIL INPUT STATE ----
  return (
    <View>
      <TextInput
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="Email address"
        placeholderTextColor={theme.colors.moss}
        style={styles.input}
      />

      {error && (
        <Text variant="caption" style={styles.error}>
          {error}
        </Text>
      )}

      <Pressable
        style={[styles.cta, loading && { opacity: 0.7 }]}
        onPress={handleSubmit}
        disabled={loading}
      >
        <Text variant="body" style={styles.ctaText}>
          {loading ? "Sending…" : "Continue"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.sageGreen,
    marginBottom: 12,
  },
  cta: {
    backgroundColor: theme.colors.deepForest,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  ctaText: {
    color: "#fff",
  },
  error: {
    color: "#DC2626",
    marginBottom: 8,
    textAlign: "center",
  },
  confirmTitle: {
    textAlign: "center",
    marginBottom: 8,
  },
  confirmText: {
    textAlign: "center",
    opacity: 0.8,
  },
});
