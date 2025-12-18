import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function AboutHeader() {

  return (
    <View style={styles.section}>
      
      {/* CONTAINER (maxWidth like homepage) */}
      <View style={styles.container}>

        {/* TWO COLUMN LAYOUT */}
        <View style={styles.row}>

          {/* LEFT COLUMN */}
          <View style={styles.leftColumn}>
            <Text variant="h2" style={styles.title}>
              Our Mission
            </Text>

            <Text style={styles.description}>
              To help homeowners make better decisions by giving them clear, honest information about their soil.
            </Text>

            <Text style={styles.description}>
             We believe good outcomes don’t come from pressure, guesswork, or generic advice, they come from understanding. YardWise exists to translate real environmental data into guidance people can trust, so lawns are built thoughtfully, sustainably, and over time.
            </Text>
          </View>

          {/* RIGHT COLUMN */}
          <View style={styles.rightColumn}>
              <Image
                source={require("../../../assets/images/about/yardwise-owl-searching.png")}
                style={styles.aboutImage}
                resizeMode="contain"
              />
          </View>

        </View>

        {/* MINIMAL SEPARATOR */}
        <View style={styles.separatorWrapper}>
          <View style={styles.separator} />
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingTop: 120,
    paddingBottom: 60,
    backgroundColor: theme.colors.bg, // use your bg token
    width: "100%",
  },

  container: {
    width: "100%",
    maxWidth: 1100, // same width as homepage container
    alignSelf: "center",
    paddingHorizontal: theme.spacing.xl,
    borderTopColor: theme.colors.neutralGrey,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  leftColumn: {
    flex: 1,
    maxWidth: 560, // a bit wider so copy breathes
    paddingBottom: theme.spacing.xl,
  },

  rightColumn: {
    flex: 1,
    alignItems: "flex-end",
  },

  title: {
    marginBottom: theme.spacing.xxl,
  },

  description: {
    maxWidth: 560,
    lineHeight: 24,
    marginBottom: theme.spacing.sm, // give each statement its own space
  },

  visualPlaceholder: {
    width: 260,
    height: 180,
    backgroundColor: "#b7d1ad",
    borderRadius: 16,
  },

  separatorWrapper: {
    width: "100%",
    alignItems: "center",
    marginTop: 80,
  },

  separator: {
    width: 80,
    height: 2,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
  },
  aboutImage: {
    width: "100%",
    height: 400,
    borderRadius: 16,
    clipPath: "polygon(50% 0%, 78% 8%, 100% 35%, 92% 72%, 60% 100%, 22% 92%, 0% 60%, 8% 22%)",
    transform: [{ scale: 0.985 }],
    // backgroundColor: theme.colors.soilDark + "10",
  },
});
