import Head from "expo-router/head";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import Screen from "../../src/components/Layout/Screen";
import RecommendHeroLayout from "../../src/components/recommend/RecommendHeroLayout";
import { theme } from "../../src/theme";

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
    heading: "Ever Wonder What’s Under Your Lawn?",
    subtext:
      "Most lawn problems start below the surface.\nEnter your address to see what your soil reveals.",
    buttonText: "See My Soil Profile",
    variant: "Discovery Frame",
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
            <RecommendHeroLayout
              copy={finalCopy}
              showSteps={false}
              showImage={false}
            />
          </View>

          <View style={styles.separatorWrap}>
            <View style={styles.separator} />
          </View>
        </ScrollView>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 24,
  },

  heroShell: {
    flex: 1,
    justifyContent: "center",
    alignItems: "stretch",
    width: "100%",
  },

  separatorWrap: {
    alignItems: "center",
    marginTop: 20,
  },

  separator: {
    width: 80,
    height: 2,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
  },
});
