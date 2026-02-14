import { Platform, StyleSheet, View, useWindowDimensions } from "react-native";
import { ClippedImage } from "../UI/ClippedImage";
import RecommendHeroContent from "./RecommendHeroContent";
import WhatHappensNext from "./WhatHappensNext";

const OWL_IMAGE_DESKTOP = require("../../../assets/images/recommend/yardwise-owl-rec-v2.png");
const OWL_IMAGE_MOBILE = require("../../../assets/images/recommend/yardwise-owl-searching-rec.png");

interface HeroCopy {
  heading: string;
  subtext: string;
  buttonText: string;
  variant: string;
}

interface Props {
  copy: HeroCopy;
  showImage?: boolean;
  showSteps?: boolean;
}

export default function RecommendHeroLayout({
  copy,
  showImage = true,
  showSteps = true,
}: Props) {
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
    <View style={[styles.container, isMobile && styles.containerMobile]}>
      <View
        style={[
          styles.grid,
          isMobile && styles.gridMobile,
          !showImage && styles.gridNoImage,
        ]}
      >
        {/* LEFT */}
        <View
          style={[
            styles.leftColumn,
            isMobile && styles.leftColumnMobile,
            !showImage && styles.leftColumnFull,
          ]}
        >
          <RecommendHeroContent copy={copy} />

          {showSteps && <WhatHappensNext />}
        </View>

        {/* RIGHT (optional image) */}
        {showImage && (
          <View
            style={[styles.rightColumn, isMobile && styles.rightColumnMobile]}
          >
            <View style={styles.imageWrapper}>
              <ClippedImage source={imageSource} style={webClip} />
            </View>
          </View>
        )}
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
    paddingTop: 20,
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

  gridNoImage: {
    justifyContent: "center",
  },

  leftColumn: {
    width: 520,
  },

  leftColumnMobile: {
    width: "100%",
  },

  leftColumnFull: {
    width: "100%",
    maxWidth: 680,
  },

  rightColumn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  rightColumnMobile: {
    width: "100%",
    alignItems: "center",
  },

  imageWrapper: {
    width: 520,
    maxWidth: "100%",
  },
});
