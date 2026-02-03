import { Pressable, View, useWindowDimensions } from "react-native";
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

  const cardWidthStyle = {
    maxWidth: isDesktop ? 220 : "100%",
    minWidth: isDesktop ? 220 : undefined,
  };

  return (
    <Pressable onPress={onPress}>
      {/* Top shadow */}
      <View
        style={{
          ...cardWidthStyle,
          backgroundColor: theme.colors.canvasIvory,
          shadowColor: theme.colors.deepForest,
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.04,
          shadowRadius: 10,
        }}
      >
        {/* Bottom shadow */}
        <View
          style={{
            // backgroundColor: "transparent",
            backgroundColor: theme.colors.canvasIvory,
            shadowColor: theme.colors.deepForest,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.06,
            shadowRadius: 14,
            elevation: 3,
          }}
        >
          {/* Card */}
          <View
            style={{
              ...cardWidthStyle,

              minHeight: isDesktop ? 150 : undefined,
              maxHeight: isDesktop ? 150 : undefined,

              backgroundColor: theme.colors.soilDark + "20",

              padding: isDesktop ? 24 : 18,
              borderRadius: 16,

              alignItems: "center",
              justifyContent: "center",

              borderWidth: selected ? 1 : 0,
              borderColor: selected ? theme.colors.deepForest : "transparent",
            }}
          >
            {icon && (
              <Text
                style={{
                  fontSize: 24,
                  marginBottom: 10,
                }}
              >
                {icon}
              </Text>
            )}

            <Text
              style={{
                textAlign: "center",
                lineHeight: 20,
              }}
            >
              {label}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
