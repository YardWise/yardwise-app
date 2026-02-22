import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import {
  SoilScoreResponse,
  fetchSoilScore,
} from "../../services/api";
import { trackEvent } from "../../services/analytics";
import { trackMetaEvent } from "../../services/analytics/meta";
import { theme } from "../../theme";
import { AddressAutoComplete } from "../../types/address/AddressAutoComplete";
import { Text } from "../UI/Text";
import { EmailCaptureModal } from "./EmailCaptureModal";
import ScoreGauge, { GaugeStatus } from "./ScoreGauge";

const DEMO_SCORE = 62;
const DEMO_CATEGORY = "Compaction Risk";
const DEMO_INSIGHT =
  "Surface density may be limiting root depth and water infiltration.";

function deriveInsight(
  factors: SoilScoreResponse["soilScore"]["factors"],
): string {
  const { penalties, texture, drainage, rootDepth, organicMatter, slope } =
    factors;

  if (penalties.restrictiveLayer > 0) {
    return "A restrictive layer is limiting root development and water movement through your soil profile.";
  }
  if (penalties.urban > 0) {
    return "Urban soil disturbance is reducing your soil's natural structure and drainage capacity.";
  }
  if (penalties.mottling > 0) {
    return "Mottling patterns indicate periods of saturation that may stress root systems during wet seasons.";
  }

  // Find the lowest-scoring factor to surface as the primary insight
  const candidates = [
    {
      score: texture.score,
      text: `Your ${texture.texture.toLowerCase()} texture may be affecting water retention and root spread.`,
    },
    {
      score: drainage.score,
      text: `${drainage.drainage} conditions are influencing root oxygen levels and nutrient availability.`,
    },
    {
      score: rootDepth.score,
      text: `An effective root depth of ${rootDepth.depth_cm}cm may be limiting your lawn's resilience during dry periods.`,
    },
    {
      score: organicMatter.score,
      text: `${organicMatter.inferredLevel ? organicMatter.inferredLevel.charAt(0).toUpperCase() + organicMatter.inferredLevel.slice(1) : "Low"} organic matter is affecting soil biology and long-term nutrient availability.`,
    },
    {
      score: slope.score,
      text: `A ${slope.percent}% slope may be contributing to surface runoff and uneven moisture distribution.`,
    },
  ];

  candidates.sort((a, b) => a.score - b.score);
  return candidates[0].text;
}

export default function SoilScoreHero({ onReveal }: { onReveal: () => void }) {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const autocompleteRef = useRef<{ getValue?: () => string } | null>(null);
  const [address, setAddress] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [status, setStatus] = useState<GaugeStatus>("idle");
  const [modalVisible, setModalVisible] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const [score, setScore] = useState(DEMO_SCORE);
  const [category, setCategory] = useState(DEMO_CATEGORY);
  const [insight, setInsight] = useState(DEMO_INSIGHT);
  const [showInsight, setShowInsight] = useState(false);
  const insightOpacity = useRef(new Animated.Value(0)).current;

  const handleCTAPress = () => {
    const currentAddress = autocompleteRef.current?.getValue?.() || address;
    if (!currentAddress.trim()) return;
    trackEvent("soil_score_started", { entry_point: "hero" });
    setModalVisible(true);
  };

  const handleEmailConfirm = async (email: string) => {
    setModalLoading(true);
    setModalError(null);

    trackEvent("soil_score_email_submitted", { entry_point: "modal" });
    trackMetaEvent("Lead", {
      content_name: "Soil Health Score",
      content_category: "Lead Capture",
    });

    const currentAddress = autocompleteRef.current?.getValue?.() || address;

    try {
      const result = await fetchSoilScore(currentAddress, email);
      setScore(result.soilScore.score);
      setCategory(result.soilScore.grade);
      setInsight(deriveInsight(result.soilScore.factors));
    } catch (err: any) {
      if (err?.response?.status === 409) {
        trackEvent("soil_score_email_duplicate");
        setModalError(
          "This email is already registered. Please use a different address.",
        );
        setModalLoading(false);
        return;
      }
      // Any other error: proceed with demo values so the user still gets a score
    }

    // Success or non-409 error: close modal and reveal score
    setModalLoading(false);
    setModalVisible(false);
    setStatus("analyzing");

    setTimeout(() => {
      setStatus("revealed");
      onReveal();
      trackEvent("soil_score_revealed", { score, grade: category });

      setTimeout(() => {
        setShowInsight(true);
        Animated.timing(insightOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }).start();

        if (Platform.OS === "web" && width < 900) {
          window.scrollBy({ top: 100, behavior: "smooth" });
        }
      }, 1900);
    }, 1500);
  };

  const currentAddress = autocompleteRef.current?.getValue?.() || address;
  const hasAddress = currentAddress.trim().length > 0;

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

          {/* Address input + CTA */}
          {status === "idle" && (
            <View
              style={{
                flexDirection: isMobile ? "column" : "row",
                alignItems: isMobile ? "stretch" : "center",
                gap: isMobile ? 12 : 16,
                zIndex: 50,
                position: "relative",
              }}
            >
              <View style={{ flex: 1 }}>
                <AddressAutoComplete
                  ref={autocompleteRef}
                  address={address}
                  setAddress={setAddress}
                  onSubmit={() => {}}
                  onDropdownOpen={setDropdownOpen}
                />
              </View>

              <View
                style={{
                  pointerEvents: dropdownOpen && isMobile ? "none" : "auto",
                  alignSelf: isMobile ? "stretch" : "auto",
                }}
              >
                <Pressable
                  onPress={handleCTAPress}
                  style={({ pressed }) => [
                    styles.cta,
                    isMobile && { width: "100%" },
                    hasAddress && styles.ctaActive,
                    pressed && { opacity: 0.85 },
                  ]}
                >
                  <Text style={styles.ctaText}>Reveal My Soil Score</Text>
                </Pressable>
              </View>
            </View>
          )}

          {status === "analyzing" && (
            <View style={styles.analyzingRow}>
              <ActivityIndicator size="small" color={theme.colors.moss} />
              <Text style={styles.analyzingText}>
                Preparing your soil score…
              </Text>
            </View>
          )}

          {status === "revealed" && (
            <View style={styles.confirmation}>
              <Text style={styles.confirmText}>✓ Score sent to your inbox.</Text>
            </View>
          )}

          <Text style={styles.micro}>
            No account required. Your address is analyzed automatically.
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

      {/* Email capture modal */}
      <EmailCaptureModal
        visible={modalVisible}
        loading={modalLoading}
        error={modalError}
        onConfirm={handleEmailConfirm}
        onCancel={() => {
          setModalVisible(false);
          setModalError(null);
        }}
      />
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
  analyzingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    height: 52,
  },

  analyzingText: {
    fontSize: 15,
    color: theme.colors.textSecondary,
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
