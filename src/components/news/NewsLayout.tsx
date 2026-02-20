import React from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import NewsGrid from "./NewsGrid";

export default function NewsLayout() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.innerWrapper,
          {
            maxWidth: 1100,
            paddingHorizontal: isMobile ? 16 : 0,
          },
        ]}
      >
        <NewsGrid />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
  },
  innerWrapper: {
    width: "100%",
    alignItems: "flex-start",
  },
});
