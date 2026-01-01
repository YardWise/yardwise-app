// components/home/HeroSection.tsx

import React, { useRef } from "react";
import { View } from "react-native";
import { theme } from "../../theme";
import { AddressAutocomplete } from "../../types/address/AddressAutoComplete";
import { Button } from "../UI/Button";
import { Text } from "../UI/Text";


interface HeroProps {
  address: string;
  setAddress: (v: string) => void;
  onSubmit: () => void;
}

export default function HeroSection({ address, setAddress, onSubmit }: HeroProps) {
  // Create the reference to the Autocomplete component
  const autocompleteRef = useRef<{ getValue: () => string } | null>(null);

  const handleButtonPress = () => {
    // 1. Pull the value directly from the Google component ref
    const webValue = autocompleteRef.current?.getValue();
    
    // 2. Fallback chain: value from component > value from React state > empty string
    const finalAddress = webValue || address || "";
    
    console.log("Button pressed. Extracted Address:", finalAddress);
    
    // 3. Send the string to your onSubmit
    onSubmit(finalAddress);
  }
  
  return (
    <View
      style={{
        width: "100%",
        // backgroundColor: "#FAF9F4", // Subtle lighter tint (Option A)
        paddingTop: 100,
        paddingBottom: 10,
        paddingHorizontal: 24,
        position: "relative",
        zIndex: "2",
      }}
    >
      <View
        style={{
          maxWidth: 1100,
          width: "100%",
          alignSelf: "center",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 48,
          flexWrap: "wrap",
        }}
      >
        {/* LEFT SIDE — TEXT */}
        <View style={{ flex: 1, minWidth: 320 }}>
          <Text variant="h1" style={{ marginBottom: 16 }}>
            Know Your Soil.{"\n"}Grow Your Best Lawn.
          </Text>

          <Text 
            style={{
              marginBottom: 28,
              fontSize: 16,
              color: theme.colors.textSecondary,
            }}
          >
            YardWise analyzes the soil beneath your home and delivers personalized
            lawn care recommendations.
          </Text>

          {/* Address Input + CTA */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
            }}
          >
            {/* <RNTextInput
              placeholder="Enter your address"
              value={address}
              onChangeText={setAddress}
              onSubmitEditing={onSubmit}
              style={{
                flex: 1,
                backgroundColor: "#FFFFFF",
                borderRadius: 12,
                paddingVertical: 14,
                paddingHorizontal: 18,
                borderColor: theme.colors.border,
                borderWidth: 1,
                fontSize: 16,
              }}
            /> */}
            <AddressAutocomplete
              ref={autocompleteRef} // 👈 Connect the ref
              address={address}
              setAddress={setAddress}
              onSubmit={onSubmit}
            />

            <Button title="Check Your Soil" onPress={handleButtonPress}  />
          </View>
        </View>

        {/* RIGHT SIDE — IMAGE / SOIL VISUAL */}

        <View style={{ flex: 1, minWidth: 260 }}>
          <video
            autoPlay
            loop
            muted
            playsInline
            style={{
              width: 500,
              maxWidth: "100%",
            }}
          >
            <source
              src="/animations/landing/yardwise-owl-hp-animated-v2-cropped.mp4"
              type="video/mp4"
            />
          </video>
        </View>
      </View>

      {/* ---- CLEAN SEPARATOR (Option C) ---- */}
      <View
        style={{
          width: "100%",
          alignItems: "center",
          marginTop: 80,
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