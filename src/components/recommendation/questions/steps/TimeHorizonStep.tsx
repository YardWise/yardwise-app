import { Pressable, View } from "react-native";
import { Text } from "../../../UI/Text";
import type { QuestionStepProps, TimeHorizon } from "../types";

export default function TimeHorizonStep({
  onChange,
  onNext,
  onBack,
}: QuestionStepProps<TimeHorizon>) {
  function select(value: TimeHorizon) {
    onChange(value);
    onNext();
  }

  return (
    <View>
      <Text variant="h2">When do you want to see improvement?</Text>
      <Text muted>This helps balance speed vs sustainability.</Text>

      <Pressable onPress={() => select("immediate")}>
        <Text>⚡ As soon as possible</Text>
      </Pressable>

      <Pressable onPress={() => select("seasonal")}>
        <Text>📅 Over this season</Text>
      </Pressable>

      <Pressable onPress={() => select("long_term")}>
        <Text>🌳 Long-term improvement</Text>
      </Pressable>

      {onBack && (
        <Pressable onPress={onBack}>
          <Text>← Back</Text>
        </Pressable>
      )}
    </View>
  );
}
