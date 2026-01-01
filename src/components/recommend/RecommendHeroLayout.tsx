import { useRef } from "react";
import { StyleSheet, View } from "react-native";
import { ClippedImage } from "../UI/ClippedImage";
import RecommendHeroContent from "./RecommendHeroContent";
import WhatHappensNext from "./WhatHappensNext";



export default function RecommendHeroLayout() {
 
  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {/* LEFT COLUMN */}
        <View style={styles.leftColumn}>
          <RecommendHeroContent />

          <WhatHappensNext />
        </View>

        {/* RIGHT COLUMN */}
        <View style={styles.rightColumn}>
          <View style={styles.imageWrapper}>
            <ClippedImage
              source={require("../../../assets/images/recommend/yardwise-owl-rec-v2.png")}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingTop: 100,
    paddingHorizontal: 24,
  },
  grid: {
    maxWidth: 1100,
    width: "100%",
    alignSelf: "center",
    flexDirection: "row",
    gap: 48,
    alignItems: "flex-start",
    flexWrap: "wrap",
  },
  leftColumn: {
    width: 520,
    alignItems: "flex-start",
    position: "relative",
    zIndex: "1",
  },
  rightColumn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "100%"
  },
  imageWrapper: {
    width: 520,
    // maxHeight: 500,
  },
});
