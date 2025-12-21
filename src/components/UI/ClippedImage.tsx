import MaskedView from "@react-native-masked-view/masked-view";
import React from "react";
import {
  Image,
  Platform,
  StyleSheet,
  View,
} from "react-native";

export function ClippedImage({ source }: { source: any }) {
  // 🌐 WEB — use CSS clip-path
  if (Platform.OS === "web") {
    return (
      <Image
        source={source}
        resizeMode="contain"
        style={styles.webImage}
      />
    );
  }

  // 📱 NATIVE — use mask
  return (
    <MaskedView
      style={{ width: "100%", height: 500 }}
      maskElement={
        <View style={styles.mask} />
      }
    >
      <Image
        source={source}
        resizeMode="contain"
        style={styles.nativeImage}
      />
    </MaskedView>
  );
}
const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: 550,
    borderRadius: 16,
    transform: [{ scale: 0.985 }],
  },
  webImage: {
    width: "100%",
    height: 550,
    clipPath: "polygon(50% 0%, 78% 8%, 100% 35%, 92% 72%, 60% 100%, 22% 92%, 0% 60%, 8% 22%)",
    transform: [{ scale: 0.985 }],
  },
  nativeImage: {
    width: "100%",
    height: "100%",
    transform: [{ scale: 0.985 }],
  },
  mask: {
    flex: 1,
    backgroundColor: "black",
    borderRadius: 16,
  },
});