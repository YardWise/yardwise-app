import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";
import { theme } from "../../theme";
import { AddressAutoComplete } from "../../types/address/AddressAutoComplete";
import { Button } from "../UI/Button";
import { Text } from "../UI/Text";

interface HeroCopy {
  heading: string;
  subtext: string;
  buttonText: string;
  variant: string;
}

interface Props {
  copy: HeroCopy;
}

export default function RecommendHeroContent({ copy }: Props) {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  const [address, setAddress] = useState("");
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
      <Text variant="h1" style={[styles.heading, isMobile && styles.headingMobile]}>
        {copy.heading}
      </Text>

      <Text style={[styles.subtext, isMobile && styles.subtextMobile]}>
        {copy.subtext}
      </Text>

      <View style={[styles.inputBlock, isMobile && styles.inputBlockMobile]}>
        <AddressAutoComplete
          ref={autocompleteRef}
          address={address}
          setAddress={setAddress}
          onSubmit={onSubmit}
        />

        <Button
          title={copy.buttonText}
          onPress={handleButtonPress}
          analyticsEvent="cta_click"
          analyticsParams={{
            cta: copy.buttonText,
            location: "CTA Landing Page",
            intent: "low_intent_fb",
            variant: copy.variant,
          }}
        />
      </View>

      <Text style={styles.trustLine}>
        Free · No account needed · Results in seconds
      </Text>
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
    marginBottom: 12,
  },

  headingMobile: {
    fontSize: 26,
    lineHeight: 34,
  },

  subtext: {
    marginBottom: 28,
    fontSize: 17,
    lineHeight: 26,
    color: theme.colors.textSecondary,
  },

  subtextMobile: {
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 24,
  },

  /* Desktop: input + button side by side */
  inputBlock: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flexWrap: "wrap",
  },

  /* Mobile: stacked full-width column */
  inputBlockMobile: {
    flexDirection: "column",
    alignItems: "stretch",
    gap: 10,
  },

  trustLine: {
    marginTop: 12,
    fontSize: 13,
    color: theme.colors.muted,
    opacity: 0.85,
  },
});
