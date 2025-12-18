import React from "react";
import { View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function TransparencyPledge() {
  return (
    <View
      style={{
        width: "100%",
        paddingTop: theme.spacing.lg,
        paddingBottom: theme.spacing.xxl * 3,
        backgroundColor: "transparent",
      }}
    >
      <View
        style={{
          maxWidth: 900,
          alignSelf: "center",
          paddingHorizontal: theme.spacing.xl,
        }}
      >
        <Text variant="h2" style={ styles.introTitle } >
          Transparency matters.
        </Text>
        <Text variant="body" style={ styles.subTitle } >
          YardWise uses <b>trusted</b> public data, including soil surveys and environmental datasets, to inform every recommendation.
        </Text>
        <Text variant="body" style={ styles.bullets } >
          You should <b>understand</b> where guidance comes from. {"\n"}
          You should <b>never</b> feel pressured to buy something. {"\n"}
          Your address data should be handled <b>responsibly</b>. 
        </Text>
        <Text variant="body" style={ styles.ending } >
          <b>Trust isn’t a feature. It’s the product.</b>
        </Text>
      </View>
    </View>
  );
}

const styles = {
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
    marginTop: 20
  }
};
