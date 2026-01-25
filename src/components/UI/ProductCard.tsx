import * as Linking from "expo-linking";
import React from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

type AffiliateProduct = {
  _id: string;
  name: string;
  brand: string;
  description?: string;
  imageUrl?: string;
  affiliateUrl: string;
  tags?: string[];
};

type Props = {
  product: AffiliateProduct;
};

export default function AffiliateProductCard({ product }: Props) {
  return (
    <View style={styles.card}>
      {/* Image */}
      {product.imageUrl && (
        <Image
          source={{ uri: product.imageUrl }}
          style={styles.image}
          resizeMode="contain"
        />
      )}

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.name}>{product.name}</Text>
        <Text muted>{product.brand}</Text>

        {product.description && (
          <Text muted style={styles.description}>
            {product.description}
          </Text>
        )}

        <Pressable
          onPress={() => Linking.openURL(product.affiliateUrl)}
          style={styles.linkWrap}
        >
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
    width: 72,
    height: 72,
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
