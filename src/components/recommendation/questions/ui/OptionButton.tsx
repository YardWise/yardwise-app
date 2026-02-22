import { useRef } from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { theme } from "../../../../theme";
import { Text } from "../../../UI/Text";

export default function OptionButton({
  label,
  icon,
  selected,
  onPress,
}: {
  label: string;
  icon?: string;
  selected?: boolean;
  onPress: () => void;
}) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 900;
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.93,
      useNativeDriver: true,
      speed: 50,
      bounciness: 0,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 8,
    }).start();
  };

  if (isDesktop) {
    return (
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={Platform.OS === "web" ? ({ outlineStyle: "none" } as any) : undefined}
      >
        <Animated.View
          style={[
            styles.desktopCard,
            selected && styles.desktopCardSelected,
            { transform: [{ scale }] },
          ]}
        >
          {icon && <Text style={styles.desktopIcon}>{icon}</Text>}
          <Text style={[styles.desktopLabel, selected && styles.labelSelected]}>
            {label}
          </Text>
        </Animated.View>
      </Pressable>
    );
  }

  /* ── Mobile: row layout with chevron ── */
  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={Platform.OS === "web" ? ({ outlineStyle: "none" } as any) : undefined}
    >
      <Animated.View
        style={[
          styles.mobileRow,
          selected && styles.mobileRowSelected,
          { transform: [{ scale }] },
        ]}
      >
        {icon && (
          <View style={styles.mobileIconWrap}>
            <Text style={styles.mobileIcon}>{icon}</Text>
          </View>
        )}

        <Text style={[styles.mobileLabel, selected && styles.labelSelected]}>
          {label}
        </Text>

        <Text style={[styles.chevron, selected && styles.chevronSelected]}>
          ›
        </Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  /* ─── Shared ─── */
  labelSelected: {
    color: theme.colors.deepForest,
    fontWeight: "600",
  },

  /* ─── Desktop card (unchanged layout, cleaned up) ─── */
  desktopCard: {
    width: 220,
    minHeight: 150,
    backgroundColor: theme.colors.soilDark + "18",
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
  },

  desktopCardSelected: {
    borderColor: theme.colors.deepForest,
    backgroundColor: theme.colors.deepForest + "0D",
  },

  desktopIcon: {
    fontSize: 28,
    marginBottom: 12,
  },

  desktopLabel: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
    color: theme.colors.textPrimary,
  },

  /* ─── Mobile row ─── */
  mobileRow: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 68,
    backgroundColor: theme.colors.soilDark + "18",
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 14,
  },

  mobileRowSelected: {
    borderColor: theme.colors.deepForest,
    backgroundColor: theme.colors.deepForest + "0D",
  },

  mobileIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.55)",
    alignItems: "center",
    justifyContent: "center",
  },

  mobileIcon: {
    fontSize: 22,
  },

  mobileLabel: {
    flex: 1,
    fontSize: 17,
    lineHeight: 24,
    color: theme.colors.textPrimary,
  },

  chevron: {
    fontSize: 26,
    lineHeight: 30,
    color: theme.colors.textSecondary,
    opacity: 0.5,
  },

  chevronSelected: {
    color: theme.colors.deepForest,
    opacity: 1,
  },
});
