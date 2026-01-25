import * as Linking from "expo-linking";
import React, { useState } from "react";
import { Image, Platform, Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

type AffiliateProduct = {
  _id: string;
  name: string;
  brand: string;
  description?: string;
  imageUrl?: string;
  affiliateUrl?: string;
  tags?: string[];
};

type Props = {
  product: AffiliateProduct;
};

// 👉 Replace later with your real hosted asset
const FALLBACK_IMAGE = "https://getyardwise.com/images/product-placeholder.png";

export default function AffiliateProductCard({ product }: Props) {
  const [imageError, setImageError] = useState(false);

  const url = product.affiliateUrl || "#";

  const handleOpen = () => {
    if (Platform.OS === "web") {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    Linking.openURL(url);
  };

  const imageSource =
    !imageError && product.imageUrl
      ? { uri: product.imageUrl }
      : { uri: FALLBACK_IMAGE };

  return (
    <View style={styles.card}>
      {/* Image */}
      <Image
        source={imageSource}
        style={styles.image}
        resizeMode="contain"
        onError={() => setImageError(true)}
      />

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.name}>{product.name}</Text>
        <Text muted>{product.brand}</Text>

        {product.description && (
          <Text muted style={styles.description}>
            {product.description}
          </Text>
        )}

        <Pressable onPress={handleOpen} style={styles.linkWrap}>
          <Text style={styles.link}>View product →</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  image: {
    width: 115,
    height: 115,
    borderRadius: 8,
    backgroundColor: "#F9FAFB",
  },

  content: {
    flex: 1,
    gap: 4,
  },

  name: {
    fontWeight: "600",
  },

  description: {
    marginTop: 4,
  },

  linkWrap: {
    marginTop: 8,
  },

  link: {
    color: theme.colors.deepForest,
    fontWeight: "500",
  },
});
