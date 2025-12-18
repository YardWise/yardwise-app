import React from "react";
import { TextInput as RNTextInput, ScrollView, View } from "react-native";
import Footer from "../src/components/Layout/Footer";
import NavBar from "../src/components/Layout/Navbar";
import Screen from "../src/components/Layout/Screen";
import { Button } from "../src/components/UI/Button";
import { Text } from "../src/components/UI/Text";
import { theme } from "../src/theme";

interface HeroProps {
  address: string;
  setAddress: (v: string) => void;
  onSubmit: () => void;
}


export default function RecommendLanding({ address, setAddress, onSubmit }: HeroProps) {
  return (
    <>
      <NavBar />
      <Screen>
        <ScrollView contentContainerStyle={{ padding: 80 }}>
    <View
      style={{
        width: "100%",
        // backgroundColor: "#FAF9F4", // Subtle lighter tint (Option A)
        paddingTop: 100,
        paddingBottom: 10,
        paddingHorizontal: 24,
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
            Your soil report starts with your address.
          </Text>

          <Text 
            style={{
              marginBottom: 28,
              fontSize: 16,
              color: theme.colors.textSecondary,
            }}
          >
              YardWise builds a location-specific soil profile using publicly
              available soil and environmental data. Enter your address to
              generate your recommendation.
          </Text>

          {/* Address Input + CTA */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
            }}
          >
            <RNTextInput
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
            />

            <Button title="Check Your Soil" onPress={onSubmit} />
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


      <View style={{ marginBottom: 48 }}>
        <Text variant="h3">What happens next</Text>

        <Text style={{ marginTop: 16 }}>
          • Enter your address
        </Text>
        <Text>
          • We analyze your soil and environment
        </Text>
        <Text>
          • You receive a clear, personalized recommendation
        </Text>
      </View>

      <Text
        style={{
          marginTop: 32,
          fontSize: 14,
          color: theme.colors.textSecondary,
        }}
      >
      No soil kits. No guesswork. No pressure to buy anything.
      </Text>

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
        </ScrollView>


        <Footer />

      </Screen>
    </>
  );
}
