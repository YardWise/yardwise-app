import React from "react";
import { Text as RNText, TextProps as RNTextProps } from "react-native";
import { theme } from "../../theme";

type Variant = "h1" | "h2" | "h3" | "body" | "caption" | "button";

interface Props extends RNTextProps {
  variant?: Variant;
  muted?: boolean;
}

export const Text: React.FC<Props> = ({
  variant = "body",
  muted,
  style,
  ...rest
}) => {
  const base =
    variant === "h1"
      ? theme.typography.h1
      : variant === "h2"
      ? theme.typography.h2
      : variant === "h3"
      ? theme.typography.h3
      : variant === "caption"
      ? theme.typography.caption
      : variant === "button"
      ? theme.typography.button
      : theme.typography.body;

  // 🔥 Variant-based color logic
  const color =
    variant === "button"
      ? theme.colors.textWhite // BUTTONS ALWAYS WHITE
      : muted
      ? theme.colors.neutralGrey // muted text
      : theme.colors.textPrimary; // default text

  return (
    <RNText
      style={[
        base,
        { color },
        style, // allow manual override last 
      ]}
      {...rest}
    />
  );
};

