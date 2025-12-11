import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { theme } from "../../theme";

type Props = {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  padded?: boolean;
};

export const Card: React.FC<Props> = ({ children, style, padded = true }) => {
  return (
    <View style={[styles.card, padded && styles.padded, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    // borderColor: theme.colors.borderSoft,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  padded: {
    padding: theme.spacing.lg,
  },
});
