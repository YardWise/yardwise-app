import React from "react";
import { View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function SectionDivider() {
  return (
    <View
      style={{
        width: "100%",
        paddingTop: theme.spacing.xl * 1.5,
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
        <Text
          variant="body"
          muted
          style={{
            textAlign: "center",
            fontSize: 16,
            opacity: 0.7,
          }}
        >
          The science behind every great lawn starts with the soil beneath it.
        </Text>
      </View>
    </View>
  );
}
