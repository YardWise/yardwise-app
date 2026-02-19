import { useRef, useState } from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { submitSoilScoreEmail } from "../../services/api";
import { theme } from "../../theme";
import { Text } from "../UI/Text";
import ScoreGauge, { GaugeStatus } from "./ScoreGauge";

const DEMO_SCORE = 62;
const DEMO_CATEGORY = "Compaction Risk";
const DEMO_INSIGHT =
  "Surface density may be limiting root depth and water infiltration.";

function isValidEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export default function SoilScoreHero({ onReveal }: { onReveal: () => void }) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const [status, setStatus] = useState<GaugeStatus>("idle");
  const [email, setEmail] = useState("");
  const [score, setScore] = useState(DEMO_SCORE);
  const [category, setCategory] = useState(DEMO_CATEGORY);
  const [insight, setInsight] = useState(DEMO_INSIGHT);
  const [showInsight, setShowInsight] = useState(false);
  const insightOpacity = useRef(new Animated.Value(0)).current;

  const valid = isValidEmail(email);

  const handleSubmit = async () => {
    if (!valid || status !== "idle") return;
    setStatus("analyzing");

    try {
      const result = await submitSoilScoreEmail(email);
      setScore(result.score);
      setCategory(result.category);
      setInsight(result.insight);
    } catch {
      // API not ready — demo values remain
    }

    setTimeout(() => {
      setStatus("revealed");
      onReveal();

      // Insight fades in after gauge animation completes
      setTimeout(() => {
        setShowInsight(true);
        Animated.timing(insightOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }).start();

        // Mobile: nudge scroll so gauge is fully in view
        if (Platform.OS === "web" && width < 900) {
          window.scrollBy({ top: 100, behavior: "smooth" });
        }
      }, 1900);
    }, 1500);
  };

  return (
    <View style={[styles.section, isMobile && styles.sectionMobile]}>
      <View style={[styles.inner, isMobile && styles.innerMobile]}>
        {/* ── LEFT ── */}
        <View style={[styles.left, isMobile && styles.leftMobile]}>
          <Text style={styles.eyebrow}>Soil Intelligence Report</Text>

          <Text variant="h1" style={styles.headline}>
            Your lawn's problems{"\n"}start underground.
          </Text>

          <Text style={styles.subheadline}>
            YardWise analyzes USDA soil survey data, drainage profiles, and
            local environmental conditions to produce a diagnostic score for the
            soil beneath your specific address.
          </Text>

          {/* Email input + CTA */}
          {status !== "revealed" ? (
            <View
              style={{
                flexDirection: isMobile ? "column" : "row",
                gap: 12,
              }}
            >
              <TextInput
                value={email}
                onChangeText={setEmail}
                onSubmitEditing={handleSubmit}
                placeholder="Enter your email address"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={status === "idle"}
                style={[
                  styles.input,
                  isMobile ? { width: "100%" } : { flex: 1 },
                  status === "analyzing" && { opacity: 0.5 },
                ]}
                placeholderTextColor={theme.colors.muted}
              />

              <Pressable
                onPress={handleSubmit}
                disabled={!valid || status === "analyzing"}
                style={({ pressed }) => [
                  styles.cta,
                  isMobile && { width: "100%" },
                  valid && status === "idle" && styles.ctaActive,
                  pressed && { opacity: 0.85 },
                ]}
              >
                <Text style={styles.ctaText}>
                  {status === "analyzing"
                    ? "Analyzing…"
                    : "Reveal My Soil Score"}
                </Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.confirmation}>
              <Text style={styles.confirmText}>✓ Score sent to your inbox.</Text>
            </View>
          )}

          {/* Microcopy */}
          <Text style={styles.micro}>
            {valid && status === "idle"
              ? "We'll send your full breakdown to this address."
              : "No account required. Your address is analyzed automatically."}
          </Text>
        </View>

        {/* ── RIGHT: Gauge ── */}
        <View style={[styles.right, isMobile && styles.rightMobile]}>
          <ScoreGauge status={status} score={score} category={category} />

          {showInsight && (
            <Animated.View
              style={[styles.insightBlock, { opacity: insightOpacity }]}
            >
              <Text style={styles.insightText}>"{insight}"</Text>
              <Text style={styles.comparisonText}>
                Lower than 58% of properties in your region.
              </Text>
            </Animated.View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    paddingTop: 120,
    paddingBottom: 80,
    paddingHorizontal: theme.spacing.xl,
  },
  sectionMobile: {
    paddingTop: 96,
    paddingBottom: 56,
    paddingHorizontal: theme.spacing.lg,
  },
  inner: {
    maxWidth: 1100,
    width: "100%",
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 64,
  },
  innerMobile: {
    flexDirection: "column",
    gap: 48,
  },
  left: {
    flex: 1,
    maxWidth: 560,
  },
  leftMobile: {
    maxWidth: "100%",
  },
  right: {
    alignItems: "center",
  },
  rightMobile: {
    width: "100%",
    alignItems: "center",
  },
  eyebrow: {
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: theme.colors.deepForest,
    opacity: 0.6,
    marginBottom: 16,
    fontWeight: "600",
  },
  headline: {
    marginBottom: 20,
  },
  subheadline: {
    fontSize: 17,
    lineHeight: 26,
    color: theme.colors.muted,
    marginBottom: 36,
  },
  input: {
    height: 52,
    paddingHorizontal: 18,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.10)",
    backgroundColor: "#fff",
    fontSize: 16,
    color: theme.colors.textPrimary,
    outlineStyle: "none",
  },
  cta: {
    height: 52,
    paddingHorizontal: 22,
    borderRadius: 10,
    backgroundColor: theme.colors.deepForest,
    alignItems: "center",
    justifyContent: "center",
    opacity: 0.4,
  },
  ctaActive: {
    opacity: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
    shadowOpacity: 0.12,
    transform: [{ translateY: -1 }],
  },
  ctaText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  micro: {
    marginTop: 12,
    fontSize: 12,
    color: theme.colors.muted,
  },
  confirmation: {
    height: 52,
    justifyContent: "center",
  },
  confirmText: {
    fontSize: 15,
    color: theme.colors.deepForest,
    fontWeight: "600",
  },
  insightBlock: {
    marginTop: 20,
    maxWidth: 260,
    alignItems: "center",
  },
  insightText: {
    fontSize: 13,
    color: theme.colors.muted,
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 8,
  },
  comparisonText: {
    fontSize: 12,
    color: theme.colors.muted,
    textAlign: "center",
  },
});
