import React from "react";
import { StyleSheet, View, TextInput as RNTextInput } from "react-native";
import { theme } from "../../theme";
import { Button } from "../UI/Button";
import { Text } from "../UI/Text";

interface RecommendHeroContentProps {
  address: string;
  setAddress: (v: string) => void;
  onSubmit: () => void;
}

export default function RecommendHeroContent({
  address,
  setAddress,
  onSubmit,
}: RecommendHeroContentProps) {
  return (
    <View style={styles.container}>
      <Text variant="h1" style={styles.heading}>
        Your soil report starts with your address.
      </Text>

      <Text style={styles.subtext}>
        YardWise builds a location-specific soil profile using publicly
        available soil and environmental data. Enter your address to generate
        your recommendation.
      </Text>

      <View style={styles.inputRow}>
        <RNTextInput
          placeholder="Enter your address"
          value={address}
          onChangeText={setAddress}
          onSubmitEditing={onSubmit}
          style={styles.input}
        />

        <Button title="Check Your Soil" onPress={onSubmit} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  heading: {
    marginBottom: 16,
  },
  subtext: {
    marginBottom: 28,
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  input: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderColor: theme.colors.border,
    borderWidth: 1,
    fontSize: 16,
  },
});
