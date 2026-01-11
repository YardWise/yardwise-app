import { Platform, StyleSheet, View, useWindowDimensions } from "react-native";
import { ClippedImage } from "../UI/ClippedImage";
import RecommendHeroContent from "./RecommendHeroContent";
import WhatHappensNext from "./WhatHappensNext";

const OWL_IMAGE_DESKTOP = require("../../../assets/images/recommend/yardwise-owl-rec-v2.png");
const OWL_IMAGE_MOBILE = require("../../../assets/images/recommend/yardwise-owl-searching-rec.png");


export default function RecommendHeroLayout() {
  const { width } = useWindowDimensions();
  const isMobile = width < 900;
  const isWeb = Platform.OS === "web";

  const imageSource = isMobile ? OWL_IMAGE_MOBILE : OWL_IMAGE_DESKTOP;

  const webClip =
    isWeb && !isMobile
      ? ({
          clipPath:
            "polygon(50% 0%, 78% 8%, 100% 35%, 92% 72%, 60% 100%, 22% 92%, 0% 60%, 8% 22%)",
        } as any)
      : null;

  return (
    <View
      style={[
        styles.container,
        isMobile && styles.containerMobile,
      ]}
    >
      <View style={[styles.grid, isMobile && styles.gridMobile]}>
        {/* LEFT */}
        <View style={[styles.leftColumn, isMobile && styles.leftColumnMobile]}>
          <RecommendHeroContent />
          <WhatHappensNext />
        </View>

        {/* RIGHT */}
        <View
          style={[
            styles.rightColumn,
            isMobile && styles.rightColumnMobile,
          ]}
        >
          <View style={styles.imageWrapper}>
            <ClippedImage
              source={imageSource}
              style={webClip}   // ✅ null on mobile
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
    alignItems: "center",
  },

  containerMobile: {
    paddingTop: 90,
  },

  grid: {
    maxWidth: 1100,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 48,
  },

  gridMobile: {
    flexDirection: "column",
    alignItems: "stretch",
    gap: 32,
  },

  leftColumn: {
    width: 520,
  },

  leftColumnMobile: {
    width: "100%",
  },

  rightColumn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  // ✅ MOBILE FIX (mirrors AboutHero)
  rightColumnMobile: {
    width: "100%",
    alignItems: "center",
  },

  imageWrapper: {
    width: 520,
    maxWidth: "100%",
  },
});


