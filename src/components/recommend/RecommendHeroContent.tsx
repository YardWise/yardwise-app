import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { AddressAutoComplete } from "../../types/address/AddressAutoComplete";
import { Button } from "../UI/Button";
import { Text } from "../UI/Text";

export default function RecommendHeroContent() {
  const router = useRouter();

  // Local state – this component owns the flow
  const [address, setAddress] = useState("");

  // Ref used only for the CTA button
  const autocompleteRef = useRef<{ getValue: () => string } | null>(null);

  const onSubmit = (manualAddress?: string) => {
    const finalAddress = manualAddress?.trim();
    if (!finalAddress) return;

    router.push({
      pathname: "/recommendation",
      params: { address: finalAddress },
    });
  };

  const handleButtonPress = () => {
    const webValue = autocompleteRef.current?.getValue();
    const finalAddress = webValue || address || "";
    onSubmit(finalAddress);
  };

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
        <AddressAutoComplete
          ref={autocompleteRef}
          address={address}
          setAddress={setAddress}
          onSubmit={onSubmit}
        />

        <Button 
          title="Check Your Soil" 
          onPress={handleButtonPress} 
          analyticsEvent="cta_click"
          analyticsParams={{
            cta: "check_your_soil",
            location: "Home",
            intent: "soil_recommendation",
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    position: "relative",
    zIndex: 1,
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
    flexWrap: "wrap",
  },
});
