import React, { useRef } from "react";
import {
  ActivityIndicator,
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
} from "react-native";
import { trackEvent } from "../../services/analytics";
import { theme } from "../../theme";
import { Text } from "./Text";

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  analyticsEvent?: string;
  analyticsParams?: Record<string, any>;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const Button: React.FC<Props> = ({
  title,
  onPress,
  loading,
  disabled,
  analyticsEvent,
  analyticsParams,
}) => {
  const isDisabled = disabled || loading;
  const isWeb = Platform.OS === "web";

  const hoverAnim = useRef(new Animated.Value(0)).current;

  const animateHover = (toValue: number) => {
    Animated.timing(hoverAnim, {
      toValue,
      duration: 200,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false, // required for backgroundColor animation
    }).start();
  };

  const backgroundColor = hoverAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [theme.colors.moss, theme.colors.deepForest],
  });

  const handlePress = () => {
    if (analyticsEvent) {
      trackEvent(analyticsEvent, {
        label: title,
        ...analyticsParams,
      });
    }
    onPress();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      disabled={isDisabled}
      onHoverIn={isWeb && !isDisabled ? () => animateHover(1) : undefined}
      onHoverOut={isWeb && !isDisabled ? () => animateHover(0) : undefined}
      style={[
        styles.button,
        { backgroundColor },
        isDisabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors.textWhite} />
      ) : (
        <Text variant="button" style={styles.label}>
          {title}
        </Text>
      )}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 20,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    alignItems: "center",
    justifyContent: "center",

    ...(Platform.OS === "web" && {
      cursor: "pointer",
    }),
  },

  label: {
    lineHeight: 20,
  },

  disabled: {
    opacity: 0.5,
  },
});
