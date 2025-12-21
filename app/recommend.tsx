import React from "react";
import { ScrollView, View } from "react-native";
import Footer from "../src/components/Layout/Footer";
import NavBar from "../src/components/Layout/Navbar";
import Screen from "../src/components/Layout/Screen";
import RecommendHeroLayout from "../src/components/recommend/RecommendHeroLayout";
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
        <ScrollView contentContainerStyle={{ padding: 80, alignItems: "stretch" }}>
          <RecommendHeroLayout 
            address={address}
            setAddress={setAddress}
            onSubmit={onSubmit}
          />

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

        </ScrollView>

        <Footer />

      </Screen>
    </>
  );
}

