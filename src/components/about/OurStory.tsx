import React from "react";
import { Image, View } from "react-native";

import { theme } from "../../theme";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import { typography } from "../../theme/typography";
import { Text } from "../UI/Text";

export default function OurStory() {
  return (
    <View style={styles.container}>
      <View style={styles.titleWrapper}>
        <Text variant="h2" style={styles.title}>
          Our Story
        </Text>
      </View>

      <View style={ styles.row } >
        <View style={ styles.leftColumn } >
          <Image
            source={require("../../../assets/images/about/yardwise-ourStory.png")}
            style={styles.ourStoryImage}
            resizeMode="contain"
            />
        </View>

        <View style={ styles.rightColumn } >
          <View>
            <Text style={ styles.textModifications }>
              YardWise began with a simple problem: having a lawn for the first time and not knowing what to do with it.
            </Text>
            <Text style={ styles.textModifications }>
              When I became a homeowner, I quickly realized how little clear, trustworthy guidance existed for my lawn. 
              Most advice online was generic. Recommendations assumed the same conditions everywhere. 
              And there was no safe place to learn how to care for a lawn based on where you actually live, your soil, your climate, your constraints.
            </Text>
            <Text style={ styles.textModifications }>
              At the same time, I was surrounded by family members who work in landscaping. 
              I’d hear about the challenges they faced every day. Inconsistent results. Conflicting guidance. 
              Homeowners making decisions without understanding the underlying conditions. 
              The work was real, hands on, and often undervalued.
            </Text>
            <Text style={ styles.textModifications }>
              YardWise was created to bridge that gap.
            </Text>
            <Text style={ styles.textModifications }>
              Not by replacing professionals.
              Not by pushing products.
              But by translating trusted public data into clear, practical understanding, so homeowners can make better decisions, and the people who care for lawns can work from a foundation of real information.
            </Text>
            <Text style={ styles.textModifications }>
              That’s where YardWise started. And that’s what it continues to focus on today.
            </Text>
          </View>
        </View>

      </View>

        {/* MINIMAL SEPARATOR */}
        <View style={styles.separatorWrapper}>
          <View style={styles.separator} />
        </View>

    </View>
  );
}

const styles = {

  container: {
    maxWidth: 1100,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: spacing.lg,
  },

  titleWrapper: {
    width: "100%",
    alignItems: "center",
    marginBottom: theme.spacing.xxl,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  leftColumn: {
    flex: 1,
    height: 750,
    maxWidth: 560, // a bit wider so copy breathes
    paddingBottom: theme.spacing.xl,
    paddingTop: theme.spacing.xl,
    overFlow: "hidden"
  },

  ourStoryImage: {
    width: "100%",
    height: "100%",
  },

  rightColumn: {
    flex: 1,
    alignItems: "flex-end",
  },

  textModifications: {
    marginBottom: theme.spacing.xl
  },

  separatorWrapper: {
    width: "100%",
    alignItems: "center",
    marginTop: 80,
  },

  separator: {
    width: 80,
    height: 3,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
  },

  section: {
    marginBottom: spacing.xl,
  },
  eyebrow: {
    fontSize: typography.caption,
    color: colors.muted,
    marginBottom: spacing.sm,
  },

  body: {
    fontSize: typography.body,
    lineHeight: 24,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  emphasis: {
    fontSize: typography.body,
    lineHeight: 24,
    color: colors.text,
    marginTop: spacing.md,
  },
  list: {
    marginVertical: spacing.sm,
  },
  listItem: {
    fontSize: typography.body,
    lineHeight: 24,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  twoCol: {
    gap: spacing.lg,
  },
};
