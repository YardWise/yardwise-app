import React, { useState } from "react";
import { Platform, Pressable, StyleSheet, TextInput, View } from "react-native";
import { requestMagicLink } from "../../services/authApi";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function AuthEmail() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);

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
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // ── CONFIRMATION STATE ──
  if (sent) {
    return (
      <View style={styles.confirmBox}>
        <View style={styles.confirmIconWrap}>
          <Text style={styles.confirmIconText}>✉</Text>
        </View>

        <Text style={styles.confirmTitle}>Check your email</Text>

        <Text style={styles.confirmBody}>
          We sent a secure sign-in link to{" "}
          <Text style={styles.confirmEmail}>{email}</Text>. It expires in 10
          minutes.
        </Text>

        <Pressable
          onPress={() => {
            setSent(false);
            setEmail("");
          }}
          style={styles.resendBtn}
        >
          <Text style={styles.resendText}>Try a different email →</Text>
        </Pressable>
      </View>
    );
  }

  // ── EMAIL INPUT STATE ──
  return (
    <View style={styles.wrapper}>
      <TextInput
        value={email}
        onChangeText={setEmail}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="Enter your email"
        placeholderTextColor={theme.colors.muted}
        style={[
          styles.input,
          focused && styles.inputFocused,
          !!error && styles.inputError,
          Platform.OS === "web" && ({ outlineStyle: "none" } as any),
        ]}
        onSubmitEditing={handleSubmit}
        returnKeyType="go"
      />

      {error && <Text style={styles.errorText}>{error}</Text>}

      <Pressable
        onPress={handleSubmit}
        disabled={loading}
        onHoverIn={
          Platform.OS === "web" ? () => setCtaHovered(true) : undefined
        }
        onHoverOut={
          Platform.OS === "web" ? () => setCtaHovered(false) : undefined
        }
        style={[
          styles.cta,
          ctaHovered && !loading && styles.ctaHovered,
          loading && styles.ctaLoading,
          Platform.OS === "web" && ({ cursor: "pointer" } as any),
        ]}
      >
        <Text style={styles.ctaText}>
          {loading ? "Sending link…" : "Continue with email"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 20,
  },
  input: {
    height: 48,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: "#FAFAF8",
    fontSize: 15,
    color: theme.colors.textPrimary,
    marginBottom: 10,
  },
  inputFocused: {
    borderColor: theme.colors.moss,
    backgroundColor: "#FFFFFF",
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  errorText: {
    fontSize: 13,
    color: theme.colors.error,
    marginBottom: 8,
  },
  cta: {
    height: 48,
    backgroundColor: theme.colors.deepForest,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaHovered: {
    backgroundColor: theme.colors.greenDark,
  },
  ctaLoading: {
    opacity: 0.65,
  },
  ctaText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
    letterSpacing: 0.2,
  },

  /* ── Confirmation ── */
  confirmBox: {
    marginTop: 20,
    alignItems: "center",
    paddingVertical: 8,
  },
  confirmIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#EBF3E8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  confirmIconText: {
    fontSize: 24,
    color: theme.colors.deepForest,
    lineHeight: 28,
  },
  confirmTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.textPrimary,
    marginBottom: 8,
  },
  confirmBody: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 20,
  },
  confirmEmail: {
    fontWeight: "600",
    color: theme.colors.textPrimary,
  },
  resendBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  resendText: {
    fontSize: 14,
    color: theme.colors.moss,
    fontWeight: "500",
  },
});
