import { Pressable, View } from "react-native";
import { Text } from "../../../UI/Text";

export default function StepFooter({
  onBack,
  onNext,
  nextLabel = "Continue",
}: {
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 24,
      }}
    >
      {onBack ? (
        <Pressable onPress={onBack}>
          <Text muted>← Back</Text>
        </Pressable>
      ) : (
        <View />
      )}

      {onNext && (
        <Pressable onPress={onNext}>
          <Text>{nextLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}
