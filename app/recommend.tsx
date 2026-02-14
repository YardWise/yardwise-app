import Head from "expo-router/head";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import Footer from "../src/components/Layout/Footer";
import Screen from "../src/components/Layout/Screen";
import RecommendHeroLayout from "../src/components/recommend/RecommendHeroLayout";
import { theme } from "../src/theme";

interface HeroCopy {
  heading: string;
  subtext: string;
  buttonText: string;
  variant: string;
}

interface Props {
  copy?: HeroCopy;
}

export default function RecommendLanding({ copy }: Props) {
  const { width, height } = useWindowDimensions();

  const defaultCopy: HeroCopy = {
    heading: "Start With Your Soil.\nFix Lawn Problems at the Source.",
    subtext:
      "YardWise analyzes real soil data beneath your address to explain why your lawn behaves the way it does and what to do next.",
    buttonText: "Check Your Soil",
    variant: "default",
  };

  const finalCopy = copy || defaultCopy;

  return (
    <>
      <Head>
        <title>YardWise — Get A Report</title>
        <meta
          name="description"
          content="Understand your lawn using real soil data and get personalized recommendations."
        />
      </Head>

      <Screen>
        <ScrollView
          contentContainerStyle={[styles.scrollContent, { minHeight: height }]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heroShell}>
            <RecommendHeroLayout copy={finalCopy} />
          </View>

          <View style={styles.separatorWrap}>
            <View style={styles.separator} />
          </View>
        </ScrollView>
      </Screen>

      <Footer />
    </>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 50,
  },

  heroShell: {
    flex: 1,
    justifyContent: "center",
    alignItems: "stretch",
    width: "100%",
  },

  separatorWrap: {
    alignItems: "center",
  },

  separator: {
    width: 80,
    height: 2,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
  },
});
