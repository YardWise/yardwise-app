import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  Image,
  Platform,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { theme } from "../../theme";
import { AddressAutoComplete } from "../../types/address/AddressAutoComplete";
import { Button } from "../UI/Button";
import { Text } from "../UI/Text";

interface HeroProps {
  address: string;
  setAddress: (v: string) => void;
  onSubmit: (address?: string) => void;
}

// Toggle the "Used across 50 states." proof badge on/off
const SHOW_PROOF_LINE = true;

export default function HeroSection({
  address,
  setAddress,
  onSubmit,
}: HeroProps) {
  const autocompleteRef = useRef<{ getValue?: () => string } | null>(null);
  const { width } = useWindowDimensions();
  const isMobile = width < 900;

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [ready, setReady] = useState(false);

  const handleButtonPress = () => {
    const webValue = autocompleteRef.current?.getValue?.();
    const finalAddress = webValue || address || "";
    onSubmit(finalAddress);
  };

  /**
   * Safari mobile browser fix:
   * - Wait one paint before mounting video + web components
   * - Desktop is unaffected
   */
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  /**
   * Autoplay video AFTER mount (Safari-safe)
   */
  useEffect(() => {
    if (!ready || Platform.OS !== "web") return;
    const v = document.querySelector("video");
    if (v) v.play().catch(() => {});
  }, [ready]);

  return (
    <View
      style={{
        width: "100%",
        paddingTop: isMobile ? 90 : 120,
        paddingBottom: 32,
        paddingHorizontal: 24,
        position: "relative",
        zIndex: 100,
      }}
    >
      <View
        style={{
          maxWidth: 1100,
          width: "100%",
          alignSelf: "center",
          flexDirection: isMobile ? "column" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: isMobile ? 40 : 64,
          position: "relative",
        }}
      >
        {/* ── LEFT COLUMN ───────────────────────────────────────── */}
        <View
          style={{
            flex: 1,
            width: "100%",
            maxWidth: isMobile ? "100%" : 560,
            position: "relative",
          }}
        >
          <Text
            variant="h1"
            style={{
              marginBottom: 16,
              textAlign: isMobile ? "center" : "left",
            }}
          >
            Start With Your Soil.{"\n"}Fix Lawn Problems at the Source.
          </Text>

          <Text
            style={{
              marginBottom: 32,
              fontSize: 18,
              color: theme.colors.textSecondary,
              textAlign: isMobile ? "center" : "left",
            }}
          >
            YardWise analyzes real soil data beneath your address to explain why
            your lawn behaves the way it does and what to do next.
          </Text>

          {/* Invisible focus anchor (Safari quirk) */}
          {Platform.OS === "web" && (
            <input
              tabIndex={-1}
              style={{ position: "absolute", opacity: 0, height: 0, width: 0 }}
            />
          )}

          {/* ── INPUT + CTA ROW ─────────────────────────────────────
              The input and button live ONLY in this row. Badges and
              helper text live BELOW so they never inflate the row
              height and push the button out of alignment.           */}
          <View
            style={{
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "stretch" : "center",
              gap: isMobile ? 12 : 25,
              position: "relative",
              zIndex: 50,
            }}
          >
            {/* Address input — takes remaining width */}
            <View style={{ flex: 1 }}>
              {ready && (
                <AddressAutoComplete
                  ref={autocompleteRef}
                  address={address}
                  setAddress={setAddress}
                  onSubmit={onSubmit}
                  onDropdownOpen={setDropdownOpen}
                />
              )}
            </View>

            {/* CTA button */}
            <View
              style={{
                pointerEvents: dropdownOpen && isMobile ? "none" : "auto",
                alignSelf: isMobile ? "stretch" : "auto",
              }}
            >
              <Button
                title="Check Your Soil"
                onPress={handleButtonPress}
                analyticsEvent="recommendation_started"
                analyticsParams={{ location: "Landing Page" }}
                fullWidth={isMobile}
              />
            </View>
          </View>

          {/* ── BADGES + HELPER — below the input/button row ──────── */}
          <View
            style={{
              marginTop: isMobile ? 30 : 24,
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "center" : "flex-start",
              gap: 8,
            }}
          >
            {/* Trust badge: "Built on USDA & Global Soil Data" */}
            <View style={styles.badge}>
              <MaterialCommunityIcons
                name="layers-outline"
                size={13}
                color={theme.colors.deepForest}
              />
              <Text style={styles.badgeText}>
                Built on USDA & Global Soil Data • Used across 50 states
              </Text>
            </View>
            {/* Proof badge: "Used across 50 states." — toggle via SHOW_PROOF_LINE
            {SHOW_PROOF_LINE && (
              <View style={styles.badge}>
                <MaterialCommunityIcons
                  name="map-marker-outline"
                  size={13}
                  color={theme.colors.deepForest}
                />
                <Text style={styles.badgeText}>Used across 50 states.</Text>
              </View>
            )} */}
          </View>

          {/* Helper microcopy */}
          <Text
            style={{
              marginTop: 15,
              fontSize: 15,
              color: theme.colors.textSecondary,
              textAlign: isMobile ? "center" : "left",
            }}
          >
            Personalized lawn answers in under 2 minutes. No tools. No visits.
          </Text>
        </View>

        {/* ── RIGHT COLUMN — OWL / VIDEO ────────────────────────── */}
        {/* ~17% smaller than original (500 → 420, video 480 → 400, image 320 → 270) */}
        <View
          style={{
            flex: 1,
            width: "100%",
            maxWidth: isMobile ? 300 : 420,
            alignItems: "center",
            position: "relative",
            zIndex: isMobile ? -1 : 0,
            pointerEvents: "none",
            justifyContent: isMobile ? "flex-end" : "center",
          }}
        >
          {ready && Platform.OS === "web" ? (
            <video
              loop
              muted
              playsInline
              autoPlay
              preload="auto"
              style={{ width: "100%", maxWidth: 400, borderRadius: 16 }}
            >
              <source
                src="/animations/landing/yardwise-owl-looped.mp4"
                type="video/mp4"
              />
            </video>
          ) : (
            <Image
              source={require("../../../assets/images/landing/yardwise-owl-hp-search.png")}
              style={{
                width: "100%",
                maxWidth: 270,
                height: 270,
                resizeMode: "contain",
              }}
            />
          )}
        </View>
      </View>

      {/* SEPARATOR */}
      <View
        style={{
          width: "100%",
          alignItems: "center",
          marginTop: isMobile ? 48 : 80,
        }}
      >
        <View
          style={{
            width: 80,
            height: 2,
            backgroundColor: theme.colors.moss,
            opacity: 0.25,
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Shared pill badge style for both trust + proof badges
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: "rgba(46, 89, 57, 0.07)",
    borderWidth: 1,
    borderColor: "rgba(46, 89, 57, 0.15)",
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.deepForest,
    opacity: 0.85,
  },
});
