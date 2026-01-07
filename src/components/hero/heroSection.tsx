import React, { useRef, useState } from "react";
import { View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { AddressAutocomplete } from "../../types/address/AddressAutoComplete";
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

  const handleButtonPress = () => {
    const webValue = autocompleteRef.current?.getValue?.();
    const finalAddress = webValue || address || "";
    onSubmit(finalAddress);
  };

  return (
    <View
      style={{
        width: "100%",
        paddingTop: isMobile ? 80 : 120,
        paddingBottom: 32,
        paddingHorizontal: 24,
        position: "relative",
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
        {/* LEFT — COPY + INPUT */}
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
            Know Your Soil.{"\n"}Grow Your Best Lawn.
          </Text>

          <Text
            style={{
              marginBottom: 32,
              fontSize: 16,
              color: theme.colors.textSecondary,
              textAlign: isMobile ? "center" : "left",
            }}
          >
            YardWise analyzes the soil beneath your home and delivers personalized
            lawn care recommendations.
          </Text>

          {/* INPUT + CTA CONTAINER */}
          <View
            style={{
              flexDirection: isMobile ? "column" : "row",
              alignItems: "stretch",
              gap: 12,
              position: "relative",
            }}
          >
            {/* 🔥 INPUT LAYER (owns z-index) */}
            <View
              style={{
                flex: 1,
                position: "relative",
                zIndex: 50, // dropdown anchor
              }}
            >
              <AddressAutocomplete
                ref={autocompleteRef}
                address={address}
                setAddress={setAddress}
                onSubmit={onSubmit}
                onDropdownOpen={setDropdownOpen}
              />
            </View>

            {/* 🔥 CTA LAYER (explicitly BELOW on mobile) */}
            <View
              style={{
                position: "relative",
                zIndex: isMobile ? 1 : 10,
                pointerEvents:
                  dropdownOpen && isMobile ? "none" : "auto",
                alignSelf: isMobile ? "stretch" : "center",
              }}
            >
              <Button
                title="Check Your Soil"
                onPress={handleButtonPress}
                fullWidth={isMobile}
              />
            </View>
          </View>
        </View>

        {/* RIGHT — ANIMATION */}
        <View
          style={{
            flex: 1,
            width: "100%",
            maxWidth: isMobile ? 360 : 500,
            alignItems: "center",

            // 🔥 REMOVE FROM STACKING CONTEST
            position: "relative",
            zIndex: -1,

            // 🔒 never intercept interactions
            pointerEvents: "none",
          }}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            style={{
              width: "100%",
              maxWidth: 480,
              borderRadius: 16,
            }}
          >
            <source
              src="/animations/landing/yardwise-owl-hp-animated-v2-cropped.mp4"
              type="video/mp4"
            />
          </video>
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
