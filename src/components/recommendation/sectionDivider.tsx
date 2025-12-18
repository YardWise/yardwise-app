import React from "react";
import { View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function SectionDivider() {
  return (
    <View
      style={{
        width: "100%",
        paddingTop: theme.spacing.xl * 3,
        paddingBottom: theme.spacing.xxl * 2,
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
        <Text
          variant="body"
          muted
          style={{
            textAlign: "center",
            fontSize: 16,
            opacity: 0.7,
          }}
        >
          Like all soil analysis, recommendations improve as more data becomes
          available over time and as conditions change. YardWise is designed to
          support that process with clarity and transparency.
        </Text>
      </View>
    </View>
  );
}
