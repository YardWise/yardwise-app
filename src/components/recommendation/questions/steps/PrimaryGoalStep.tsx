import { Pressable, View } from "react-native";
import { Text } from "../../../UI/Text";
import type { PrimaryGoal, QuestionStepProps } from "../types";

export default function PrimaryGoalStep({
  onChange,
  onNext,
  onBack,
}: QuestionStepProps<PrimaryGoal>) {
  function select(value: PrimaryGoal) {
    onChange(value);
    onNext();
  }

  return (
    <View>
      <Text variant="h2">What’s your main goal?</Text>
      <Text muted>We’ll prioritize recommendations around this.</Text>

      <Pressable onPress={() => select("health")}>
        <Text>💚 Long-term lawn health</Text>
      </Pressable>

      <Pressable onPress={() => select("appearance")}>
        <Text>✨ Improve appearance</Text>
      </Pressable>

      <Pressable onPress={() => select("low_maintenance")}>
        <Text>💧 Low maintenance / water-smart</Text>
      </Pressable>

      <Pressable onPress={() => select("problem_fix")}>
        <Text>🚫 Fix a specific issue</Text>
      </Pressable>

      <Pressable onPress={() => select("planting")}>
        <Text>🌿 Planting or landscaping</Text>
      </Pressable>

      {onBack && (
        <Pressable onPress={onBack}>
          <Text>← Back</Text>
        </Pressable>
      )}
    </View>
  );
}
