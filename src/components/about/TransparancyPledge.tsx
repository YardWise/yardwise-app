import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function TransparencyPledge() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={[styles.wrapper, isMobile && styles.wrapperMobile]}>
      <View style={[styles.inner, isMobile && styles.innerMobile]}>
        <Text variant="h2" style={styles.introTitle}>
          Transparency matters.
        </Text>
        <Text variant="body" style={styles.subTitle}>
          YardWise uses <b>trusted</b> public data, including soil surveys and
          environmental datasets, to inform every recommendation.
        </Text>
        <Text variant="body" style={styles.bullets}>
          You should <b>understand</b> where guidance comes from. {"\n"}
          You should <b>never</b> feel pressured to buy something. {"\n"}
          Your address data should be handled <b>responsibly</b>.
        </Text>
        <Text variant="body" style={styles.ending}>
          <b>Trust isn't a feature. It's the product.</b>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    paddingTop: theme.spacing.lg,
    paddingBottom: 72,
    backgroundColor: "transparent",
  },

  wrapperMobile: {
    paddingBottom: 40,
  },

  inner: {
    maxWidth: 900,
    alignSelf: "center",
    paddingHorizontal: theme.spacing.xl,
  },

  innerMobile: {
    paddingHorizontal: theme.spacing.lg,
  },

  introTitle: {
    textAlign: "center",
    marginBottom: theme.spacing.xxl,
    opacity: 0.7,
  },

  subTitle: {
    textAlign: "center",
    fontSize: 18,
    opacity: 0.7,
    marginBottom: theme.spacing.xxl,
  },

  bullets: {
    textAlign: "center",
    fontSize: 18,
    opacity: 0.7,
    lineHeight: 35,
    marginBottom: theme.spacing.xxl,
  },

  ending: {
    textAlign: "center",
    marginTop: 20,
  },
});
