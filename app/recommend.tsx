import React from "react";
import { ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import Screen from "../src/components/Layout/Screen";
import RecommendHeroLayout from "../src/components/recommend/RecommendHeroLayout";
import { theme } from "../src/theme";

interface HeroProps {
  address: string;
  setAddress: (v: string) => void;
  onSubmit: () => void;
}

export default function RecommendLanding({
  address,
  setAddress,
  onSubmit,
}: HeroProps) {
  const { width, height } = useWindowDimensions();
  const isMobile = width < 900;

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { minHeight: height }, // 🔑 forces viewport height
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* HERO CENTER SHELL */}
        <View style={styles.heroShell}>
          <RecommendHeroLayout
            address={address}
            setAddress={setAddress}
            onSubmit={onSubmit}
          />
        </View>

        {/* Optional separator */}
        <View style={styles.separatorWrap}>
          <View style={styles.separator} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,               // 🔑 allows centering
    paddingHorizontal: 24,
    paddingVertical: 40,
  },

  heroShell: {
    flex: 1,
    justifyContent: "center",  // 🔑 vertical centering
    alignItems: "stretch",
    width: "100%",
  },

  separatorWrap: {
    alignItems: "center",
    marginTop: 80,
  },

  separator: {
    width: 80,
    height: 2,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
  },
});
