import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  StyleSheet,
  useWindowDimensions,
  View
} from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function ValueProps({ scrollY }: { scrollY?: Animated.Value }) {
  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(20)).current;
  const [layoutY, setLayoutY] = useState(0);

  const { height: screenHeight } = useWindowDimensions();

  // Animate when section scrolls into view
  useEffect(() => {
    if (!scrollY) return;
   
    const listener = scrollY.addListener(({ value }) => {
      console.log("ScrollY value:", value, "LayoutY:", layoutY)

      if (value + screenHeight > layoutY + 150) {
        Animated.parallel([
          Animated.timing(fade, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(slide, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }),
        ]).start();

        scrollY.removeListener(listener);
      }
    });

    return () => scrollY.removeAllListeners();
  }, [layoutY]);

  return (
    <Animated.View
      style={[
        styles.wrapper,
        { opacity: fade, transform: [{ translateY: slide }] },
      ]}
      onLayout={(e) => setLayoutY(e.nativeEvent.layout.y)}
    >
      {/* Feature Row */}
      <View style={styles.row}>
        <Feature
          icon="flash-outline"
          title="Fast Insights"
          desc="Instant soil scoring using national SSURGO + SoilGrids data."
        />

        <Divider />

        <Feature
          icon="flask-outline"
          title="Science-Based"
          desc="We analyze horizons, drainage, MUKEYs, texture, OM, and slope."
        />

        <Divider />

        <Feature
          icon="leaf-outline"
          title="Personalized"
          desc="Your lawn plan adapts to your exact soil conditions."
        />
      </View>
    </Animated.View>
  );
}

// --------------------------
// COMPONENT PARTS
// --------------------------

function Feature({ icon, title, desc }) {
  return (
    <View style={styles.feature}>
      <Ionicons
        name={icon}
        size={40}
        color={theme.colors.deepForest}
        style={{ marginBottom: 10 }}
      />
      <Text variant="h3" style={styles.title}>
        {title}
      </Text>
      <Text muted style={styles.desc}>
        {desc}
      </Text>
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    paddingVertical: 80,
    alignItems: "center",
  },

  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 40,
  },

  feature: {
    width: 240,
    alignItems: "center",
  },

  divider: {
    width: 1,
    backgroundColor: theme.colors.neutralGrey,
    opacity: 0.4,
  },

  title: {
    textAlign: "center",
    marginBottom: 6,
  },

  desc: {
    textAlign: "center",
    lineHeight: 20,
  },
});
