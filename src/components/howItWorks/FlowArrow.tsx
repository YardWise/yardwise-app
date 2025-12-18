// components/how-it-works/FlowArrow.tsx

import React from "react";
import { StyleSheet } from "react-native";
import Svg, { Path } from "react-native-svg";
import { colors } from "../../theme/colors";

export default function FlowArrow() {
  return (
<Svg width={80} height={30} viewBox="0 0 80 30">
  {/* Curved line */}
  <Path
    d="M2 15 C 30 0, 50 0, 68 15"
    stroke={colors.deepForest}
    strokeWidth={2}
    fill="none"
    opacity={0.35}
    strokeLinecap="round"
  />

  {/* Arrow head */}
  <Path
    d="M68 9 L76 15 L68 21"
    stroke={colors.deepForest}
    strokeWidth={2}
    fill="none"
    opacity={0.35}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={ styles.arrowHead }
  />
</Svg>

  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: "center",
  },
  arrowHead: {
    transform: "rotateX(-18deg)"
  }
});
