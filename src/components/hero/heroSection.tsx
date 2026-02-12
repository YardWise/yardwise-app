import React, { useEffect, useRef, useState } from "react";
import { Image, Platform, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { AddressAutoComplete } from "../../types/address/AddressAutoComplete";
import { Button } from "../UI/Button";
import { Text } from "../UI/Text";

interface HeroProps {
  address: string;
  setAddress: (v: string) => void;
  onSubmit: (address?: string) => void;
}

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
        {/* LEFT */}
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
              style={{
                position: "absolute",
                opacity: 0,
                height: 0,
                width: 0,
              }}
            />
          )}

          {/* INPUT + CTA */}
          <View
            style={{
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "stretch" : "center",
              gap: isMobile ? 12 : 30,
              position: "relative",
            }}
          >
            <View
              style={{
                flex: 1,
                position: "relative",
                zIndex: 50,
              }}
            >
              {ready && (
                <AddressAutoComplete
                  ref={autocompleteRef}
                  address={address}
                  setAddress={setAddress}
                  onSubmit={onSubmit}
                  onDropdownOpen={setDropdownOpen}
                />
              )}

              {/* Helper text */}
              <Text
                style={{
                  marginTop: 10,
                  fontSize: 15,
                  marginLeft: 8,
                  color: theme.colors.textSecondary,
                  // opacity: 0.8,
                  textAlign: isMobile ? "center" : "left",
                }}
              >
                Personalized lawn answers in under 2 minutes. No tools. No
                visits.
              </Text>
            </View>

            <View
              style={{
                position: "relative",
                zIndex: isMobile ? 1 : 10,
                pointerEvents: dropdownOpen && isMobile ? "none" : "auto",
                alignSelf: isMobile ? "stretch" : "center",
                marginBottom: isMobile ? 40 : 55,
              }}
            >
              <Button
                title="Check Your Soil"
                onPress={handleButtonPress}
                analyticsEvent="recommendation_started"
                analyticsParams={{
                  location: "Landing Page",
                }}
                fullWidth={isMobile}
              />
            </View>
          </View>
        </View>

        {/* RIGHT — MEDIA */}
        <View
          style={{
            flex: 1,
            width: "100%",
            maxWidth: isMobile ? 360 : 500,
            alignItems: "center",
            position: "relative",
            zIndex: isMobile ? -1 : 0,
            pointerEvents: "none",
          }}
        >
          {ready && Platform.OS === "web" ? (
            <video
              loop
              muted
              playsInline
              autoPlay
              preload="auto"
              style={{
                width: "100%",
                maxWidth: 480,
                borderRadius: 16,
              }}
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
                maxWidth: 320,
                height: 320,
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
