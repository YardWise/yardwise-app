import { Pressable, View } from "react-native";
import { Text } from "../../../UI/Text";
import type { PriorityFocus, QuestionStepProps } from "../types";

const OPTIONS: { value: PriorityFocus; label: string }[] = [
  { value: "soil_health", label: "🌱 Overall soil health" },
  { value: "appearance", label: "✨ Appearance" },
  { value: "water_efficiency", label: "💧 Water efficiency" },
  { value: "plants", label: "🌿 Supporting plants or landscaping" },
  { value: "minimal_intervention", label: "🚫 Avoid unnecessary treatments" },
];

export default function PriorityFocusStep({
  value = [],
  onChange,
  onNext,
  onBack,
}: QuestionStepProps<PriorityFocus[]>) {
  function toggle(option: PriorityFocus) {
    const next = value.includes(option)
      ? value.filter((v) => v !== option)
      : [...value, option].slice(0, 2);

    onChange(next);
  }

  return (
    <View>
      <Text variant="h2">Anything you want us to pay extra attention to?</Text>
      <Text muted>Optional — you can skip this.</Text>

      {OPTIONS.map(({ value: v, label }) => (
        <Pressable key={v} onPress={() => toggle(v)}>
          <Text>
            {value.includes(v) ? "✅ " : ""}
            {label}
          </Text>
        </Pressable>
      ))}

      <Pressable onPress={onNext}>
        <Text>Continue</Text>
      </Pressable>

      {onBack && (
        <Pressable onPress={onBack}>
          <Text>← Back</Text>
        </Pressable>
      )}
    </View>
  );
}
